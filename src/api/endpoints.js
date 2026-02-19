import { BASE_URL, API_BASE_URL } from "../config/environment.js";

export { BASE_URL, API_BASE_URL };

// Flight endpoints
export const FLIGHT_ENDPOINTS = {
  popularCities: `${API_BASE_URL}/v1/meta/flighthome/PopularCities`,
  getOrigin: `${API_BASE_URL}/v1/meta/flighthome/GetOrigin`,
  neighborAirports: `${API_BASE_URL}/v1/meta/flighthome/NeighborAirports`,
  autocomplete: `${API_BASE_URL}/v1/meta/autocomplete/flight`,
  search: `${API_BASE_URL}/v1/flight/sales/search`,
  searchResultsBase: `${BASE_URL}/ucak-bileti/tek-yon`,
  parseSearchQuery: `${API_BASE_URL}/v1/meta/flight/ParseSearchQuery`,
  ticketingSearch: `${API_BASE_URL}/v2/flight/ticketing/Search`,
  calendarRoundtrip: `${API_BASE_URL}/v1/analytics/calendar/Roundtrip`,
  calendarOneWayMonthly: `${API_BASE_URL}/v1/analytics/calendar/OneWayMonthly`,
  calendarOneWay: `${API_BASE_URL}/v1/analytics/calendar/oneway`,
  cheapestFlightsTo: `${API_BASE_URL}/v1/analytics/cheapest/flights_to`,
  routeLandingCheapestBusTrip: `${API_BASE_URL}/v1/meta/FlightRouteLandingPage/GetCheapestBusTrip`,
  nextDayCheapFlightMessage: `${API_BASE_URL}/v1/flight/PriceMessage/GetNextDayCheapFlightMessage`,
  dontMissCheapFlightMessage: `${API_BASE_URL}/v1/flight/PriceMessage/GetDontMissCheapFlightMessage`,
};

// Bus endpoints
export const BUS_ENDPOINTS = {
  search: `${API_BASE_URL}/v1/bus/sales/searchv2`,
  searchPopulars: `${API_BASE_URL}/v1/sbus/city/searchpopulars`,
  autocomplete: `${API_BASE_URL}/v1/meta/autocomplete/busv2`,
  searchResultsBase: `${BASE_URL}/otobus-bileti/tek-yon`
};

// Ferry endpoints
export const FERRY_ENDPOINTS = {
  search: `${API_BASE_URL}/v1/ferry/sales/search`,
  routes: `${API_BASE_URL}/v1/ferry/routes`,
};

// Common/Meta endpoints
export const META_ENDPOINTS = {
  staticContent: `${API_BASE_URL}/v1/meta/static/Content`,
  campaigns: `${API_BASE_URL}/v2/saka/campaigns/PersonalOffersCampaigns`,
};

// Helper function to build autocomplete URL
export function getBusAutocompleteUrl(term, languageCode = "tr") {
  return `${BUS_ENDPOINTS.autocomplete}?term=${term}&languageCode=${languageCode}`;
}

// Helper function to build flight autocomplete URL
export function getFlightAutocompleteUrl(term, languageCode = "tr") {
  return `${FLIGHT_ENDPOINTS.autocomplete}?term=${term}&languageCode=${languageCode}`;
}
