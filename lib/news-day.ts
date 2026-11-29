/** "Saturday, 28 November 2026": the day heading on the All news page. */
export const newsDay = (d: Date | string) => new Date(d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const NEWS_PAGE = 60;
