export class SearchBdayAnniversaryModel {
  search_text: string | null; // Allows null values for search text
  days: string; // Example: "anniversary"
  storeCode: string[]; // Array of store codes
  fromDate: string; // ISO 8601 date string
  toDate: string; // ISO 8601 date string
}
