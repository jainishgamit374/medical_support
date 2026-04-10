import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  { text: "MediCare+ changed my life. The doctors were incredibly attentive, and I felt cared for from the moment I walked in. Highly recommended for anyone seeking quality healthcare.", name: "Emily Rodriguez", rating: 5 },
  { text: "After years of searching for the right specialist, I finally found one at MediCare+. The staff is professional, the facilities are top-notch, and scheduling was effortless.", name: "Michael Thompson", rating: 5 },
  { text: "The 24/7 emergency support gave me peace of mind during a critical time. Their quick response and expert treatment made all the difference for my family.", name: "Priya Sharma", rating: 5 },
];

const TestimonialsSection = () => (
  <section className="py-20 md:py-28 bg-gray-section">
    <div className="container mx-auto px-6">
      <ScrollReveal>
        <p className="section-label mb-3">PATIENT STORIES</p>
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-12">What Our Patients Say</h2>
      </ScrollReveal>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <ScrollReveal key={t.name} delay={i * 100}>
            <div className="card-medicare p-6 relative h-full">
              <span className="text-5xl font-heading text-teal/20 absolute top-4 left-6 leading-none">"</span>
              <p className="text-sm text-muted-foreground leading-relaxed mt-8 mb-6">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal to-navy/50 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={12} className="fill-teal text-teal" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
