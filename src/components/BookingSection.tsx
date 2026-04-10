import { useState } from "react";

const departments = ["Cardiology", "Neurology", "Dental Care", "Ophthalmology", "Diagnostics", "Women's Health"];
const doctorsList = ["Dr. Sarah Mitchell", "Dr. James Chen", "Dr. Amara Osei", "Dr. Raj Patel"];

const BookingSection = () => {
  const [form, setForm] = useState({ department: "", doctor: "", date: "", name: "" });

  return (
    <section id="booking" className="py-20 md:py-28 bg-navy">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-3">
          Ready to Take the Next Step?
        </h2>
        <p className="text-primary-foreground/60 mb-10">
          Book your appointment online in under 2 minutes.
        </p>
        <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto">
          <select
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            className="flex-1 rounded-[10px] px-5 py-4 bg-primary-foreground/10 text-primary-foreground border-0 outline-none placeholder:text-primary-foreground/40 text-sm"
          >
            <option value="" disabled>Select Department</option>
            {departments.map((d) => <option key={d} value={d} className="text-foreground">{d}</option>)}
          </select>
          <select
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
            className="flex-1 rounded-[10px] px-5 py-4 bg-primary-foreground/10 text-primary-foreground border-0 outline-none text-sm"
          >
            <option value="" disabled>Preferred Doctor</option>
            {doctorsList.map((d) => <option key={d} value={d} className="text-foreground">{d}</option>)}
          </select>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="flex-1 rounded-[10px] px-5 py-4 bg-primary-foreground/10 text-primary-foreground border-0 outline-none text-sm"
          />
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="flex-1 rounded-[10px] px-5 py-4 bg-primary-foreground/10 text-primary-foreground border-0 outline-none placeholder:text-primary-foreground/40 text-sm"
          />
          <button className="btn-pill btn-teal text-sm whitespace-nowrap px-8">Book Now</button>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
