export default function MetricsSection() {
  const metrics = [
    {
      value: "10,000+",
      label: "Exams Conducted",
      icon: "📝",
    },
    {
      value: "50,000+",
      label: "Students Monitored",
      icon: "👥",
    },
    {
      value: "99.5%",
      label: "Accuracy Rate",
      icon: "🎯",
    },
    {
      value: "95%",
      label: "Risk Detection",
      icon: "🔍",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            Trusted by Educators Worldwide
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of teachers using TrueTest for secure online exams
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white p-8 text-center shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4 text-5xl">{metric.icon}</div>
              <div className="mb-2 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {metric.value}
              </div>
              <div className="text-lg font-medium text-gray-600">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
