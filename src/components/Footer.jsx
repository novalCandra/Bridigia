import { Flower, Heart } from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer className="py-12 border-t border-[#F1E4E4] bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.4em] text-[#BCAAA4] font-semibold mb-4">
            Made with love for my only one.
          </p>
          <div className="flex justify-center space-x-6 text-[#D7CCC8]">
            <Heart
              size={18}
              className="hover:text-[#E57373] transition-colors cursor-pointer"
            />
            <Flower
              size={18}
              className="hover:text-[#E57373] transition-colors cursor-pointer"
            />
          </div>
          <p className="text-[10px] text-[#D7CCC8] tracking-widest uppercase mt-2">
            &copy; 2026 NovelDinata
          </p>
        </div>
      </footer>
    </>
  );
}
