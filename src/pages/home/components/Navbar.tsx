import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "relative transition text-[#2f2b26] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-100 after:bg-[#b28a5b]"
      : "relative transition hover:text-[#2f2b26] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#b28a5b] after:transition-transform hover:after:scale-x-100";
  };
  return (
    <nav className="absolute left-0 right-0 top-0 z-20 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-lg font-semibold tracking-[0.2em] text-[#2f2b26]">
          LUXARIA
        </div>
        <div className="hidden items-center gap-8 text-sm uppercase tracking-[0.2em] text-[#5a5248] md:flex">
          <NavLink className={linkClass} to="/" aria-current="page">
            Home
          </NavLink>
          <NavLink className={linkClass} to="/rooms">
            Suites
          </NavLink>
          <NavLink className={linkClass} to="/experience">
            Experience
          </NavLink>
          <NavLink className={linkClass} to="/contact">
            Contact
          </NavLink>
        </div>
        <button className="rounded-full border border-[#d9cfc2] bg-white/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#3f3b36] transition hover:border-[#c8b8a4] hover:bg-white">
          Reserve
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
