"use client";

import { Navbar } from "@/components/landing/Navbar";
import { motion } from "framer-motion";
import { Loader2, Play, CheckCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { ReelPlayer } from "@/components/ui/ReelPlayer";

function DashboardContent() {
    const searchParams = useSearchParams();
    const activeReelId = searchParams.get("reelId");

    const [reelStatus, setReelStatus] = useState<any>(null);

    useEffect(() => {
        if (!activeReelId) return;

        const poll = async () => {
            try {
                const res = await fetch(`http://localhost:8000/api/v1/reels/${activeReelId}`);
                if (res.ok) {
                    const data = await res.json();
                    setReelStatus(data);
                }
            } catch (e) {
                console.error("Polling error", e);
            }
        };

        poll(); // initial
        const interval = setInterval(poll, 2000); // poll every 2s
        return () => clearInterval(interval);
    }, [activeReelId]);

    return (
        <div className="max-w-7xl mx-auto">
            <header className="mb-12 flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Your Reels</h1>
                <div className="text-sm text-muted-foreground">Credits: 10/10</div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Active Processing Card */}
                {activeReelId && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-6 rounded-3xl border relative overflow-hidden group transition-all duration-300 ${reelStatus?.status === 'completed' ? 'glass border-green-500/50' : 'glass border-purple-500/30'
                            }`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-50" />

                        <div className="relative z-10 flex justify-between items-start mb-8">
                            {reelStatus?.status === 'completed' ? (
                                <div className="flex gap-2">
                                    <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-medium border border-green-500/20 flex items-center gap-2">
                                        <CheckCircle className="w-3 h-3" /> Ready
                                    </span>
                                    {reelStatus?.virality_score && (
                                        <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-medium border border-purple-500/20 flex items-center gap-2">
                                            🚀 Score: {reelStatus.virality_score}
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-medium border border-purple-500/20 flex items-center gap-2">
                                    <Loader2 className="w-3 h-3 animate-spin" /> {reelStatus?.status?.replace('_', ' ').toUpperCase() || "PROCESSING"}
                                </span>
                            )}
                            <span className="text-xs text-muted-foreground">Just now</span>
                        </div>

                        <h3 className="text-xl font-bold mb-2 relative z-10">New Campaign</h3>

                        {reelStatus?.status === 'completed' ? (
                            <div className="mt-4 w-full">
                                <p className="text-sm text-muted-foreground mb-4">Your virality optimized reel is ready.</p>
                                <ReelPlayer src={reelStatus.result} />

                                <a
                                    href={reelStatus.result}
                                    download
                                    className="block w-full text-center mt-4 text-xs text-muted-foreground hover:text-white underline"
                                >
                                    Download File
                                </a>
                            </div>
                        ) : (
                            <>
                                <p className="text-sm text-muted-foreground mb-8">
                                    {reelStatus?.status === 'analyzing_trends' && "Analyzing viral signals..."}
                                    {reelStatus?.status === 'writing_hook' && "Crafting 3-second hook..."}
                                    {reelStatus?.status === 'scripting' && "Generating script & visuals..."}
                                    {reelStatus?.status === 'editing' && "Assembling final cut..."}
                                    {!reelStatus?.status && "Initializing agents..."}
                                </p>
                                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-purple-400 to-blue-400 h-full transition-all duration-1000"
                                        style={{ width: `${reelStatus?.progress || 5}%` }}
                                    />
                                </div>
                            </>
                        )}
                    </motion.div>
                )}

                {/* Completed Mock */}
                {[1, 2].map((i) => (
                    <div key={i} className="glass p-6 rounded-3xl group hover:bg-white/5 transition-colors opacity-50 hover:opacity-100">
                        <div className="aspect-[9/16] bg-black/40 rounded-xl mb-4 flex items-center justify-center relative group-hover:shadow-2xl transition-all">
                            <Play className="fill-white text-white opacity-50 group-hover:opacity-100 transition-opacity w-12 h-12" />
                        </div>
                        <h3 className="text-lg font-bold">Lifestyle Vlog #{i}</h3>
                        <div className="flex justify-between items-center mt-2">
                            <span className="text-green-400 text-sm font-medium">Viral Score: 92</span>
                            <span className="text-muted-foreground text-xs">2 days ago</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Dashboard() {
    return (
        <main className="min-h-screen bg-background text-foreground pt-24 px-6 md:px-12">
            <Navbar />
            <Suspense fallback={<div className="text-white text-center pt-20">Loading Dashboard...</div>}>
                <DashboardContent />
            </Suspense>
        </main>
    )
}
