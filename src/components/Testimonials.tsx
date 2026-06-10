const imgAlex = "https://www.figma.com/api/mcp/asset/35a50a50-2072-4c3a-8299-b74d8a53b9ed"
const imgEmma = "https://www.figma.com/api/mcp/asset/552599b3-79f6-4daa-bff5-bedefc2c9d40"
const imgChris = "https://www.figma.com/api/mcp/asset/c8131519-adb5-4d19-a405-d91c35b2c995"
const imgMike = "https://www.figma.com/api/mcp/asset/4b592abe-f15b-4e64-8dc9-928a7497c4b4"

const testimonials = [
  {
    name: 'Alex Stuard',
    avatar: imgAlex,
    text: "Crypto Vision has transformed my crypto experience! The platform's intuitive design and robust security features make it my top choice for trading.",
    bg: 'rgba(5, 15, 28, 0.6)',
    rotate: '-7.45deg',
    position: 'col-start-1 row-start-1',
  },
  {
    name: 'Emma Hatson',
    avatar: imgEmma,
    text: "Kudos to Crypto Vision for simplifying crypto trading! The platform's user-friendly interface and advanced tools make it a standout choice.",
    bg: 'rgba(102, 8, 255, 0.6)',
    rotate: '-8.44deg',
    position: 'col-start-1 row-start-2',
  },
  {
    name: 'Chris Daniel',
    avatar: imgChris,
    text: "Impressed with Crypto Vision's seamless trading process! The platform's efficiency and reliability stand out in the crypto market.",
    bg: 'rgba(48, 69, 108, 0.6)',
    rotate: '6.87deg',
    position: 'col-start-2 row-start-1',
  },
  {
    name: 'Mike William',
    avatar: imgMike,
    text: "Crypto Vision delivers a stellar trading experience! The platform's features, coupled with its reliability, have exceeded my expectations.",
    bg: 'rgba(96, 52, 166, 0.8)',
    rotate: '17.74deg',
    position: 'col-start-3 row-start-1',
  },
]

export default function Testimonials() {
  return (
    <section className="w-full px-40 py-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[1200px] h-[420px] bg-[#4169e1]/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <p className="text-white font-bold text-[19px] mb-3">Proven Track Record</p>
        <h2 className="text-white font-bold text-[40px] leading-[1.4]">Connecting Traders Worldwide</h2>
        <div className="mt-6 inline-block">
          <button className="border-2 border-[#4f9af2] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full hover:bg-[#4f9af2]/10 transition-colors">
            Read Testimonials
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="relative z-10 flex flex-wrap justify-center gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="border-2 border-[#4f9af2] rounded-3xl p-8 w-72 flex flex-col gap-4 shrink-0"
            style={{
              background: t.bg,
              transform: `rotate(${t.rotate})`,
            }}
          >
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
              <span className="text-white font-bold text-[23px]">{t.name}</span>
            </div>
            <p className="text-white font-normal text-[19px] leading-[1.4]">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
