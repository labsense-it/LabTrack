"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { name: "Chemicals", href: "/chemicals" },
        { name: "Containers", href: "/containers" },
        { name: "Projects", href: "/projects" },
        { name: "Employees", href: "/employees" },
        /* { name: "Analytics", href: "/analytics" }, */
        { name: "Usage History", href: "/usage/history" },
    ];

    return (
        <nav className="text-blue-600 border-b border-blue-300">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold ">
                        LabTrack
                    </Link>

                    {/* Navigation Links */}
                    <ul className="flex gap-10">
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-md font-medium transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Action Button */}
                    <Link
                        href="/usage/log"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white font-semibold transition-all hover:bg-blue-700"
                    >
                        Log New Usage
                    </Link>
                </div>
            </div>
        </nav>
    );
}
