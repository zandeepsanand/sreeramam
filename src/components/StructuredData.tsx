import { SREERAMAM_FAQS } from "@/components/FaqSection";

interface StructuredDataProps {
  identifier?: string;
  name?: string;
  description?: string;
  url?: string;
  telephone?: string;
  image?: string[];
  priceRange?: string;
  occupancy?: number;
  numberOfBedrooms?: number;
  numberOfBathroomsTotal?: number;
  numberOfBeds?: number;
  additionalType?: string;
  ratingValue?: string;
  reviewCount?: string;
}

const DEFAULT_AMENITIES = [
  "Air Conditioning",
  "Free Wi-Fi",
  "Private Parking",
  "Kitchen",
];

const DEFAULT_IMAGES = [
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree1.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree2.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree3.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree4.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree5.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree6.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree7.jpeg",
  "https://sreeramam.vercel.app/images/sreeramam5bhk/sree8.jpeg",
];

/**
 * Renders schema.org LodgingBusiness / VacationRental JSON-LD structured data
 * inside a native <script type="application/ld+json"> tag for SEO.
 */
export function StructuredData({
  identifier = "sreeramam-heritage-stay-tvm",
  name = "Sreeramam Heritage Stay",
  description = "Luxury heritage stay and homestay villa in Oruvathilkotta, Anayara, near Lulu Mall, Thiruvananthapuram, Kerala.",
  url = "https://sreeramam.vercel.app",
  telephone = "+918606783324",
  image = DEFAULT_IMAGES,
  priceRange = "₹6,500 - ₹15,000",
  occupancy = 10,
  numberOfBedrooms = 5,
  numberOfBathroomsTotal = 5,
  numberOfBeds = 5,
  additionalType = "Villa",
  ratingValue = "5.0",
  reviewCount = "20",
}: StructuredDataProps) {
  const amenityFeature = DEFAULT_AMENITIES.map((amenity) => ({
    "@type": "LocationFeatureSpecification",
    name: amenity,
    value: true,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "VacationRental"],
    identifier,
    additionalType,
    name,
    description,
    url,
    telephone,
    image,
    priceRange,
    containsPlace: {
      "@type": "Accommodation",
      additionalType: "EntirePlace",
      numberOfBedrooms,
      numberOfBathroomsTotal,
      bed: [
        {
          "@type": "BedDetails",
          numberOfBeds,
          typeOfBed: "King",
        },
      ],
      occupancy: {
        "@type": "QuantitativeValue",
        value: occupancy,
      },
      amenityFeature,
    },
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
    amenityFeature,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
    },
    review: [
      {
        "@type": "Review",
        datePublished: "2026-11-15",
        author: {
          "@type": "Person",
          name: "Ankit Goel",
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: "5",
          bestRating: "5",
        },
        reviewBody:
          "Highly Recommended. Excellent Interior. Spacious room. Dhaush was the host, soft spoken and very helpful.",
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SREERAMAM_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
