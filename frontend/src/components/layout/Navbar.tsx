import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm transition-all">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            TrueTest
          </Link>

          {/* Navigation Links */}
          <div className="hidden items-center space-x-8 md:flex">
            <Link href="#features" className="text-gray-700 hover:text-primary">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-700 hover:text-primary">
              How it Works
            </Link>
            <Link href="#security" className="text-gray-700 hover:text-primary">
              Security
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="text-gray-700 hover:text-primary"
            >
              Login
            </Link>
            <Link
              href="/dashboard/create-exam"
              className="rounded-lg bg-primary px-6 py-2.5 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Create Exam
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
