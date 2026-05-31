import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent of Class X Student",
    text: "St. Ann's School has transformed my child's confidence and academic performance. The teachers are incredibly dedicated and the facilities are outstanding.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Alumni, Batch of 2022",
    text: "The holistic education I received here prepared me for IIT. The mentorship and extracurricular opportunities shaped who I am today.",
    rating: 5,
  },
  {
    name: "Mrs. Anita Desai",
    role: "Parent of Two Students",
    text: "Both my children thrive at St. Ann's School. The school's emphasis on values alongside academics is exactly what we were looking for.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-5">
            What Our Community Says
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card rounded-lg p-6 card-elevated">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <div className="font-semibold text-foreground text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
