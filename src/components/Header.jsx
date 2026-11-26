import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const nav = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Photo Gallery", path: "/gallery" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/logo.png"
            alt="Logo"
            className="h-14 md:h-16 object-contain"
          />
          <div className="leading-tight">
            <p className="text-[16px] md:text-[18px] font-bold text-[#213591]">Griva Insurance</p>
            <p className="text-[12px] md:text-[13px] font-semibold text-[#E8021E]">Solution</p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="relative text-[#213591] font-semibold text-[15px] transition duration-300 group"
            >
              {item.name}

              {/* UNDERLINE */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#E8021E] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          {/* CTA BUTTON */}
          <Link to="/quote">
            <button className="ml-4 bg-[#213591] text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-[#1a2b75] hover:scale-105 transition-all duration-300">
              Get Quote
            </button>
          </Link>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          className="lg:hidden text-[#213591]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/90 backdrop-blur-md px-6 pb-6 shadow-lg">
          <div className="flex flex-col gap-5 pt-4">
            {nav.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="text-[#213591] font-semibold text-lg hover:text-[#E8021E] transition"
              >
                {item.name}
              </Link>
            ))}

            {/* CTA */}
            <Link to="/quote" onClick={() => setOpen(false)}>
              <button className="w-full bg-[#213591] text-white py-3 rounded-lg font-bold mt-2">
                Get Free Quote
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;