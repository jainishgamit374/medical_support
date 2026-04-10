import { useState } from "react";
import { toast } from "sonner";
import ScrollReveal from "./ScrollReveal";

const departments = ["Cardiology", "Neurology", "Dental Care", "Ophthalmology", "Diagnostics", "Women's Health"];
const doctorsList = ["Dr. Sarah Mitchell", "Dr. James Chen", "Dr. Amara Osei", "Dr. Raj Patel"];

const BookingSection = () => {
  const [form, setForm] = useState({ department: "", doctor: "", date: "", name: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.department) errs.department = "Please select a department";
    if (!form.doctor) errs.doctor = "Please select a doctor";
    if (!form.date) errs.date = "Please pick a date";
    else if (new Date(form.date) < new Date(new Date().toDateString())) errs.date = "Date must be in the future";
    if (!form.name.trim()) errs.name = "Please enter your name";
    else if (form.name.trim().length < 2) errs.name = "Name must be at least 2 characters";
    else if (form.name.trim().length > 100) errs.name = "Name must be under 100 characters";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Appointment Booked!", {
      description: `${form.name}, your appointment with ${form.doctor} in ${form.department} on ${form.date} has been confirmed.`,
    });
    setForm({ department: "", doctor: "", date: "", name: "" });
    setErrors({});
  };

  const inputBase = "flex-1 rounded-[10px] px-5 py-4 bg-primary-foreground/10 text-primary-foreground border-2 outline-none text-sm transition-colors";
  const errorBorder = "border-destructive";
  const normalBorder = "border-transparent focus:border-accent";

  return (
    <section id="booking" className="py-20 md:py-28 bg-navy">
      <div className="container mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-3">
            Ready to Take the Next Step?
          </h2>
          <p className="text-primary-foreground/60 mb-10">
            Book your appointment online in under 2 minutes.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto">
            <div className="flex-1">
              <select
                value={form.department}
                onChange={(e) => { setForm({ ...form, department: e.target.value }); setErrors({ ...errors, department: "" }); }}
                className={`${inputBase} ${errors.department ? errorBorder : normalBorder} w-full placeholder:text-primary-foreground/40`}
              >
                <option value="" disabled>Select Department</option>
                {departments.map((d) => <option key={d} value={d} className="text-foreground">{d}</option>)}
              </select>
              {errors.department && <p className="text-destructive text-xs mt-1 text-left">{errors.department}</p>}
            </div>
            <div className="flex-1">
              <select
                value={form.doctor}
                onChange={(e) => { setForm({ ...form, doctor: e.target.value }); setErrors({ ...errors, doctor: "" }); }}
                className={`${inputBase} ${errors.doctor ? errorBorder : normalBorder} w-full`}
              >
                <option value="" disabled>Preferred Doctor</option>
                {doctorsList.map((d) => <option key={d} value={d} className="text-foreground">{d}</option>)}
              </select>
              {errors.doctor && <p className="text-destructive text-xs mt-1 text-left">{errors.doctor}</p>}
            </div>
            <div className="flex-1">
              <input
                type="date"
                value={form.date}
                onChange={(e) => { setForm({ ...form, date: e.target.value }); setErrors({ ...errors, date: "" }); }}
                className={`${inputBase} ${errors.date ? errorBorder : normalBorder} w-full`}
              />
              {errors.date && <p className="text-destructive text-xs mt-1 text-left">{errors.date}</p>}
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                maxLength={100}
                onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                className={`${inputBase} ${errors.name ? errorBorder : normalBorder} w-full placeholder:text-primary-foreground/40`}
              />
              {errors.name && <p className="text-destructive text-xs mt-1 text-left">{errors.name}</p>}
            </div>
            <button onClick={handleSubmit} className="btn-pill btn-teal text-sm whitespace-nowrap px-8">Book Now</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BookingSection;
