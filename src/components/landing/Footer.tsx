import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950 py-12">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-slate-400 text-sm">
                    © 2025 GrowthMarket
                </div>
                <div className="flex gap-6 text-sm text-slate-400">
                    <Link href="#" className="hover:text-white transition-colors">
                        Terms
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Privacy
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        Contact
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        X/Twitter
                    </Link>
                </div>
            </div>
        </footer>
    );
}
