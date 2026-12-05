interface StructuredDataProps {
  name?: string;
  description?: string;
  url?: string;
  telephone?: string;
  image?: string[];
  priceRange?: string;
  ratingValue?: string;
  reviewCount?: string;
}

const DEFAULT_AMENITIES = [
  "Air Conditioning",
  "Free Wi-Fi",
  "Private Parking",
  "Kitchen",
];

/**
 * Renders schema.org LodgingBusiness / VacationRental JSON-LD structured data
 * inside a native <script type="application/ld+json"> tag for SEO.
 */
export function StructuredData({
  name = "Sreeramam Heritage Stay",
  description = "Luxury heritage stay and homestay villa in Oruvathilkotta, Anayara, near Lulu Mall, Thiruvananthapuram, Kerala.",
  url = "https://sreeraamam.vercel.app",
  telephone = "+918606783324",
  image = ["https://sreeraamam.vercel.app/images/sreeramam5bhk/sree1.jpeg"],
  priceRange = "₹6,500 - ₹15,000",
  ratingValue = "5.0",
  reviewCount = "20",
}: StructuredDataProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "VacationRental"],
    name,
    description,
    url,
    telephone,
    image,
    priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Sreeramam Devapadmam compound, Ammaveeduthoppu, Oruvathilkotta, near Lulu Mall, Anayara, P.O",
      addressLocality: "Thiruvananthapuram",
      addressRegion: "Kerala",
      postalCode: "695029",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 8.5241,
      longitude: 76.8996,
    },
    amenityFeature: DEFAULT_AMENITIES.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity,
      value: true,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
