const imgSeamless = "https://www.figma.com/api/mcp/asset/50acb2b8-841d-4252-b97b-f686c325d7e9"
const imgSecure = "https://www.figma.com/api/mcp/asset/962da2ff-8a9c-415b-a0dd-c520103bd46e"
const imgRealtime = "https://www.figma.com/api/mcp/asset/c5f26b60-6698-4cc5-9c38-5248c350814a"

const features = [
  {
    icon: imgSeamless,
    title: 'Seamless Trading',
    description: 'Experience easy and efficient trading with our user-friendly interface and quick buy/sell options.',
  },
  {
    icon: imgSecure,
    title: 'Secure Wallets',
    description: 'Trust in the security of your digital assets with our robust wallet integration and advanced security measures.',
  },
  {
    icon: imgRealtime,
    title: 'Real-Time Insights',
    description: 'Stay ahead of the market with access to real-time data, charts, and trends for informed decision-making.',
  },
]

export default function Features() {
  return (
    <section className="w-full px-40 py-20">
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-white font-bold text-[19px] mb-3">What Sets Us Apart</p>
        <h2 className="text-white font-bold text-[40px] leading-[1.4] max-w-2xl mx-auto">
          Trade, Secure, and Stay Informed with Crypto Vision
        </h2>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="border-2 border-[#4f9af2] rounded-2xl p-7 pt-10 flex flex-col gap-3 hover:bg-[#4f9af2]/5 transition-colors"
          >
            <div className="w-8 h-8">
              <img src={feature.icon} alt={feature.title} className="w-full h-full object-contain" />
            </div>
            <h3 className="text-[#ecf0fc] font-bold text-[23px] leading-[1.4]">{feature.title}</h3>
            <p className="text-[#ecf0fc] font-normal text-[19px] leading-[1.4]">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
