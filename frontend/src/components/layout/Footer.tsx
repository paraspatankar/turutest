import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Product Column */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Product</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#features" className="text-gray-600 hover:text-primary">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-gray-600 hover:text-primary">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#demo" className="text-gray-600 hover:text-primary">
                  Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Security Column */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Security</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#privacy" className="text-gray-600 hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#security" className="text-gray-600 hover:text-primary">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#docs" className="text-gray-600 hover:text-primary">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#support" className="text-gray-600 hover:text-primary">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:hello@truetest.com" className="text-gray-600 hover:text-primary">
                  Email Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          © 2026 TrueTest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
