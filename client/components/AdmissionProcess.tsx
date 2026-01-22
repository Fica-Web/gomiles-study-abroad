import { CheckCircle, Clock } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Profile Evaluation & Counseling",
    description:
      "Meet with our counselors to assess your academic background, goals, and preferred programs. We provide personalized guidance.",
    duration: "1-2 weeks",
  },
  {
    number: 2,
    title: "University Application",
    description:
      "We prepare and submit your application to selected universities. Track your applications and receive offer letters.",
    duration: "2-4 weeks",
  },
  {
    number: 3,
    title: "Offer Letter & Acceptance",
    description:
      "Review offer letters from universities and choose your preferred institution. Accept the offer and confirm enrollment.",
    duration: "1-2 weeks",
  },
  {
    number: 4,
    title: "Visa Document Preparation",
    description:
      "Gather required documents (acceptance letter, financial proof, passport). We guide you through the entire process.",
    duration: "2-3 weeks",
  },
  {
    number: 5,
    title: "Visa Application & Embassy Appointment",
    description:
      "Submit visa application and attend embassy interview. We provide support and interview preparation.",
    duration: "2-4 weeks",
  },
  {
    number: 6,
    title: "Visa Approval & Arrival",
    description:
      "Receive your visa approval. Plan your travel and arrival. We assist with airport transfer and initial settlement.",
    duration: "1 week",
  },
  {
    number: 7,
    title: "Residence Permit & Orientation",
    description:
      "Register for residence permit upon arrival. Attend university orientation and settle into your new home.",
    duration: "1-2 weeks",
  },
];

export default function AdmissionProcess() {
  return (
    <section id="admission" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Admission & Visa <span className="text-primary">Process</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Step-by-step guidance through your journey to Turkish education
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-xl p-8 hover:shadow-md transition relative"
            >
              {/* Step Number Circle */}
              <div className="absolute -left-4 top-8 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                {step.number}
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute -left-0.5 top-20 w-0.5 h-24 bg-gradient-to-b from-primary to-transparent"></div>
              )}

              <div className="ml-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    {step.title}
                  </h3>
                </div>

                <p className="text-muted-foreground mb-4">{step.description}</p>

                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Clock className="w-4 h-4" />
                  Timeline: {step.duration}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total Timeline */}
        <div className="mt-12 bg-primary/10 border border-primary/20 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            Total Timeline: 4-6 Months
          </h3>
          <p className="text-muted-foreground">
            From initial consultation to arrival in Turkey and enrollment
          </p>
        </div>
      </div>
    </section>
  );
}
