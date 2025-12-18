"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-black text-white p-4">
            <h2 className="mb-4 text-2xl font-bold">Something went wrong!</h2>
            <p className="mb-8 text-muted-foreground text-center max-w-md">
                Our AI agents hit a snag. Don't worry, no credits were deducted.
            </p>
            <div className="flex gap-4">
                <Button variant="outline" onClick={() => window.location.href = "/"}>
                    Go Home
                </Button>
                <Button variant="premium" onClick={() => reset()}>
                    Try again
                </Button>
            </div>
        </div>
    );
}
