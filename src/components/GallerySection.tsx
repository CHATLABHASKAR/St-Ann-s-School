import heroImg from "@/assets/hero-school.jpg";
import labImg from "@/assets/facility-lab.jpg";
import libraryImg from "@/assets/facility-library.jpg";
import sportsImg from "@/assets/facility-sports.jpg";
import computerImg from "@/assets/facility-computer.jpg";

const images = [
  { src: heroImg, alt: "School campus aerial view", span: "col-span-2 row-span-2" },
  { src: labImg, alt: "Science laboratory", span: "" },
  { src: libraryImg, alt: "Library and media center", span: "" },
  { src: sportsImg, alt: "Sports complex", span: "" },
  { src: computerImg, alt: "Computer lab", span: "" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 md:py-28 section-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Gallery</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-5">
            Life at St. Ann's School
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {images.map((img, i) => (
            <div
              key={i}
              className={`rounded-lg overflow-hidden ${img.span} group`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[180px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
