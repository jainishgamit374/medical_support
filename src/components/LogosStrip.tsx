import ScrollReveal from "./ScrollReveal";

const logos = ["HealthOrg", "MedTrust", "CareFirst", "BioHealth", "LifeCert"];

const LogosStrip = () => (
  <section className="bg-gray-section py-12">
    <div className="container mx-auto px-6 text-center">
      <ScrollReveal>
        <p className="text-sm font-semibold text-muted-foreground tracking-wide mb-8">TRUSTED & CERTIFIED BY</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {logos.map((name) => (
            <div key={name} className="h-10 px-8 rounded-lg bg-muted flex items-center justify-center">
              <span className="text-sm font-bold text-muted-foreground tracking-wider">{name}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default LogosStrip;
