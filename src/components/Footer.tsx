import { MapPin, Phone, Mail, Clock } from "lucide-react";
import schoolLogo from "@/assets/school-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={schoolLogo} alt="St. Ann's School logo" className="h-10 w-10 rounded-full object-contain bg-primary-foreground/10" />
              <span className="font-serif text-xl font-bold">St. Ann's School</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Love · Live · Learn. Shaping tomorrow's leaders through academic excellence, character development, and holistic growth in Jangaon.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              {["About Us", "Admissions", "Academics", "Facilities", "Gallery", "Careers", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-accent transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="font-semibold mb-4">Portals</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              {["Student Login", "Parent Login", "Teacher Login", "Exam Results", "Fee Payment", "Notice Board"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-accent transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              <li className="flex gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                Jangaon, Telangana, India
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                +91 98765 43210
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                info@stannsschooljangaon.edu.in
              </li>
              <li className="flex gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                Mon–Sat: 8:00 AM – 4:00 PM
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-primary-foreground/40">
          <span>© 2026 St. Ann's School, Jangaon. All rights reserved.</span>
           <div className="flex gap-4 mt-2 md:mt-0">
            <span>Developed By Bhaskar Digital Solutions</span>
          </div>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
