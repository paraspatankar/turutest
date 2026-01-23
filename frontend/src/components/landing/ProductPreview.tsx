import Image from "next/image";

export default function ProductPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-indigo-100 opacity-40 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-100 opacity-40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center animate-fade-in">
          <div className="mb-4 inline-block rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-white shadow-lg">
            💎 Product Showcase
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-5xl font-bold text-transparent">
            Everything You Need to Run Secure Exams
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            From creation to evaluation, all in one seamless platform
          </p>
        </div>

        {/* Stacked Screenshots with Depth */}
        <div className="space-y-12">
          {/* Screenshot 1 */}
          <div
            className="group relative mx-auto max-w-4xl animate-slide-up"
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-4 shadow-2xl transition-all hover:scale-[1.02] hover:shadow-purple-200">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
              
              <Image
                src="/images/exam-creation.png"
                alt="Exam Creation Interface"
                width={900}
                height={600}
                className="relative z-10 rounded-xl transition-transform group-hover:scale-[1.01]"
              />
              
              {/* Glow effect */}
              <div className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 blur-xl transition-opacity group-hover:opacity-30" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -right-4 -top-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg">
              🎯 Create with Ease
            </div>
          </div>

          {/* Screenshot 2 */}
          <div
            className="group relative mx-auto max-w-4xl animate-slide-up animation-delay-200"
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-4 shadow-2xl transition-all hover:scale-[1.02] hover:shadow-indigo-200">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
              
              <Image
                src="/images/exam-taking.png"
                alt="Exam Taking Interface"
                width={900}
                height={600}
                className="relative z-10 rounded-xl transition-transform group-hover:scale-[1.01]"
              />
              
              {/* Glow effect */}
              <div className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 blur-xl transition-opacity group-hover:opacity-30" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -left-4 -top-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-lg">
              ⚡ Monitor in Real-Time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
