import { useState, useEffect } from "react";
import { HeartPulse, Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Services", "About", "Doctors", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav shadow-sm" : "bg-transparent"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2">
          <HeartPulse className="text-teal" size={28} />
          <span className="text-xl font-bold font-heading text-teal">MediCare+</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-medium text-foreground/80 hover:text-teal transition-colors">
              {l}
            </a>
          ))}
          <a href="#booking" className="btn-pill btn-teal text-sm animate-subtle-pulse inline-block">
            Book Appointment
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav border-t border-border px-6 pb-6 pt-2 space-y-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block text-sm font-medium text-foreground/80 hover:text-teal" onClick={() => setMobileOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#booking" className="btn-pill btn-teal text-sm inline-block" onClick={() => setMobileOpen(false)}>
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
