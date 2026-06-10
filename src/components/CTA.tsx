export default function CTA() {
  return (
    <section className="w-full px-40 py-20 flex items-center justify-between">
      <div>
        <h2 className="text-white font-bold text-[40px] leading-[1.4]">
          Ready to experience excellence?
        </h2>
        <p className="text-white font-bold text-[40px] leading-[1.4]">Start trading today.</p>
      </div>
      <div className="flex items-center gap-6">
        <a href="#" className="text-[#ecf0fc] font-bold text-[19px] hover:text-[#4f9af2] transition-colors">
          Log in
        </a>
        <a href="#" className="bg-[#4169e1] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full hover:bg-[#3558cc] transition-colors">
          Sign up for free
        </a>
      </div>
    </section>
  )
}
