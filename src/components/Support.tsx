const imgFaq = "https://www.figma.com/api/mcp/asset/41e14312-2c67-4a4e-ab5d-b5f56691e67f"
const imgEmail = "https://www.figma.com/api/mcp/asset/242a5b14-8294-4c94-b42a-aa27eceb4cf7"
const imgPhone = "https://www.figma.com/api/mcp/asset/3d0c37f1-d67f-416b-8778-258755f5cfcb"

export default function Support() {
  return (
    <section className="w-full mx-7 my-4 border-4 border-[#4f9af2] rounded-2xl py-20 px-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -left-24 top-0 w-[558px] h-[497px] pointer-events-none opacity-40">
        <div className="w-full h-full rounded-full bg-[#4169e1] blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-16">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-white font-bold text-[48px] leading-[1.4]">
            Need Assistance? Contact Our Support Team
          </h2>
          <p className="text-white font-bold text-[19px] leading-[1.4] max-w-3xl mx-auto mt-3">
            Uninterrupted Support, 24/7: Your questions answered, concerns addressed—because your peace of mind is our priority.
          </p>
        </div>

        {/* Contact buttons */}
        <div className="flex gap-6 flex-wrap justify-center">
          <button className="border-2 border-[#4f9af2] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full flex items-center gap-3 hover:bg-[#4f9af2]/10 transition-colors">
            <img src={imgFaq} alt="" className="w-6 h-6 object-contain" />
            FAQs for Quick Help
          </button>
          <button className="border-2 border-[#4f9af2] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full flex items-center gap-3 hover:bg-[#4f9af2]/10 transition-colors">
            <img src={imgEmail} alt="" className="w-6 h-6 object-contain" />
            info@cryptovision.com
          </button>
          <button className="border-2 border-[#4f9af2] text-[#ecf0fc] font-bold text-[19px] px-10 py-4 rounded-full flex items-center gap-3 hover:bg-[#4f9af2]/10 transition-colors">
            <img src={imgPhone} alt="" className="w-6 h-6 object-contain" />
            +4523762680
          </button>
        </div>
      </div>
    </section>
  )
}
