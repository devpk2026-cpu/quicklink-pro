"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link2 } from "lucide-react";

export default function UrlForm() {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-2xl">

      <div className="flex flex-col gap-4 md:flex-row">

        <div className="relative flex-1">

          <Link2 className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <Input
            placeholder="Paste your long URL here..."
            className="h-14 rounded-xl border-slate-200 pl-14 text-base"
          />

        </div>

        <Button
          className="h-14 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 text-base font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
        >
          Shorten URL
        </Button>

      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm font-medium text-slate-600">

        <span>✓ No Signup Required</span>

        <span>⚡ Instant Redirect</span>

        <span>🔒 Password Protected</span>

        <span>📈 Analytics</span>

      </div>

    </div>
  );
}