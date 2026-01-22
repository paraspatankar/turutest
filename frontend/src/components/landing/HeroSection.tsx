import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <h1 className="text-5xl font-bold leading-tight text-gray-900 md:text-6xl">
              Secure Online Exams.{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Built for Focus.
              </span>
            </h1>
            <p className="text-xl text-gray-600 md:text-2xl">
              Conduct MCQ exams with AI-powered proctoring. Auto-grade responses,
              monitor behavior, and identify suspicious activity—all in one platform.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/dashboard/create-exam"
                className="group relative overflow-hidden rounded-lg bg-primary px-8 py-4 text-center font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
              >
                <span className="relative z-10">Create Exam</span>
                <div className="absolute inset-0 -z-0 bg-gradient-to-r from-primary-dark to-primary opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
              <Link
                href="/login"
                className="rounded-lg border-2 border-primary bg-white px-8 py-4 text-center font-semibold text-primary transition-all hover:bg-indigo-50"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl bg-white p-4 shadow-2xl transition-transform hover:scale-105">
              <Image
                src="/images/hero-dashboard.png"
                alt="TrueTest Dashboard Preview"
                width={600}
                height={450}
                className="rounded-lg"
                priority
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -right-4 -top-4 h-72 w-72 rounded-full bg-purple-200 opacity-20 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-72 w-72 rounded-full bg-indigo-200 opacity-20 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
