import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [ismenuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { id: "home", label: "Home" },
    { id: "story", label: "Out Story" },
    { id: "memories", label: "Memories" },
    { id: "love", label: "Love better" },
  ];
  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500  "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-8"}`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <span className="text-2xl font-serif italic tracking-tight text-[#7D6B6B]">
              Bridigia
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium tracking-wide text-[#8D7B7B] hover:text-[#E57373] transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#E57373] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-[#8D7B7B]"
            onClick={() => setMenuOpen(!ismenuOpen)}
          >
            {setMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </>
  );
}
