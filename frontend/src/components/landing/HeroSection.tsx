import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <h1 className="text-5xl font-semibold leading-tight text-gray-900 md:text-6xl">
              Secure online exams with AI proctoring
            </h1>
            
            <p className="text-xl text-gray-600">
              Create MCQ exams, monitor candidate behavior, and auto-evaluate results—all in one platform.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/dashboard/create-exam"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Create an Exam
              </Link>
              
              <Link
                href="/login"
                className="text-base font-medium text-gray-600 hover:text-gray-900"
              >
                Sign in →
              </Link>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
              <Image
                src="/images/hero-dashboard.png"
                alt="TrueTest Dashboard"
                width={600}
                height={450}
                className="w-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
