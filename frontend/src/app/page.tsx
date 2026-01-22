import { Navbar, Footer } from "@/components/layout";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-primary">TrueTest</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Secure Online Exams. Built for Focus.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/dashboard/create-exam"
              className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
            >
              Create Exam
            </a>
            <a
              href="/login"
              className="px-8 py-3 bg-white text-primary font-semibold rounded-lg border-2 border-primary hover:bg-indigo-50 transition-colors"
            >
              Login
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
