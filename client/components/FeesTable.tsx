export default function FeesTable() {
  return (
    <section id="fees" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tuition Fees & <span className="text-primary">Living Costs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Affordable education with transparent pricing
          </p>
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-md border border-border">
          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-6 py-4 text-left font-semibold">Program Type</th>
                  <th className="px-6 py-4 text-left font-semibold">Annual Tuition</th>
                  <th className="px-6 py-4 text-left font-semibold">Monthly Living Cost</th>
                  <th className="px-6 py-4 text-left font-semibold">Total Year (Estimate)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-secondary/50 transition">
                  <td className="px-6 py-4 font-semibold text-foreground">
                    Bachelor's Programs
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 2,500 - 8,000
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 400 - 700
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    USD 7,300 - 16,400
                  </td>
                </tr>
                <tr className="border-b border-border hover:bg-secondary/50 transition">
                  <td className="px-6 py-4 font-semibold text-foreground">
                    Master's Programs
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 3,000 - 9,000
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 400 - 700
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary">
                    USD 7,800 - 17,400
                  </td>
                </tr>
                <tr className="border-b border-border hover:bg-secondary/50 transition bg-accent/5">
                  <td className="px-6 py-4 font-semibold text-foreground">
                    Medicine / Dentistry
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 10,000 - 25,000
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    USD 400 - 700
                  </td>
                  <td className="px-6 py-4 font-semibold text-accent">
                    USD 14,800 - 33,400
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Table */}
          <div className="sm:hidden space-y-4 p-6">
            {[
              {
                program: "Bachelor's Programs",
                tuition: "USD 2,500 - 8,000",
                living: "USD 400 - 700",
                total: "USD 7,300 - 16,400",
              },
              {
                program: "Master's Programs",
                tuition: "USD 3,000 - 9,000",
                living: "USD 400 - 700",
                total: "USD 7,800 - 17,400",
              },
              {
                program: "Medicine / Dentistry",
                tuition: "USD 10,000 - 25,000",
                living: "USD 400 - 700",
                total: "USD 14,800 - 33,400",
                highlight: true,
              },
            ].map((row, index) => (
              <div
                key={index}
                className={`border border-border rounded-lg p-4 ${
                  row.highlight ? "bg-accent/5 border-accent/30" : ""
                }`}
              >
                <h4 className="font-semibold text-foreground mb-3">
                  {row.program}
                </h4>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-muted-foreground">Annual Tuition: </span>
                    <span className="font-medium text-foreground">
                      {row.tuition}
                    </span>
                  </p>
                  <p>
                    <span className="text-muted-foreground">
                      Monthly Living:{" "}
                    </span>
                    <span className="font-medium text-foreground">
                      {row.living}
                    </span>
                  </p>
                  <p className="pt-2 border-t border-border">
                    <span className="text-muted-foreground">Total Year: </span>
                    <span
                      className={`font-semibold ${
                        row.highlight
                          ? "text-accent"
                          : "text-primary"
                      }`}
                    >
                      {row.total}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-border rounded-lg p-6">
            <h4 className="text-lg font-semibold text-foreground mb-3">
              💰 Why Affordable?
            </h4>
            <p className="text-muted-foreground text-sm">
              Lower operational costs, competitive pricing, and currency advantages make
              Turkish education 50-70% cheaper than Western universities
            </p>
          </div>
          <div className="bg-white border border-border rounded-lg p-6">
            <h4 className="text-lg font-semibold text-foreground mb-3">
              🏠 Living Comfortably
            </h4>
            <p className="text-muted-foreground text-sm">
              High quality of life on a budget - affordable housing, food, and entertainment
              compared to European and American cities
            </p>
          </div>
          <div className="bg-white border border-border rounded-lg p-6">
            <h4 className="text-lg font-semibold text-foreground mb-3">
              📊 Transparent Costs
            </h4>
            <p className="text-muted-foreground text-sm">
              No hidden fees. Clear pricing structure makes it easy to plan your education
              budget with confidence
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
