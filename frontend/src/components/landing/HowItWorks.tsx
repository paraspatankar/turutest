export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: "📝",
      title: "Create Exam",
      description: "Build your MCQ exam with custom questions and settings",
    },
    {
      number: 2,
      icon: "🔗",
      title: "Share Link",
      description: "Send the exam link to your students via email or LMS",
    },
    {
      number: 3,
      icon: "✍️",
      title: "Students Take Test",
      description: "Students attempt the exam with real-time proctoring active",
    },
    {
      number: 4,
      icon: "📊",
      title: "View Results",
      description: "Get auto-graded scores and risk reports instantly",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Get started in minutes with our simple 4-step process
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-1 w-full bg-gradient-to-r from-primary to-accent md:block" />
              )}

              {/* Step Circle */}
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent shadow-lg">
                <span className="text-4xl">{step.icon}</span>
                <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-primary shadow-md">
                  {step.number}
                </div>
              </div>

              {/* Step Content */}
              <h3 className="mb-2 text-xl font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
