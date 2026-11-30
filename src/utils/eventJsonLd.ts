type EventSource = {
  name: string;
  dates: readonly [string, ...string[]];
  venue: {
    name: string;
    address: {
      country: string;
      region: string;
      locality: string;
      street: string;
    };
  };
};

type EventPageMeta = { description: string; url: string; image: string };

export const buildEventJsonLd = (
  { name, dates, venue }: EventSource,
  { description, url, image }: EventPageMeta,
) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name,
  description,
  url,
  image: [image],
  startDate: dates[0],
  endDate: dates[dates.length - 1],
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: venue.name,
    address: {
      "@type": "PostalAddress",
      addressCountry: venue.address.country,
      addressRegion: venue.address.region,
      addressLocality: venue.address.locality,
      streetAddress: venue.address.street,
    },
  },
});

// JSON中の</script>でscript要素が閉じられるのを防ぐ。
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replaceAll("<", "\\u003c");
