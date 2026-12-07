import { Navbar } from "@/components";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
        <Navbar />
        <main className="flex flex-col items-center justify-center h-screen p-24">
            <span className="text-xl">Hola Mundo</span>
            {children}
        </main>
        </>
    );
}