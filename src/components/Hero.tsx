const dashboardImg = "https://www.figma.com/api/mcp/asset/66c51112-792b-4dfb-a373-f30ab5f51232"

export default function Hero() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-40 text-center">
      {/* Badge */}
      <div className="mb-6">
        <span className="bg-[#4169e1] text-white text-sm font-medium capitalize px-6 py-1.5 rounded-full">
          # 1 Trading Platform award 2023
        </span>
      </div>

      {/* Headline */}
      <h1 className="text-[#ecf0fc] font-bold text-5xl leading-[1.4] max-w-4xl mb-4">
        Navigate the Future of Trading with Cryptovision
      </h1>
      <p className="text-[#fff1f1] font-bold text-[19px] max-w-lg mb-8 leading-[1.4]">
        Seamless Trading, Secure Wallets, and Real-Time Insights for a Future-Ready Financial Experience
      </p>

      {/* CTA buttons */}
      <div className="flex gap-3.5 mb-16">
        <a href="#" className="bg-[#4169e1] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full hover:bg-[#3558cc] transition-colors">
          Sign up for free
        </a>
        <a href="#" className="border-2 border-[#4f9af2] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full hover:bg-[#4f9af2]/10 transition-colors">
          Connect your wallet
        </a>
      </div>

      {/* Dashboard screenshot */}
      <div className="w-full max-w-5xl border-2 border-[#4f9af2] rounded-2xl overflow-hidden shadow-2xl bg-[#050c1d]">
        <img
          src={dashboardImg}
          alt="Cryptovision dashboard"
          className="w-full h-auto"
        />
      </div>
    </section>
  )
}
