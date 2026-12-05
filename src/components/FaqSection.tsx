import { HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const SREERAMAM_FAQS: FaqItem[] = [
  {
    question:
      "What makes Sreeramam Heritage Stay one of the best heritage homes in Thiruvananthapuram?",
    answer:
      "Sreeramam Heritage Stay blends authentic Kerala woodwork and traditional architecture with modern villa comforts—including air-conditioned bedrooms, 300 Mbps Wi-Fi, an equipped kitchen, private parking, and lush gardens—backed by a 5.0/5 rating across 20+ verified Google reviews and 0% platform fee direct booking.",
  },
  {
    question:
      "How far is Sreeramam Heritage Stay from Lulu Mall Trivandrum and the airport?",
    answer:
      "Located in Oruvathilkotta, Anayara (Thiruvananthapuram 695029), Sreeramam Heritage Stay is about 5 minutes (~1.2 km) from Lulu Mall Thiruvananthapuram, 10 minutes (~4.5 km) from Trivandrum International Airport, and 15 minutes (~8.5 km) from Technopark / Kazhakkoottam.",
  },
  {
    question:
      "Can we book Sreeramam as a private 5BHK villa or a 2BHK heritage stay in Trivandrum?",
    answer:
      "Yes. Sreeramam Heritage Stay offers flexible direct configurations: book the entire private 5 BHK villa (₹15,000/night, up to 14 guests), 4 BHK (₹12,000/night, up to 11 guests), 3 BHK (₹9,000/night, up to 8 guests), or an intimate 2 BHK heritage stay (₹6,500/night, up to 5 guests).",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-20"
    >
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold font-bold text-xs uppercase tracking-widest">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
          Everything You Need to Know
        </h2>
      </div>

      <div className="space-y-4">
        {SREERAMAM_FAQS.map((item) => (
          <div
            key={item.question}
            className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm space-y-2"
          >
            <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground">
              {item.question}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
