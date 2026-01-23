export default function FeaturesSection() {
  const features = [
    {
      icon: "📝",
      title: "MCQ Builder",
      description:
        "Create multiple-choice questions effortlessly with an intuitive interface. Add questions, options, and set correct answers in seconds.",
    },
    {
      icon: "✅",
      title: "Auto Grading",
      description:
        "Instant evaluation and scoring. Students get immediate feedback, and you get accurate results without manual grading.",
    },
    {
      icon: "⏱️",
      title: "Exam Timer",
      description:
        "Set custom durations for each exam. Auto-submit when time runs out to ensure fairness and prevent late submissions.",
    },
  ];

  return (
    <section id="features" className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            Powerful Features for Modern Exams
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to create, conduct, and evaluate online exams
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-4 text-5xl">{feature.icon}</div>
              <h3 className="mb-3 text-2xl font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
