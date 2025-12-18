"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 w-full z-50 glass border-b-0 rounded-b-2xl mx-auto max-w-5xl left-0 right-0 mt-4"
        >
            <div className="px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                    REELRUSH AI
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost" className="text-muted-foreground hover:text-white">Login</Button>
                    </Link>
                    <Link href="/create">
                        <Button variant="premium" className="rounded-full">Create My Reel</Button>
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}
