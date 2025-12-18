"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formData = new URLSearchParams();
            formData.append('username', email); // OAuth2 expects username
            formData.append('password', password);

            const res = await fetch('http://localhost:8000/api/v1/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('token', data.access_token);
                window.location.href = '/dashboard';
            } else {
                setError("Invalid credentials");
            }
        } catch (err) {
            setError("Login failed");
        }
    };

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <Navbar />
            <div className="w-full max-w-md space-y-8 glass p-8 rounded-3xl border-purple-500/20">
                <div className="text-center">
                    <h2 className="text-3xl font-bold">Welcome back</h2>
                    <p className="text-muted-foreground mt-2">Sign in to your creative studio</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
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
                        Sign In
                    </Button>
                </form>

                <div className="text-center text-sm">
                    Don&apos;t have an account? <Link href="/signup" className="text-purple-400 hover:underline">Sign up</Link>
                </div>
            </div>
        </main>
    );
}
