export default function FeaturesSection() {
  const features = [
    {
      title: "MCQ Auto-Evaluation",
      description: "Create multiple-choice questions and get instant automated grading.",
    },
    {
      title: "AI-Powered Proctoring",
      description: "Real-time behavior monitoring with face detection and activity tracking.",
    },
    {
      title: "Risk Analysis",
      description: "Identify suspicious patterns with automated risk scoring.",
    },
  ];

  return (
    <section id="features" className="border-t border-gray-100 bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold text-gray-900">
            Core Capabilities
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need for secure online examinations
          </p>
        </div>

        <div className="space-y-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border-l-2 border-indigo-600 pl-6"
            >
              <h3 className="mb-2 text-2xl font-medium text-gray-900">
                {feature.title}
              </h3>
              <p className="text-lg text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
