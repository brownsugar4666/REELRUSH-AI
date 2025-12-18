"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";

export default function CreateReel() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        brand: "",
        topic: "",
        goal: "",
    });

    const handleNext = () => setStep((s) => s + 1);
    const handleBack = () => setStep((s) => s - 1);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-lg z-10">
                <div className="flex items-center justify-between mb-12">
                    <Link href="/" className="text-muted-foreground hover:text-white transition-colors flex items-center gap-2">
                        <ArrowLeft size={16} /> Back
                    </Link>
                    <div className="flex gap-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className={`h-1.5 w-8 rounded-full transition-colors ${i <= step ? "bg-white" : "bg-white/20"}`} />
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h1 className="text-4xl font-bold tracking-tight">First, who is this for?</h1>
                            <p className="text-xl text-muted-foreground">Enter your brand name or handle.</p>
                            <Input
                                autoFocus
                                placeholder="e.g. Nike, @username"
                                value={formData.brand}
                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                onKeyDown={(e) => e.key === "Enter" && formData.brand && handleNext()}
                            />
                            <Button
                                onClick={handleNext}
                                disabled={!formData.brand}
                                variant="premium"
                                className="w-full h-14 text-lg"
                            >
                                Next <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h1 className="text-4xl font-bold tracking-tight">What are you promoting?</h1>
                            <p className="text-xl text-muted-foreground">Paste a URL, news article, or just a topic.</p>
                            <Input
                                autoFocus
                                placeholder="e.g. New sneaker launch, AI news..."
                                value={formData.topic}
                                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                                onKeyDown={(e) => e.key === "Enter" && formData.topic && handleNext()}
                            />
                            <div className="flex gap-4">
                                <Button variant="ghost" className="h-14 px-8" onClick={handleBack}>
                                    Back
                                </Button>
                                <Button
                                    onClick={handleNext}
                                    disabled={!formData.topic}
                                    variant="premium"
                                    className="flex-1 h-14 text-lg"
                                >
                                    Next <ChevronRight className="ml-2 w-5 h-5" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h1 className="text-4xl font-bold tracking-tight">What's the goal?</h1>
                            <p className="text-xl text-muted-foreground">We'll optimize the hook accordingly.</p>

                            <div className="grid grid-cols-1 gap-4">
                                {['Viral Awareness', 'Sales / Conversion', 'Educational'].map((goal) => (
                                    <button
                                        key={goal}
                                        onClick={() => setFormData({ ...formData, goal })}
                                        className={`p-6 rounded-xl border text-left transition-all duration-200 ${formData.goal === goal
                                            ? "bg-white text-black border-white scale-[1.02]"
                                            : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30"
                                            }`}
                                    >
                                        <span className="text-lg font-bold block">{goal}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-4 mt-6">
                                <Button variant="ghost" className="h-14 px-8" onClick={handleBack}>
                                    Back
                                </Button>
                                <Button
                                    onClick={async () => {
                                        try {
                                            const res = await fetch("http://localhost:8000/api/v1/reels/", {
                                                method: "POST",
                                                headers: { "Content-Type": "application/json" },
                                                body: JSON.stringify({
                                                    brand_name: formData.brand,
                                                    topic: formData.topic,
                                                    goal: formData.goal
                                                })
                                            });
                                            if (res.ok) {
                                                const data = await res.json();
                                                // Redirect to dashboard with ID
                                                window.location.href = `/dashboard?reelId=${data.reel_id}`;
                                            } else {
                                                alert("Failed to create reel. Ensure backend is running.");
                                            }
                                        } catch (e) {
                                            alert("Error connecting to server. Is uvicorn running?");
                                        }
                                    }}
                                    disabled={!formData.goal}
                                    variant="premium"
                                    className="flex-1 h-14 text-lg"
                                >
                                    Create Reel (Generate)
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
