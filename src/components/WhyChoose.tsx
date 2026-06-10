const imgPerformance = "https://www.figma.com/api/mcp/asset/02d5b9f9-2c53-4fa6-9bb2-80bc22870ff7"
const imgSecurity = "https://www.figma.com/api/mcp/asset/1d02fc68-1c8f-4fca-9119-1edcb5e9f642"
const imgSupport = "https://www.figma.com/api/mcp/asset/219780d9-7ef8-4e3e-8054-119940f0dd8b"
const imgInnovative = "https://www.figma.com/api/mcp/asset/00c1d8ab-b449-437c-a5cc-ecd5bead331d"
const imgTransparent = "https://www.figma.com/api/mcp/asset/d2ef6984-bc8b-420c-b6c6-d272c6d233f0"
const imgAppFrame = "https://www.figma.com/api/mcp/asset/88220cf6-4e6f-462e-92e7-c3291fbbb041"

const reasons = [
  {
    icon: imgPerformance,
    title: 'Performance-Driven Technology',
    description: 'Our platform harnesses cutting-edge technology, delivering unparalleled performance and ensuring you have the tools needed for a seamless trading experience.',
  },
  {
    icon: imgSecurity,
    title: 'Fortified Security Protocols',
    description: 'Your security is our topmost concern. We employ state-of-the-art security protocols, setting an industry standard to safeguard your assets and personal information.',
  },
  {
    icon: imgSupport,
    title: 'Responsive Customer Support',
    description: 'Experience unmatched support with our responsive customer service team. We\'re here to address your inquiries promptly, ensuring a smooth and hassle-free experience.',
  },
  {
    icon: imgInnovative,
    title: 'Innovative Trading Features',
    description: 'Stay ahead of the market curve with innovative trading features. Our platform introduces tools that empower you to make informed decisions and optimize your investment strategy.',
  },
  {
    icon: imgTransparent,
    title: 'Transparent Fee Structure',
    description: 'Say goodbye to hidden fees. Our transparent fee structure ensures you are fully informed about costs, allowing you to manage your investments with clarity and confidence.',
  },
]

export default function WhyChoose() {
  return (
    <section className="w-full px-40 py-20">
      <div className="flex items-start justify-between gap-12">
        {/* Left: Text content */}
        <div className="flex-1 max-w-2xl">
          <h2 className="text-white font-bold text-[40px] leading-[1.4] mb-20">
            Why Choose Cryptovision
          </h2>
          <div className="flex flex-col gap-9">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-5 items-start">
                <div className="w-8 h-8 shrink-0 mt-1">
                  <img src={reason.icon} alt={reason.title} className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[#ecf0fc] font-bold text-[23px] leading-[1.4]">{reason.title}</h3>
                  <p className="text-[#ecf0fc] font-normal text-[19px] leading-[1.4] max-w-[480px]">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: App mockup */}
        <div className="shrink-0 relative">
          <img
            src={imgAppFrame}
            alt="App dashboard"
            className="w-[375px] rounded-2xl border border-[#4f9af2]/30 shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
