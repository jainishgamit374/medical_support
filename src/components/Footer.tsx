import { HeartPulse, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-navy-deep text-primary-foreground">
    <div className="container mx-auto px-6 py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-teal" size={24} />
            <span className="text-lg font-bold font-heading text-teal">MediCare+</span>
          </div>
          <p className="text-sm text-primary-foreground/60 leading-relaxed">Your Health, Our Priority. Delivering compassionate, world-class healthcare since 2009.</p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-teal transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold font-heading mb-4">Quick Links</h4>
          {["Home", "Services", "About Us", "Contact", "Careers"].map((l) => (
            <a key={l} href="#" className="block text-sm text-primary-foreground/60 hover:text-teal transition-colors mb-2">{l}</a>
          ))}
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold font-heading mb-4">Services</h4>
          {["Cardiology", "Neurology", "Dental Care", "Diagnostics", "Women's Health"].map((s) => (
            <a key={s} href="#" className="block text-sm text-primary-foreground/60 hover:text-teal transition-colors mb-2">{s}</a>
          ))}
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h4 className="font-bold font-heading mb-4">Contact Info</h4>
          <div className="flex items-start gap-2 text-sm text-primary-foreground/60">
            <MapPin size={16} className="mt-0.5 text-teal flex-shrink-0" />
            <span>123 Health Avenue, Medical District, NY 10001</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
            <Phone size={16} className="text-teal flex-shrink-0" />
            <span>+1 (800) 123-4567</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
            <Mail size={16} className="text-teal flex-shrink-0" />
            <span>care@medicareplus.com</span>
          </div>
          <span className="inline-block text-xs font-semibold bg-teal/20 text-teal px-3 py-1 rounded-pill mt-2">Open 24/7</span>
        </div>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/40 gap-2">
        <p>© 2025 MediCare+. All Rights Reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-teal transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-teal transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
