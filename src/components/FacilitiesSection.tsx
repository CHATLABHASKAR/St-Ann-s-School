import labImg from "@/assets/facility-lab.jpg";
import libraryImg from "@/assets/facility-library.jpg";
import sportsImg from "@/assets/facility-sports.jpg";
import computerImg from "@/assets/facility-computer.jpg";

const facilities = [
  { img: labImg, title: "Science Laboratories", desc: "Fully equipped Physics, Chemistry, and Biology labs with modern instruments." },
  { img: libraryImg, title: "Library & Media Center", desc: "Over 20,000 books, digital resources, and quiet study spaces." },
  { img: sportsImg, title: "Sports Complex", desc: "Olympic-size track, football field, basketball courts, and indoor gym." },
  { img: computerImg, title: "Computer Labs", desc: "State-of-the-art computing facilities with high-speed internet." },
];

const FacilitiesSection = () => {
  return (
    <section id="facilities" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Facilities</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-5">
            World-Class Infrastructure
          </h2>
          <p className="text-muted-foreground text-lg">
            Our campus is designed to inspire learning, creativity, and physical well-being.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((f) => (
            <div key={f.title} className="bg-card rounded-lg overflow-hidden card-elevated group">
              <div className="aspect-square overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif font-bold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
