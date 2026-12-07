import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Juan Castro",
    description: "About Juan Castro",
    keywords: ["Juan Castro", "About", "Contact", "Pricing"],
}

export default function AboutPage() {
    return (
        <>
            <span className="text-5xl">About Page</span>
        </>
    );
}