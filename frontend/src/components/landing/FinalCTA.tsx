import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-accent py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
          Ready to Transform Your Online Exams?
        </h2>
        <p className="mb-10 text-xl text-indigo-100">
          Join educators worldwide who trust TrueTest for secure, AI-powered exam proctoring.
          Get started in minutes—no credit card required.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard/create-exam"
            className="rounded-lg bg-white px-10 py-4 text-lg font-semibold text-primary shadow-xl transition-all hover:bg-gray-100 hover:shadow-2xl"
          >
            Create Your First Exam
          </Link>
          <Link
            href="/login"
            className="rounded-lg border-2 border-white bg-transparent px-10 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white opacity-10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-purple-300 opacity-10 blur-3xl" />
    </section>
  );
}
