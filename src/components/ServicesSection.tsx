import { Heart, Brain, Smile, Eye, FlaskConical, Baby, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  { icon: Heart, title: "Cardiology", desc: "Comprehensive heart care with advanced diagnostics and treatment for all cardiovascular conditions." },
  { icon: Brain, title: "Neurology", desc: "Expert neurological care for brain, spine, and nervous system disorders using cutting-edge technology." },
  { icon: Smile, title: "Dental Care", desc: "Complete dental services from routine checkups to advanced cosmetic and restorative procedures." },
  { icon: Eye, title: "Ophthalmology", desc: "Precision eye care including vision correction, cataract surgery, and retinal treatments." },
  { icon: FlaskConical, title: "Diagnostics & Lab", desc: "State-of-the-art laboratory testing with rapid, accurate results for informed treatment decisions." },
  { icon: Baby, title: "Women's Health", desc: "Dedicated care for women at every stage — from prenatal support to wellness and beyond." },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-28">
    <div className="container mx-auto px-6">
      <ScrollReveal>
        <p className="section-label mb-3">WHAT WE OFFER</p>
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-12">Comprehensive Medical Services</h2>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 80}>
            <div className="card-medicare p-6 border-l-4 border-transparent teal-left-border group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-full bg-teal-light flex items-center justify-center mb-4">
                <s.icon className="text-teal" size={22} />
              </div>
              <h3 className="text-lg font-bold font-heading text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
              <span className="text-sm font-semibold text-teal flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </span>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
