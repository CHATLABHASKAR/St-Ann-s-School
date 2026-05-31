import { BookOpen, Users, Award, Heart } from "lucide-react";

const values = [
  { icon: BookOpen, title: "Academic Rigor", desc: "A challenging curriculum that prepares students for top universities worldwide." },
  { icon: Users, title: "Inclusive Community", desc: "A diverse, supportive environment where every student feels they belong." },
  { icon: Award, title: "Holistic Growth", desc: "Balanced development across academics, sports, arts, and leadership." },
  { icon: Heart, title: "Character Building", desc: "Instilling integrity, empathy, and responsibility in future citizens." },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">About Us</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-5">
            A Legacy of Excellence
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            St. Ann's School, Jangaon has been a beacon of quality education. Our institution combines traditional values with modern teaching methodologies, empowering students to achieve their fullest potential.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-lg p-6 card-elevated text-center"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
