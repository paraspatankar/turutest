export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: "📝",
      title: "Create Exam",
      description: "Build your MCQ exam with custom questions and settings",
      color: "from-blue-500 to-indigo-600",
    },
    {
      number: 2,
      icon: "🔗",
      title: "Share Link",
      description: "Send the exam link to your students via email or LMS",
      color: "from-indigo-500 to-purple-600",
    },
    {
      number: 3,
      icon: "✍️",
      title: "Students Take Test",
      description: "Students attempt the exam with real-time proctoring active",
      color: "from-purple-500 to-pink-600",
    },
    {
      number: 4,
      icon: "📊",
      title: "View Results",
      description: "Get auto-graded scores and risk reports instantly",
      color: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-gradient-to-b from-white to-indigo-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center animate-fade-in">
          <div className="mb-4 inline-block rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-white shadow-lg">
            📋 Simple Process
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-5xl font-bold text-transparent">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            Get started in minutes with our simple 4-step process
          </p>
        </div>

        <div className="relative grid gap-12 md:grid-cols-4">
          {/* Animated connector line */}
          <div className="absolute left-0 right-0 top-16 hidden md:block">
            <div className="mx-auto h-1 w-[calc(100%-8rem)] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30">
              <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>
          </div>

          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative text-center animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Step Circle */}
              <div className="group relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} opacity-20 blur-xl transition-all group-hover:opacity-40 group-hover:blur-2xl`} />
                
                {/* Main circle */}
                <div className={`relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${step.color} shadow-xl transition-transform group-hover:scale-110`}>
                  <span className="text-5xl drop-shadow-lg">{step.icon}</span>
                  
                  {/* Number badge */}
                  <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-gray-900 shadow-lg ring-4 ring-white">
                    {step.number}
                  </div>
                </div>
              </div>

              {/* Step Content */}
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>

              {/* Bottom indicator */}
              <div className={`mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r ${step.color} opacity-60`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
