export default function ProctoringSection() {
  const proctoringFeatures = [
    { icon: "👤", label: "Face Detection" },
    { icon: "👥", label: "Multiple Face Alert" },
    { icon: "🔄", label: "Tab Switch Detection" },
    { icon: "📹", label: "Camera Monitoring" },
    { icon: "⚠️", label: "Auto Risk Scoring" },
    { icon: "🔒", label: "Fullscreen Enforcement" },
  ];

  return (
    <section id="security" className="bg-[#0B0F19] py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-2 text-sm font-semibold text-accent">
            AI-Powered Proctoring
          </div>
          <h2 className="mb-4 text-4xl font-bold">
            Monitor Exams in Real-Time
          </h2>
          <p className="text-xl text-gray-400">
            Advanced behavior detection to ensure exam integrity without manual oversight
          </p>
        </div>

        {/* Feature Pills */}
        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {proctoringFeatures.map((feature, index) => (
            <div
              key={index}
              className="group rounded-full border border-gray-700 bg-gray-800/50 px-6 py-3 backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/10"
            >
              <span className="mr-2 text-2xl">{feature.icon}</span>
              <span className="font-medium text-gray-200 group-hover:text-white">
                {feature.label}
              </span>
            </div>
          ))}
        </div>

        {/* Risk Score Info */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8 backdrop-blur-sm">
          <h3 className="mb-4 text-2xl font-bold">Automated Risk Scoring</h3>
          <p className="mb-6 text-gray-400">
            Every suspicious behavior is logged and assigned a risk score. Teachers can
            review flagged attempts and make informed decisions.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-green-900/30 p-4 text-center border border-green-700/50">
              <div className="mb-2 text-3xl font-bold text-green-400">0-20</div>
              <div className="text-sm text-gray-300">Low Risk</div>
            </div>
            <div className="rounded-lg bg-yellow-900/30 p-4 text-center border border-yellow-700/50">
              <div className="mb-2 text-3xl font-bold text-yellow-400">21-50</div>
              <div className="text-sm text-gray-300">Medium Risk</div>
            </div>
            <div className="rounded-lg bg-red-900/30 p-4 text-center border border-red-700/50">
              <div className="mb-2 text-3xl font-bold text-red-400">51+</div>
              <div className="text-sm text-gray-300">High Risk</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
