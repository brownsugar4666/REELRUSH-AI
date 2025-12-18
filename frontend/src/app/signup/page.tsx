"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";

export default function SignupPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [error, setError] = useState("");

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/api/v1/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, full_name: fullName })
            });

            if (res.ok) {
                // Auto login after signup
                const loginRes = await fetch('http://localhost:8000/api/v1/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams({ username: email, password })
                });

                if (loginRes.ok) {
                    const data = await loginRes.json();
                    localStorage.setItem('token', data.access_token);
                    window.location.href = '/dashboard';
                }
            } else {
                const data = await res.json();
                setError(data.detail || "Signup failed");
            }
        } catch (err) {
            setError("Signup failed");
        }
    };

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <Navbar />
            <div className="w-full max-w-md space-y-8 glass p-8 rounded-3xl border-purple-500/20">
                <div className="text-center">
                    <h2 className="text-3xl font-bold">Start Creating</h2>
                    <p className="text-muted-foreground mt-2">Join the AI creative revolution</p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div>
                        <Input
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <Input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="text-red-400 text-sm">{error}</p>}

                    <Button type="submit" variant="premium" className="w-full h-12">
                        Create Account
                    </Button>
                </form>

                <div className="text-center text-sm">
                    Already have an account? <Link href="/login" className="text-purple-400 hover:underline">Log in</Link>
                </div>
            </div>
        </main>
    );
}
