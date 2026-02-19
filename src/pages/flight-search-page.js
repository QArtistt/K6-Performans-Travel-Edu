import { BASE_URL } from "../api/endpoints.js";

export class FlightSearchPage {
	constructor(page) {
		this.page = page;
		// K6-uyumlu: Uçak tabini metin ile bul
		this.flightTabLink = page.locator("span.text-sm.font-medium.md\\:text-base", {
			hasText: "Uçak",
		}).first();
		this.oneWayButton = page.getByRole("button", { name: "Tek Yön", exact: true });
		this.originInput = page.locator("#from");
		this.destinationInput = page.locator("#to");
		this.searchButton = page.locator("#flight-search-button").first();
	}

	async gotoHome() {
		// BASE_URL zaten ?_fe=saka içeriyorsa tekrar ekleme
		const url = BASE_URL.includes('?') ? BASE_URL : `${BASE_URL}/?_fe=saka`;
		await this.page.goto(url, { timeout: 120000 });
		const finalUrl = this.page.url();
		console.log(`Browser gotoHome -> ${finalUrl}`);
	}

	async openFlightTab() {
		await this.flightTabLink.click({ timeout: 10000 });
		//await this.originInput.waitFor({ state: "visible", timeout: 10000 });
		const originVisible = await this.originInput.isVisible();
		console.log(`Browser openFlightTab -> origin visible: ${originVisible}`);
	}

	async selectOneWay() {
		await this.oneWayButton.waitFor({ state: "visible", timeout: 15000 });
		await this.oneWayButton.click({ timeout: 15000 });
		await this.page.waitForTimeout(2000);
		console.log("Browser selectOneWay -> one way selected");
	}

	async fillOrigin(term = "ist", airportCode = "IST") {
		await this.originInput.waitFor({ state: "visible", timeout: 30000 });
		await this.originInput.click();
		await this.page.waitForTimeout(2000);
		await this.originInput.fill(term);
		await this.page.waitForTimeout(2000);
		
		// K6-uyumlu: getByText ile dropdown seç
		const originDropdown = this.page.getByText(airportCode, { exact: true }).first();
		await originDropdown.click();
		await this.page.waitForTimeout(2000);
		
		console.log(`Browser fillOrigin -> term: ${term}, code: ${airportCode}`);
	}

	async fillDestination(term = "ank", airportCode = "ESB") {
		await this.destinationInput.waitFor({ state: "visible", timeout: 30000 });
		await this.destinationInput.click();
		await this.page.waitForTimeout(2000);
		await this.destinationInput.fill(term);
		await this.page.waitForTimeout(2000);
		
		// K6-uyumlu: getByText ile dropdown seç
		const destinationDropdown = this.page.getByText(airportCode, { exact: true }).first();
		await destinationDropdown.click();
		await this.page.waitForTimeout(2000);
		
		console.log(`Browser fillDestination -> term: ${term}, code: ${airportCode}`);
	}

	async submitSearch() {
		await Promise.all([
			this.page.waitForNavigation({ timeout: 120000 }),
			this.searchButton.click(),
		]);
		const url = this.page.url();
		console.log(`Browser submitSearch -> ${url}`);
	}
}
