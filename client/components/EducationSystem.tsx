import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface DegreeInfo {
  title: string;
  duration: string;
  description: string;
}

const degrees: DegreeInfo[] = [
  {
    title: "Bachelor's Degree",
    duration: "4 Years",
    description:
      "Undergraduate programs following the Bologna Process with recognition across Europe and beyond",
  },
  {
    title: "Medicine (MBBS)",
    duration: "6 Years",
    description:
      "Comprehensive medical education with clinical practice and international standards",
  },
  {
    title: "Dentistry",
    duration: "5 Years",
    description:
      "Dental programs with modern facilities and hands-on clinical experience",
  },
  {
    title: "Master's Degree",
    duration: "1.5 - 2 Years",
    description:
      "Advanced postgraduate programs for specialization and career advancement",
  },
  {
    title: "PhD Programs",
    duration: "3 - 5 Years",
    description:
      "Research-focused doctoral programs in various disciplines",
  },
];

export default function EducationSystem() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Turkish Higher Education <span className="text-primary">System</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Understanding degree structures and educational standards
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-primary/20 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-primary mb-3">YÖK Regulated & Bologna Process Compliant</h3>
            <p className="text-muted-foreground text-sm">
              All Turkish universities are regulated by YÖK (Council of Higher Education) and follow the Bologna Process, ensuring ECTS credits and degree recognition worldwide.
            </p>
          </div>

          {degrees.map((degree, index) => (
            <button
              key={index}
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              className="w-full text-left"
            >
              <div className="bg-white border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {degree.title}
                    </h3>
                    <p className="text-primary font-medium">{degree.duration}</p>
                  </div>
                  <ChevronDown
                    className={`text-primary transition-transform ${
                      expandedIndex === index ? "rotate-180" : ""
                    }`}
                    size={24}
                  />
                </div>

                {expandedIndex === index && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-muted-foreground">
                      {degree.description}
                    </p>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
