import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";

const menuItems = [
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Pricing",
    href: "#pricing",
  },
  {
    label: "Documentation",
    href: "#docs",
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg">

            <Link2 className="h-5 w-5" />

          </div>

          <div>

            <h2 className="text-2xl font-bold tracking-tight">

              QuickLink

            </h2>

            <p className="-mt-1 text-xs text-slate-500">

              Smart URL Platform

            </p>

          </div>

        </Link>

        {/* Navigation */}

        <nav className="hidden items-center gap-10 md:flex">

          {menuItems.map((item) => (

            <Link
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-slate-600 transition-all duration-300 hover:text-blue-600"
            >
              {item.label}
            </Link>

          ))}

        </nav>

        {/* Right */}

        <div className="flex items-center gap-3">

          <Button
            variant="ghost"
            className="rounded-xl px-5"
          >
            Login
          </Button>

          <Button
            className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start Free
          </Button>

        </div>

      </div>

    </header>
  );
}