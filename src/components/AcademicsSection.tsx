import { Badge } from "@/components/ui/badge";
import { TrendingUp, Star, Medal } from "lucide-react";

const results = [
  { year: "2025", passRate: "99.2%", toppers: 15, distinction: "85%" },
  { year: "2024", passRate: "98.8%", toppers: 12, distinction: "82%" },
  { year: "2023", passRate: "98.5%", toppers: 14, distinction: "80%" },
];

const programs = [
  { name: "Science Stream", classes: "XI–XII", subjects: "Physics, Chemistry, Biology, Mathematics, Computer Science" },
  { name: "Commerce Stream", classes: "XI–XII", subjects: "Accountancy, Business Studies, Economics, Mathematics" },
  { name: "Humanities Stream", classes: "XI–XII", subjects: "History, Political Science, Psychology, Sociology" },
  { name: "Foundation Years", classes: "VI–X", subjects: "CBSE Core Curriculum with STEM enrichment" },
];

const AcademicsSection = () => {
  return (
    <section id="academics" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Academics</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3 mb-5">
            Academic Excellence & Proven Results
          </h2>
          <p className="text-muted-foreground text-lg">
            Our students consistently outperform national averages, earning placements at prestigious universities.
          </p>
        </div>

        {/* Results highlight */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {results.map((r) => (
            <div key={r.year} className="bg-card rounded-lg p-6 card-elevated">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary" className="text-xs">{r.year} Board Results</Badge>
                <TrendingUp className="h-5 w-5 text-secondary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{r.passRate}</div>
              <p className="text-sm text-muted-foreground mb-4">Overall Pass Rate</p>
              <div className="flex gap-4 text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Star className="h-4 w-4 text-accent" /> {r.toppers} School Toppers
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Medal className="h-4 w-4 text-secondary" /> {r.distinction} Distinction
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Programs */}
        <h3 className="font-serif text-2xl font-bold text-foreground text-center mb-8">Programs Offered</h3>
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {programs.map((p) => (
            <div key={p.name} className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition-colors">
              <h4 className="font-semibold text-foreground mb-1">{p.name}</h4>
              <Badge variant="outline" className="mb-3 text-xs">{p.classes}</Badge>
              <p className="text-sm text-muted-foreground">{p.subjects}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicsSection;
