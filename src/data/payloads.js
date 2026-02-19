// Common payloads
export const LANGUAGE_TR = { LanguageCode: "TR" };
export const LANGUAGE_TR_LOWER = { LanguageCode: "tr" };

// Flight payloads
export function getPopularCitiesPayload(languageCode = "TR") {
  return { LanguageCode: languageCode };
}

export function getPublicHolidaysPayload(year = 2026, languageCode = "TR") {
  return {
    LanguageCode: languageCode,
    PageName: "PublicHolidays",
    GroupNames: [year],
  };
}

export function getNeighborAirportsPayload(languageCode = "TR") {
  return { LanguageCode: languageCode };
}

// Flight search payloads
export function getFlightCalendarRoundtripPayload({
  origin = "IST",
  originIsCity = true,
  destination = "ESB",
  destinationIsCity = false,
  departureDay = "2026-02-11",
  returnDay = "2026-02-11",
  currency = "TRY",
  language = "TR",
  numberOfDays = 119,
}) {
  return {
    Origin: origin,
    OriginIsCity: originIsCity,
    Destination: destination,
    DestinationIsCity: destinationIsCity,
    DepartureDay: departureDay,
    ReturnDay: returnDay,
    Currency: currency,
    Language: language,
    NumberOfDays: numberOfDays,
  };
}

export function getFlightCalendarOneWayMonthlyPayload({
  origin = "IST",
  destination = "ESB",
  currency = "TRY",
}) {
  return {
    Origin: { Code: origin },
    Destination: { Code: destination },
    Currency: currency,
  };
}

export function getFlightTicketingSearchPayload({
  legs = [
    {
      Origin: "IST",
      OriginIsCity: true,
      Destination: "ESB",
      DestinationIsCity: false,
      DepartureDay: "2026-02-11",
    },
  ],
  paxes = [{ Type: "ADT", Count: 1 }],
  preferences = {
    CabinClass: "Economy",
    OnlyDirects: false,
  },
  campaignId = 0,
  includeSmartFlights = true,
  filters = {
    Airlines: [],
    CabinClasses: [],
    DepartureAirports: [],
    ArrivalAirports: [],
    Alliances: [],
    TimeRanges: [],
    MaxTotalTripDuration: null,
  },
  sorting = {
    Ascending: true,
    SortBy: "Cheapest",
  },
}) {
  return {
    SearchForm: {
      Legs: legs,
      Paxes: paxes,
      Preferences: preferences,
      CampaignId: campaignId,
      IncludeSmartFlights: includeSmartFlights,
    },
    SelectedFilters: filters,
    SelectedSorting: sorting,
  };
}

export function getCheapestFlightsToPayload({
  origins = [{ Code: "IST" }],
  destination = { Code: "ESB" },
  maxResults = 15,
  tripType = "OW",
  startDate = "2026-02-10",
  endDate = "2026-02-28",
  currency = "TRY",
  language = "TR",
  fetchSegmentDetails = true,
}) {
  return {
    Origins: origins,
    Destination: destination,
    MaxNumberOfResults: maxResults,
    TripType: tripType,
    StartDate: startDate,
    EndDate: endDate,
    Currency: currency,
    Language: language,
    FetchSegmentDetails: fetchSegmentDetails,
  };
}

export function getFlightPriceMessagePayload({
  departureDay = "2026-02-11",
  returnDay = "2026-02-13",
  currency = "TRY",
  languageCode = "TR",
  originSlug = "istanbul",
  destinationSlug = "ankara",
  cheapestPrice = 0,
}) {
  return {
    DepartureDay: departureDay,
    ReturnDay: returnDay,
    Currency: currency,
    LanguageCode: languageCode,
    OriginSlug: originSlug,
    DestinationSlug: destinationSlug,
    CheapestPrice: cheapestPrice,
  };
}

export function getCheapestBusTripPayload({
  origin = { Code: "IST", Name: "İstanbul", RegionType: 1 },
  destination = { Code: "ANK", Name: "Ankara", RegionType: 1 },
  startDate = "2026-02-10",
  endDate = "2026-02-28",
  languageCode = "TR",
  currency = "TRY",
}) {
  return {
    Origin: origin,
    Destination: destination,
    StartDate: startDate,
    EndDate: endDate,
    LanguageCode: languageCode,
    Currency: currency,
  };
}

// Campaign payloads
export function getPersonalOffersCampaignsPayload(languageCode = "tr") {
  return {
    LanguageCode: languageCode,
    IsPerfonalOffers: true,
  };
}

// Bus payloads
export function getBusSearchPopularsPayload(languageCode = "tr") {
  return { LanguageCode: languageCode };
}

export function getBusSearchPayload({
  origin = "istanbul-avrupa-bolgesi",
  destination = "ankara-asti-otogari",
  departureDate = "2026-02-26",
  isRoundTrip = false,
  currencyCode = "TRY",
  languageCode = "tr",
  adultCount = 1,
}) {
  return {
    ClientChannel: "Saka",
    Origin: origin,
    Destination: destination,
    IsRT: isRoundTrip,
    DepartureDate: departureDate,
    ActualScrollIndex: 0,
    CurrencyCode: currencyCode,
    LanguageCode: languageCode,
    Paxes: [
      {
        PaxType: "ADT",
        Count: adultCount,
      },
    ],
    SelectedSorting: {
      SortBy: "DepartureTime",
      Ascending: true,
    },
    SelectedFilters: {},
  };
}
