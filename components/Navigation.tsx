"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold hover:text-blue-400 transition">
            Natalie King
          </Link>
          <div className="flex gap-6">
            <Link
              href="/"
              className={`hover:text-blue-400 transition ${isActive("/") ? "text-blue-400" : ""}`}
            >
              Home
            </Link>
            <Link
              href="/#personal-projects"
              className="hover:text-blue-400 transition"
            >
              Personal Projects
            </Link>
            <Link
              href="/#contracting-work"
              className="hover:text-blue-400 transition"
            >
              Contracting Work
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
