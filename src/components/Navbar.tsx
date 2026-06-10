export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-20 py-4 fixed top-0 left-0 z-50 bg-[#060a16]/90 backdrop-blur-sm border-b border-white/5">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#4169e1] rounded-full flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="2" />
            <path d="M7 11l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="text-[#ecf0fc] font-extrabold text-2xl tracking-tight">Cryptovision</span>
      </div>

      {/* Nav links */}
      <div className="flex items-center gap-14">
        {['Home', 'Services', 'About', 'Support'].map((item) => (
          <a key={item} href="#" className="text-[#ecf0fc] text-base hover:text-[#4f9af2] transition-colors">
            {item}
          </a>
        ))}
      </div>

      {/* Auth buttons */}
      <div className="flex items-center gap-4">
        <a href="#" className="text-[#ecf0fc] font-bold text-base hover:text-[#4f9af2] transition-colors">Log in</a>
        <a href="#" className="bg-[#4169e1] text-[#ecf0fc] font-bold text-base px-8 py-2.5 rounded-full hover:bg-[#3558cc] transition-colors">
          Sign up
        </a>
      </div>
    </nav>
  )
}
