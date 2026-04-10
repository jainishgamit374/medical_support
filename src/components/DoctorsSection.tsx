import { Star } from "lucide-react";

const doctors = [
  { name: "Dr. Sarah Mitchell", specialty: "Cardiology", rating: 4.9 },
  { name: "Dr. James Chen", specialty: "Neurology", rating: 4.8 },
  { name: "Dr. Amara Osei", specialty: "Dental Care", rating: 4.9 },
  { name: "Dr. Raj Patel", specialty: "Ophthalmology", rating: 4.7 },
];

const DoctorsSection = () => (
  <section id="doctors" className="py-20 md:py-28">
    <div className="container mx-auto px-6">
      <p className="section-label mb-3">OUR TEAM</p>
      <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-12">Meet Our Expert Doctors</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {doctors.map((d) => (
          <div key={d.name} className="card-medicare p-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-teal to-navy/60 mb-4" />
            <h3 className="font-bold font-heading text-foreground">{d.name}</h3>
            <p className="text-sm text-teal font-medium mb-2">{d.specialty}</p>
            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-teal text-teal" />
              ))}
              <span className="text-xs text-muted-foreground ml-1">({d.rating})</span>
            </div>
            <button className="btn-pill btn-outline-navy text-xs px-5 py-2">View Profile</button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DoctorsSection;
