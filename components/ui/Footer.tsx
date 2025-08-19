"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0a1a0a] text-white text-sm py-3">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-8">
        <div className="mb-2 md:mb-0">&copy; 2022 Example@Test Limited</div>

        <div className="flex flex-wrap justify-center gap-4 mb-2 md:mb-0">
          <Link href="/faqs" className="hover:underline">
            FAQs
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact Us
          </Link>
          <Link href="/shipment" className="hover:underline">
            Shipment Charges
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Image src="/uk-flag.png" alt="English" width={20} height={14} />
          <span>ENGLISH</span>
          <span className="ml-2">Version 1.0.1</span>
        </div>
      </div>
    </footer>
  );
}
