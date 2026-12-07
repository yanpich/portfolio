import { ArrowUp } from "lucide-react";
import { usePortfolioData } from "../context/PortfolioContext";

export default function Footer() {
  const { data } = usePortfolioData();
  const { profile } = data;

  return (
    <footer className="relative z-10 border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-12">
        <p className="font-mono text-xs text-[#94a3b8]">
          &copy; {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#ffffff1a] bg-[#ffffff08] px-4 py-2 text-[0.82rem] font-semibold text-[#cbd5e1] transition-all duration-200 hover:border-[#f9731680] hover:text-[#fb923c]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
