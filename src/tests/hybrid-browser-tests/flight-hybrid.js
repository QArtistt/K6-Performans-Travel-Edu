import { group, sleep, check } from "k6";
import { browser } from "k6/browser";
import { hybridOptions } from "../../config/options.js";
import { SessionManager } from "../../constants/session.js";
import { createApiHeaders, browserHeaders } from "../../constants/headers.js";
import { handleSummary } from "../../utils/summary-helper.js";
import { 
  BASE_URL, 
  FLIGHT_ENDPOINTS, 
  META_ENDPOINTS,
  getFlightAutocompleteUrl 
} from "../../api/endpoints.js";
import { httpGet, httpPost } from "../../utils/http-helper.js";
import {
  getPopularCitiesPayload,
  getPublicHolidaysPayload,
  getNeighborAirportsPayload,
  getPersonalOffersCampaignsPayload,
  getFlightTicketingSearchPayload,
} from "../../data/payloads.js";
import { FlightSearchPage } from "../../pages/flight-search-page.js";

const flightRoutesData = JSON.parse(open("../../data/flight-routes.json"));

function getCitySearchTerm(code) {
	const match = flightRoutesData.cities.find((city) => city.code === code);
	if (match && match.searchTerm) {
		return match.searchTerm;
	}
	return code.toLowerCase();
}

function pickRandomRoute() {
	const routes = flightRoutesData.popularRoutes;
	return routes[Math.floor(Math.random() * routes.length)];
}

export const options = hybridOptions;
export { handleSummary };

export function apiFlow() {
	const session = new SessionManager();
	const sessionId = session.getSessionId();
	const sessionToken = session.getSessionToken();
	const route = pickRandomRoute();

	// Generate per-VU dates within the next 30 days
	const today = new Date();
	const vuOffsetDays = (__VU - 1) % 30;
	const departureDate = new Date(today.getTime() + vuOffsetDays * 24 * 60 * 60 * 1000);
	const returnDate = new Date(departureDate.getTime() + 3 * 24 * 60 * 60 * 1000);
	const departureDateStr = departureDate.toISOString().split("T")[0];
	const returnDateStr = returnDate.toISOString().split("T")[0];

	group("Flight Ticket Search", function () {
		// 1. Load homepage
		group("Load Homepage", function () {
			const params = {
				headers: browserHeaders,
				cookies: {},
			};
			const resp = httpGet(`${BASE_URL}/`, params);
			console.log(`GET homepage -> ${resp.status}`);
		});

		// 2. Load initial metadata
		group("Load Initial Metadata", function () {
			const apiParams = {
				headers: createApiHeaders(sessionId, sessionToken),
				cookies: {},
			};

			httpPost(
				FLIGHT_ENDPOINTS.popularCities,
				JSON.stringify(getPopularCitiesPayload("TR")),
				apiParams
			);

			httpPost(
				META_ENDPOINTS.staticContent,
				JSON.stringify(getPublicHolidaysPayload(2026, "TR")),
				apiParams
			);

			httpPost(
				FLIGHT_ENDPOINTS.neighborAirports,
				JSON.stringify(getNeighborAirportsPayload("TR")),
				apiParams
			);

			console.log("Metadata yuklendi");
		});

		// 3. Load campaigns
		group("Load Campaigns", function () {
			const apiParams = {
				headers: createApiHeaders(sessionId, sessionToken),
				cookies: {},
			};
			
			const resp = httpPost(
				META_ENDPOINTS.campaigns,
				JSON.stringify(getPersonalOffersCampaignsPayload("tr")),
				apiParams
			);
			console.log(`POST campaigns -> ${resp.status}`);
		});

		// 4. Autocomplete origin and destination
		group("Autocomplete", function () {
			const apiParams = {
				headers: {
					...createApiHeaders(sessionId, sessionToken),
					accept: `application/json, text/plain, */*`,
				},
				cookies: {},
			};

			const originTerm = getCitySearchTerm(route.origin);
			const destinationTerm = getCitySearchTerm(route.destination);
			
			const originResp = httpGet(getFlightAutocompleteUrl(originTerm, "tr"), apiParams);
			console.log(`GET autocomplete ${originTerm} -> ${originResp.status}`);
			
			const destinationResp = httpGet(getFlightAutocompleteUrl(destinationTerm, "tr"), apiParams);
			console.log(`GET autocomplete ${destinationTerm} -> ${destinationResp.status}`);
		});

		// 5. Navigate to search results page
		group("Navigate to Search Results", function () {
			const params = {
				headers: {
					...browserHeaders,
					"sec-fetch-site": `same-origin`,
					referer: `${BASE_URL}/ucak-bileti`,
				},
				cookies: {},
			};

			const searchResultsUrl = `${BASE_URL}/ucak-bileti/tek-yon/${route.originSlug}-${route.destinationSlug}/${departureDateStr}`;
			const resp = httpGet(searchResultsUrl, params);
			console.log(`GET sonuc sayfasi ${route.originSlug}-${route.destinationSlug} -> ${resp.status}`);
		});

		// 6. Execute flight search
		group("Execute Flight Search", function () {
			const apiParams = {
				headers: createApiHeaders(sessionId, sessionToken),
				cookies: {},
			};

			const searchPayload = getFlightTicketingSearchPayload({
				legs: [
					{
						Origin: route.origin,
						OriginIsCity: route.originIsCity,
						Destination: route.destination,
						DestinationIsCity: route.destinationIsCity,
						DepartureDay: departureDateStr,
					},
					{
						Origin: route.destination,
						OriginIsCity: route.destinationIsCity,
						Destination: route.origin,
						DestinationIsCity: route.originIsCity,
						DepartureDay: returnDateStr,
					},
				],
				paxes: [{ Type: "ADT", Count: 1 }],
				preferences: {
					CabinClass: "Economy",
					OnlyDirects: false,
				},
				campaignId: 0,
				includeSmartFlights: true,
			});

			const resp = httpPost(
				FLIGHT_ENDPOINTS.ticketingSearch,
				JSON.stringify(searchPayload),
				apiParams
			);

			let json = null;
			try {
				json = resp.json();
			} catch (e) {
				json = null;
			}

			if (json && typeof json === "object") {
				const topKeys = Object.keys(json).join(", ");
				console.log(`Arama yanit anahtarlari: [${topKeys}]`);
			}

			const results = json?.Results ?? json?.results ?? null;
			const hasResults = Array.isArray(results);
			const hasError = Boolean(json?.ErrorMessage || json?.ErrorCode || json?.ErrorType);

			check(json, {
				"flight search returns results or error": () => hasResults || hasError,
			});

			const resultCount = hasResults ? results.length : "n/a";
			console.log(
				`POST ticketing/Search ${route.origin} -> ${route.destination} | durum ${resp.status} | sonuc ${resultCount}`
			);
			
			if (!hasResults && hasError) {
				console.log(
					`Ucak arama hatasi: ${json.ErrorType || ""} ${json.ErrorCode || ""} ${json.ErrorMessage || ""}`.trim()
				);
			}
		});
	});

	sleep(0.1);
}

export async function browserFlow() {
	console.log('\n=== BROWSER FLOW BAŞLADI ===\n');
	const page = await browser.newPage();
	const flightPage = new FlightSearchPage(page);
	const route = pickRandomRoute();

	// Generate per-VU dates within the next 30 days
	const today = new Date();
	const vuOffsetDays = (__VU - 1) % 30;
	const departureDate = new Date(today.getTime() + vuOffsetDays * 24 * 60 * 60 * 1000);
	const returnDate = new Date(departureDate.getTime() + 3 * 24 * 60 * 60 * 1000);
	const departureDateStr = departureDate.toISOString().split("T")[0];
	const returnDateStr = returnDate.toISOString().split("T")[0];

	console.log(`✓ Browser tarihler: departure=${departureDateStr}, return=${returnDateStr}`);

	await flightPage.gotoHome();
	await page.waitForSelector("body");
	const homeUrl = page.url();
	check(homeUrl, {
		"browser home url ok": (url) => url.startsWith(BASE_URL),
	});
	console.log(`✓ Browser home url: ${homeUrl}`);

	await flightPage.openFlightTab();
	const flightTabVisible = await flightPage.originInput.isVisible();
	check(flightTabVisible, {
		"browser flight tab visible": (ok) => ok === true,
	});
	console.log(`✓ Browser ucak sekmesi acildi: ${flightTabVisible}`);

	await flightPage.selectOneWay();
	const oneWayButtonState = await flightPage.oneWayButton.getAttribute("data-state");
	console.log(`✓ Browser tek yon secildi: ${oneWayButtonState}`);

	const originTerm = getCitySearchTerm(route.origin);
	const destinationTerm = getCitySearchTerm(route.destination);
	
	await flightPage.fillOrigin(originTerm, route.origin);
	console.log(`✓ Browser nereden: ${route.originDisplay} (${route.origin})`);
	await flightPage.fillDestination(destinationTerm, route.destination);
	console.log(`✓ Browser nereye: ${route.destinationDisplay} (${route.destination})`);
	await flightPage.submitSearch();
	console.log(`✓ Browser arama formu gonderildi`);

	// Sonuç sayfası kontrolü
	await page.waitForTimeout(5000);
	const resultsUrl = page.url();
	const hasSearchResults = resultsUrl.includes("/ucak-bileti/");
	check(hasSearchResults, {
		"browser results page loaded": (ok) => ok === true,
	});
	console.log(`✓ Browser sonuc sayfasi yuklendi: ${resultsUrl}`);

	// Uçuş sonuçlarının listelendiğini doğrula
	const selectButtons = page.locator('button[aria-label="Bileti seç"]');
	const buttonCount = await selectButtons.count();
	const hasFlightResults = buttonCount > 0;
	check(hasFlightResults, {
		"browser flight results displayed": (ok) => ok === true,
	});
	console.log(`✓ Browser ucus sonuclari listelendi: ${buttonCount} adet "Sec" butonu gorunuyor\n`);

	console.log('=== BROWSER FLOW TAMAMLANDI ===\n');

	await page.close();
}
