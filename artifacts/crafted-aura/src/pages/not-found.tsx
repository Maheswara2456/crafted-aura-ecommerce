import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center px-4">
      <div className="text-center fade-in">
        <h1 className="font-serif text-8xl font-bold text-primary/20 mb-4">404</h1>
        <h2 className="font-serif text-3xl font-bold text-[#2C2416] mb-3">Page not found</h2>
        <p className="font-sans text-sm text-[#6B5A3E] mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors">
          Back to Home <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
