"use client";

import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function PricingPage() {
    const tiers = [
        {
            name: "Starter",
            price: "$19",
            desc: "Perfect for testing the waters.",
            features: ["10 Reels / month", "Basic Templates", "720p Export", "Standard Support"]
        },
        {
            name: "Creator",
            price: "$49",
            desc: "For serious growth hackers.",
            features: ["50 Reels / month", "Virality Scoring", "1080p Export", "Brand Kit Support", "Priority Support"],
            popular: true
        },
        {
            name: "Agency",
            price: "$149",
            desc: "Scale your client operations.",
            features: ["Unlimited Reels", "White-label reports", "4K Export", "API Access", "Dedicated Success Manager"]
        }
    ];

    return (
        <main className="min-h-screen bg-background text-foreground pt-24 px-4 overflow-hidden">
            <Navbar />

            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Simple Pricing, Infinite Scale.</h1>
                <p className="text-xl text-muted-foreground">Start for free, upgrade when you go viral.</p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {tiers.map((tier, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`glass p-8 rounded-3xl relative border flex flex-col ${tier.popular ? "border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.15)] scale-105" : "border-white/10 hover:border-white/20"}`}
                    >
                        {tier.popular && (
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                                Most Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-lg font-medium text-muted-foreground mb-2">{tier.name}</h3>
                            <div className="text-4xl font-bold mb-2">{tier.price}<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                            <p className="text-sm text-muted-foreground">{tier.desc}</p>
                        </div>

                        <div className="space-y-4 mb-8 flex-1">
                            {tier.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3 text-sm">
                                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                        <Check size={12} />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <Button variant={tier.popular ? "premium" : "outline"} className="w-full">
                            Choose {tier.name}
                        </Button>
                    </motion.div>
                ))}
            </div>
        </main>
    );
}
