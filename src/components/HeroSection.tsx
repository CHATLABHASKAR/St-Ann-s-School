import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";
import heroImage from "@/assets/hero-school.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Prestige Academy campus with modern buildings and green lawns"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-80" />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-32">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold mb-6 animate-fade-in-up">
            🎓 Admissions Open 2026–27
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Love · Live · Learn
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            St. Ann's School, Jangaon provides a nurturing environment where students excel academically, grow personally, and develop the skills to lead in a changing world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-base font-semibold">
              Apply Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base">
              <PlayCircle className="mr-2 h-5 w-5" /> Take a Virtual Tour
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {[
              { number: "25+", label: "Years of Excellence" },
              { number: "98%", label: "University Placement" },
              { number: "50+", label: "Extracurricular Activities" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl md:text-3xl font-bold text-accent">{stat.number}</div>
                <div className="text-xs md:text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
