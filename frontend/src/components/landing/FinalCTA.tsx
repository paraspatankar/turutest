import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="border-t border-gray-100 bg-gray-50 py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="mb-6 text-4xl font-semibold text-gray-900">
          Ready to get started?
        </h2>
        
        <p className="mb-10 text-lg text-gray-600">
          Create your first exam in minutes
        </p>
        
        <Link
          href="/dashboard/create-exam"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Create an Exam
        </Link>
      </div>
    </section>
  );
}
