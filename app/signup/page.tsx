import { Store, User } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-12 bg-gray-100 min-h-[calc(100vh-8rem)]">
      <h1 className="text-2xl font-semibold mb-8">Choose Account Type</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-md shadow-md p-6 w-72 flex flex-col items-center text-center border border-gray-100 hover:shadow-lg transition">
          <User className="w-12 h-12 text-gray-600 mb-4" />
          <h2 className="text-lg font-semibold">Individual</h2>
          <p className="text-sm text-gray-500 mb-6">
            For personal use (Regular courier service).
          </p>
          <Link
            href="/signup/individual"
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md font-medium hover:bg-gray-300 transition"
          >
            SIGN UP
          </Link>
        </div>

        <div className="bg-white rounded-md shadow-md p-6 w-72 flex flex-col items-center text-center border border-green-300 hover:shadow-lg transition">
          <Store className="w-12 h-12 text-green-600 mb-4" />
          <h2 className="text-lg font-semibold text-green-700">Business</h2>
          <p className="text-sm text-gray-500 mb-6">For business use.</p>
          <Link
            href="/signup/business"
            className="bg-green-600 text-white px-4 py-2 rounded-md font-medium hover:bg-green-700 transition"
          >
            SIGN UP
          </Link>
        </div>
      </div>
    </section>
  );
}
