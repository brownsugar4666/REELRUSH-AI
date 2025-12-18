"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/button";
import Link from "next/link";
import { Play } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
            </div>

            <div className="relative z-10 text-center max-w-5xl px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block mb-4 px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
                        <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            ✨ AI-Powered Creative Agency
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
                        Viral Reels in <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 glow-text">
                            10 Minutes.
                        </span>
                    </h1>

                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                        Stop creating content manually. Our agents analyze trends, write hooks, script videos, and assemble edits that dominate the algorithm.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/create">
                            <Button variant="premium" size="lg" className="h-14 px-8 text-lg shadow-[0_0_40px_-10px_rgba(168,85,247,0.5)]">
                                Create My Reel
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="h-14 px-8 border-white/10 hover:bg-white/5">
                            <Play className="w-4 h-4 mr-2" fill="currentColor" /> Watch the Demo
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-20 hidden lg:block glass p-4 rounded-2xl w-64"
            >
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">🚀</div>
                    <div className="text-sm font-bold">Trend Found</div>
                </div>
                <p className="text-xs text-muted-foreground">"Old Money Aesthetic" is trending +400%</p>
            </motion.div>
        </section>
    );
}
