import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const posts = [
  { tag: "Cardiology", tagColor: "bg-red-100 text-red-600", title: "5 Heart-Healthy Habits You Should Start Today", date: "March 15, 2025" },
  { tag: "Nutrition", tagColor: "bg-green-100 text-green-600", title: "The Role of Balanced Nutrition in Preventive Care", date: "March 10, 2025" },
  { tag: "Mental Health", tagColor: "bg-blue-100 text-blue-600", title: "Managing Stress: Practical Tips from Our Specialists", date: "March 5, 2025" },
];

const BlogSection = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-6">
      <ScrollReveal>
        <p className="section-label mb-3">HEALTH BLOG</p>
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-12">Latest Health Insights</h2>
      </ScrollReveal>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 100}>
            <div className="card-medicare overflow-hidden group cursor-pointer h-full">
              <div className="h-48 bg-gradient-to-br from-teal/30 to-navy/20 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-teal/40 to-navy/30 group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <span className={`text-xs font-semibold px-3 py-1 rounded-pill ${p.tagColor}`}>{p.tag}</span>
                <p className="text-xs text-muted-foreground mt-3">{p.date}</p>
                <h3 className="font-bold font-heading text-foreground mt-2 mb-3 leading-snug">{p.title}</h3>
                <span className="text-sm font-semibold text-teal flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
