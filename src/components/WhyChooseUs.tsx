import { CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import heroImg from "@/assets/hero-doctor.jpg";

const features = [
  "Certified & Experienced Specialists",
  "State-of-the-Art Medical Equipment",
  "Personalized Treatment Plans",
  "24/7 Patient Support & Emergency Care",
];

const WhyChooseUs = () => (
  <section id="about" className="py-20 md:py-28 bg-gray-section">
    <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <ScrollReveal>
        <div className="relative">
          <div className="w-full aspect-[4/3] rounded-2xl relative overflow-hidden">
            <img src={heroImg} alt="Modern MediCare+ facility" className="w-full h-full object-cover" loading="lazy" width={768} height={1024} />
          </div>
          <div className="absolute top-6 right-6 card-medicare p-4 text-center">
            <p className="text-2xl font-bold font-heading text-teal">98%</p>
            <p className="text-xs text-muted-foreground font-medium">Patient Satisfaction</p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={150}>
        <div className="space-y-6">
          <p className="section-label">WHY MEDICARE+</p>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground leading-snug">
            Care You Can Count On, Every Step of the Way
          </h2>
          <div className="space-y-4">
            {features.map((f) => (
              <div key={f} className="flex items-start gap-3">
                <CheckCircle2 className="text-teal mt-0.5 flex-shrink-0" size={20} />
                <p className="text-muted-foreground">{f}</p>
              </div>
            ))}
          </div>
          <a href="#doctors" className="btn-pill btn-navy text-sm inline-block mt-4">Meet Our Doctors</a>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default WhyChooseUs;
