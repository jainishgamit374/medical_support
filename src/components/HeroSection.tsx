import { CheckCircle } from "lucide-react";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Expert Doctors" },
  { value: "50K+", label: "Happy Patients" },
];

const HeroSection = () => (
  <section id="home" className="hero-gradient min-h-screen flex items-center pt-20">
    <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-12 items-center">
      {/* Left */}
      <div className="lg:col-span-3 space-y-8">
        <span className="animate-fade-in-up inline-block bg-teal-light text-teal text-sm font-semibold px-4 py-2 rounded-pill">
          🏥 Trusted by 50,000+ Patients
        </span>
        <h1 className="animate-fade-in-up delay-100 text-4xl md:text-5xl lg:text-[64px] leading-tight font-bold font-heading text-foreground">
          Advanced Healthcare for a Better Tomorrow
        </h1>
        <p className="animate-fade-in-up delay-200 text-lg text-muted-foreground max-w-xl">
          We combine expert medical care with compassionate support — so you feel heard, helped, and healthy.
        </p>
        <div className="animate-fade-in-up delay-300 flex flex-wrap gap-4">
          <a href="#booking" className="btn-pill btn-teal text-base">Book Appointment</a>
          <a href="#services" className="btn-pill btn-outline-navy text-base">Learn More</a>
        </div>
        <div className="animate-fade-in-up delay-400 flex flex-wrap gap-6 md:gap-0 md:divide-x divide-border pt-4">
          {stats.map((s) => (
            <div key={s.label} className="md:px-6 first:pl-0">
              <p className="text-2xl font-bold font-heading text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right */}
      <div className="lg:col-span-2 relative hidden lg:block">
        <div className="w-full aspect-[3/4] rounded-2xl bg-gradient-to-br from-navy via-teal/60 to-teal/30 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)" }} />
        </div>
        <div className="absolute -bottom-4 -left-4 card-medicare p-4 flex items-center gap-3 animate-fade-in-up delay-500">
          <div className="w-10 h-10 rounded-full bg-teal-light flex items-center justify-center">
            <CheckCircle className="text-teal" size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Available 24/7</p>
            <p className="text-xs text-muted-foreground">Emergency Care</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
