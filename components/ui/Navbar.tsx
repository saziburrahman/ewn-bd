"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <div className="bg-white text-gray-900 px-3 py-1 font-bold text-lg">
              DAK
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Image
                src="/uk-flag.png"
                alt="English"
                width={25}
                height={20}
                className="inline-block mr-1"
              />
              <span className="text-gray-400 text-md px-3 pb-2">ENGLISH</span>
            </div>

            <Link
              href="/"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-sm font-medium transition-colors duration-200"
            >
              SIGN IN
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-800">
            <div className="border-t border-gray-700 pt-3">
              <Image
                src="/uk-flag.png"
                alt="English"
                width={20}
                height={14}
                className="inline-block mr-2"
              />
              <span className="text-gray-400 text-sm px-3 pb-2">Language</span>
            </div>

            <div className="border-t border-gray-700 pt-3">
              <Link
                href="/"
                className="bg-green-600 hover:bg-green-700 text-white block w-full text-left px-3 py-2 text-base font-medium rounded"
              >
                SIGN IN
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
