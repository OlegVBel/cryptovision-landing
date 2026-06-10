export default function Footer() {
  return (
    <footer className="w-full px-40 py-20">
      <div className="flex justify-between items-start">
        {/* Brand */}
        <div className="flex flex-col gap-6 max-w-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4169e1] rounded-full flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="2" />
                <path d="M7 11l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-[#ecf0fc] font-extrabold text-2xl tracking-tight">Cryptovision</span>
          </div>
          <p className="text-[#ecf0fc] text-sm leading-[1.4]">
            At CryptoVision, we believe in the transformative power of blockchain and cryptocurrency technology.
            Our vision is to merge the worlds of design and crypto to create experiences that are not just visually
            stunning but also functionally groundbreaking.
          </p>
          <div className="flex gap-3">
            {['f', 't', 'in', 'yt'].map((social) => (
              <a key={social} href="#" className="w-8 h-8 border border-[#4f9af2] rounded-full flex items-center justify-center text-[#ecf0fc] text-xs hover:bg-[#4f9af2]/20 transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="flex flex-col gap-6">
          <h4 className="text-[#ecf0fc] font-bold text-base">Company</h4>
          <div className="flex flex-col gap-6 text-[#ecf0fc] text-sm">
            {['About', 'Features', 'Works', 'Career'].map((item) => (
              <a key={item} href="#" className="hover:text-[#4f9af2] transition-colors">{item}</a>
            ))}
          </div>
        </div>

        {/* Help */}
        <div className="flex flex-col gap-6">
          <h4 className="text-[#ecf0fc] font-bold text-base">Help</h4>
          <div className="flex flex-col gap-6 text-[#ecf0fc] text-sm">
            {['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'].map((item) => (
              <a key={item} href="#" className="hover:text-[#4f9af2] transition-colors">{item}</a>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div className="flex flex-col gap-6">
          <h4 className="text-[#ecf0fc] font-bold text-base">Resources</h4>
          <div className="flex flex-col gap-6 text-[#ecf0fc] text-sm">
            {['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'].map((item) => (
              <a key={item} href="#" className="hover:text-[#4f9af2] transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
