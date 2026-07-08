import Link from "next/link";
import { Link2, Mail } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const quickLinks = [
    {
        title: "Features",
        href: "#features",
    },
    {
        title: "Documentation",
        href: "#",
    },
    {
        title: "Privacy Policy",
        href: "/privacy-policy",
    },
    {
        title: "Terms",
        href: "/terms",
    },
];

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-50">

            <div className="mx-auto max-w-7xl px-6 py-16">

                <div className="grid gap-12 md:grid-cols-3">

                    {/* Brand */}

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">

                                <Link2 size={20} />

                            </div>

                            <div>

                                <h3 className="text-xl font-bold">
                                    QuickLink
                                </h3>

                                <p className="text-sm text-slate-500">
                                    Smart URL Platform
                                </p>

                            </div>

                        </div>

                        <p className="mt-6 max-w-sm leading-7 text-slate-600">

                            Create branded short links, protect them with passwords,
                            generate QR codes and track analytics from one place.

                        </p>

                    </div>

                    {/* Links */}

                    <div>

                        <h4 className="font-semibold text-slate-900">
                            Quick Links
                        </h4>

                        <div className="mt-5 flex flex-col gap-3">

                            {quickLinks.map((item) => (

                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="text-slate-600 transition hover:text-blue-600"
                                >
                                    {item.title}
                                </Link>

                            ))}

                        </div>

                    </div>

                    {/* Contact */}

                    <div>

                        <h4 className="font-semibold text-slate-900">
                            Connect
                        </h4>

                        <div className="mt-5 flex gap-4">

                            <button className="rounded-xl border p-3 transition hover:bg-blue-600 hover:text-white">
                                <FaGithub size={20} />
                            </button>

                            <button className="rounded-xl border p-3 transition hover:bg-blue-600 hover:text-white">
                                <FaLinkedin size={20} />
                            </button>

                            <button className="rounded-xl border p-3 transition hover:bg-blue-600 hover:text-white">
                                <Mail size={20} />
                            </button>

                        </div>

                    </div>

                </div>

                <div className="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">

                    © {new Date().getFullYear()} QuickLink. Built with Next.js,
                    TypeScript, Tailwind CSS and Prisma.

                </div>

            </div>

        </footer>
    );
}