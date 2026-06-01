import React, { useState } from 'react';
import { 
  Heart, Star, MapPin, Clock, Utensils, Waves, Ship, Bed, 
  ArrowRight, Car, Coffee, Camera, Store, TreePine, 
  ShoppingBag, Landmark, LogOut, Sun, Moon, Smile, Sparkles, Navigation,
  Users, ChevronDown, ChevronUp, HelpCircle, Snowflake
} from 'lucide-react';

export default function App() {
  const [showCalculation, setShowCalculation] = useState(true);

  const tripData = [
    {
      day: "Day 1",
      date: "สระบุรี - พระราม 2 - จันทบุรี",
      theme: "bg-[#FFEBF0]",
      accent: "text-pink-500",
      borderColor: "border-pink-200",
      dotColor: "bg-pink-400",
      headerColor: "bg-pink-500",
      activities: [
        { time: "05:00", title: "ล้อหมุนจากสระบุรี", desc: "ออกเดินทางแต่เช้าตรู่เพื่อเลี่ยงรถติด มุ่งหน้าสู่พระราม 2", icon: <Car className="w-5 h-5" /> },
        { 
          time: "07:15", 
          title: "ถึงจุดรับ: บ้านยายสิท", 
          desc: "แวะรับยายสิทมาร่วมเดินทางกันอย่างอบอุ่น", 
          icon: <MapPin className="w-5 h-5 text-red-500" />, 
          highlight: true,
          links: [{ label: "🗺️ แผนที่บ้านยายสิท", url: "https://maps.app.goo.gl/P224HiMeQSxjY6Z18?g_st=ic" }]
        },
        { time: "07:30", title: "ออกเดินทางสู่จันทบุรี", desc: "ออกเดินทางมุ่งหน้าสู่จันทบุรี ใช้เส้นทางวงแหวนใต้และมอเตอร์เวย์", icon: <Navigation className="w-5 h-5" /> },
        { time: "09:30", title: "แวะปั๊มจุดพักรถ", desc: "แวะยืดเส้นยืดสาย เข้าห้องน้ำ ทานขนม และเติมพลังกันก่อน", icon: <Coffee className="w-5 h-5" /> },
        { 
          time: "11:30", 
          title: "ถึงปลายตะวันโฮมสเตย์", 
          desc: "Check-in ทันเวลาพอดี + ทานมื้อเที่ยงสุดอร่อยร่วมกัน", 
          icon: <MapPin className="w-5 h-5 text-red-500" />, 
          highlight: true, 
          links: [{ label: "🗺️ แผนที่โฮมสเตย์", url: "https://maps.app.goo.gl/JKi83UywE8pJJQ1v8?g_st=ic" }]
        },
        { time: "14:00", title: "ล่องแพเปียก", desc: "กิจกรรมล่องแพชมเหยี่ยวแดง (14:00 - 16:00)", icon: <Ship className="w-5 h-5" /> },
        { time: "16:00", title: "สนุกกับสวนน้ำ", desc: "เล่นเครื่องเล่นและสไลเดอร์ให้ฉ่ำปอด สนุกสนานกันทั้งครอบครัว", icon: <Waves className="w-5 h-5" /> },
        { time: "18:00", title: "บุฟเฟต์ซีฟู้ด & เบียร์", desc: "จัดเต็มปูกับกุ้งเน้นๆ (ครัวปิด 21:00 น.) ทานกันได้เต็มที่เลย", icon: <Utensils className="w-5 h-5" />, highlight: true },
        { time: "21:00", title: "พักผ่อนนอนหลับ", desc: "ชาร์จพลังเตรียมลุยต่อวันพรุ่งนี้ นอนหลับฝันดีนะทุกคน", icon: <Moon className="w-5 h-5" /> },
      ]
    },
    {
      day: "Day 2",
      date: "เที่ยวชิลเมืองแกลง - พักผ่อนริมเลระยอง",
      theme: "bg-[#E6F7F6]",
      accent: "text-teal-600",
      borderColor: "border-teal-200",
      dotColor: "bg-teal-500",
      headerColor: "bg-teal-600",
      activities: [
        { time: "08:30", title: "มื้อเช้าโฮมสเตย์", desc: "ทานอาหารเช้าและเตรียมแพ็คของเช็คเอาท์", icon: <Coffee className="w-5 h-5" /> },
        { time: "09:30", title: "Check-out ออกเดินทาง", desc: "ออกจากจันทบุรีมุ่งหน้าสู่ระยอง วิ่งเส้นเลียบหาดชิลๆ", icon: <LogOut className="w-5 h-5" />, highlight: true },
        { 
          time: "10:30", 
          title: "เนินนางพญา", 
          desc: "แวะถ่ายรูปวิวถนนเลียบหาดที่สวยที่สุด (แวะแป๊บเดียวจ้า)", 
          icon: <Camera className="w-5 h-5" />,
          links: [{ label: "🗺️ แผนที่เนินนางพญา", url: "https://maps.app.goo.gl/3fxuD7jSp57MpzGj7?g_st=ic" }]
        },
        { 
          time: "11:15", 
          title: "วัดราชบัลลังก์ฯ & ทุ่งโปรงทอง", 
          desc: "แวะไหว้พระขอพรวัดพระเจ้าตาก และเดินชมธรรมชาติป่าสีทอง", 
          icon: <TreePine className="w-5 h-5" />,
          links: [
            { label: "🗺️ แผนที่วัดราชบัลลังก์ฯ", url: "https://maps.app.goo.gl/u84FKQV7EyNxSqgZA?g_st=ic" },
            { label: "🗺️ แผนที่ทุ่งโปรงทอง", url: "https://maps.app.goo.gl/b85jwieWLo3CrSob9?g_st=ic" }
          ],
          alternatives: [
            {
              title: "🙏 วัดสารนาถธรรมาราม",
              desc: "วัดสวยอลังการคู่ อ.แกลง โบสถ์ใหญ่ตระการตา พายายสิทแวะไหว้พระง่ายกว่าเดินทุ่ง",
              url: "https://www.google.com/maps/search/?api=1&query=วัดสารนาถธรรมาราม+ระยอง"
            }
          ]
        },
        { 
          time: "12:30", 
          title: "ครัวประมง 🐟", 
          desc: "มื้อเที่ยงซีฟู้ดรสจัดจ้านสไตล์คนระยองแท้ๆ วัตถุดิบสดใหม่ส่งตรงจากเรือประมง อร่อยแซ่บถึงเครื่อง", 
          icon: <Utensils className="w-5 h-5" />, 
          highlight: true, 
          links: [{ label: "🗺️ แผนที่ครัวประมง", url: "https://maps.app.goo.gl/p6FT9zKuH64rP27x9?g_st=ic" }],
          alternatives: [
            {
              title: "🦀 ลุงเทพ ทะเลติดล้อ",
              desc: "ทางเลือกสำรอง 1: ร้านอาหารทะเลรสชาติดีริมหาดแหลมแม่พิมพ์ บรรยากาศชิลๆ รับลมทะเลสบายๆ",
              url: "https://maps.app.goo.gl/VcsT9Dcimuzv7yg46?g_st=ic"
            },
            {
              title: "🦞 ครัวน้องนุช",
              desc: "ทางเลือกสำรอง 2: อีกหนึ่งร้านดังระดับตำนานริมหาดแหลมแม่พิมพ์ นั่งสบาย วิวสวย ลมเย็น รสชาติกลมกล่อมทานง่าย",
              url: "https://maps.app.goo.gl/FaBzuwXLTXbmi6hC7?g_st=ic"
            }
          ]
        },
        { 
          time: "14:15", 
          title: "เขาแหลมหญ้า", 
          desc: "แชะภาพสะพานไม้ริมหาด และทุ่งหญ้าสีสวยแปลกตา", 
          icon: <Camera className="w-5 h-5" />,
          links: [{ label: "🗺️ แผนที่เขาแหลมหญ้า", url: "https://maps.app.goo.gl/AtiP3HihgaBm8JmeA?g_st=ic" }]
        },
        { 
          time: "15:30", 
          title: "เช็คอิน อมรพันวิลล่า", 
          desc: "ถึงโรงแรม พักผ่อนเดินเล่นหน้าหาดส่วนตัว สูดอากาศรับลมทะเลฟินๆ", 
          icon: <Bed className="w-5 h-5" />, 
          highlight: true, 
          links: [{ label: "🗺️ แผนที่อมรพันวิลล่า", url: "https://maps.app.goo.gl/12BikEniGjVRZPGU8?g_st=ic" }]
        },
        { time: "18:30", title: "Dinner @Hotel", desc: "ทานมื้อเย็นริมหาดฟังเสียงคลื่นกระทบฝั่งแสนผ่อนคลาย", icon: <Utensils className="w-5 h-5" /> },
      ]
    },
    {
      day: "Day 3",
      date: "ผลไม้ - ส่งยายสิท - กลับบ้าน",
      theme: "bg-[#F3EBF9]",
      accent: "text-purple-600",
      borderColor: "border-purple-200",
      dotColor: "bg-purple-400",
      headerColor: "bg-purple-600",
      activities: [
        { time: "08:00", title: "มื้อเช้าที่โรงแรม", desc: "รับประทานอาหารเช้าสบายๆ ก่อนเตรียมตัวกลับ", icon: <Coffee className="w-5 h-5" /> },
        { time: "09:15", title: "Check-out", desc: "ออกจากโรงแรม มุ่งหน้าไปหาซื้อของฝากระยอง", icon: <LogOut className="w-5 h-5" /> },
        { 
          time: "09:30", 
          title: "ตลาด 100 เสา (บ้านเพ)", 
          desc: "แวะซื้อของทะเลแห้ง กะปิ น้ำปลาดี ของขึ้นชื่อระยอง", 
          icon: <ShoppingBag className="w-5 h-5" />, 
          highlight: true,
          links: [{ label: "🗺️ แผนที่ตลาด 100 เสา", url: "https://maps.app.goo.gl/9zGkYyv9M7JpG9tB7?g_st=ic" }]
        },
        { 
          time: "11:00", 
          title: "สวนสุภัทราแลนด์ 🍍", 
          desc: "ทานมื้อเที่ยงพร้อมบุฟเฟต์ผลไม้สดๆ จากต้นแบบจุใจ (อยู่ชิลยาวๆ ได้ถึง 15:00 น.)", 
          icon: <Utensils className="w-5 h-5" />, 
          highlight: true, 
          links: [{ label: "🗺️ แผนที่สวนสุภัทรา", url: "https://maps.app.goo.gl/qas7Dhc5m57C5tmZ7?g_st=ic" }],
          alternatives: [
            {
              title: "🏞️ อ่างเก็บน้ำดอกกราย",
              desc: "ทางเลือกเสริม 1: ขากลับขับผ่านทางหลวง 3191 แวะถ่ายรูปรับลมที่อ่างเก็บน้ำกว้างๆ ชิลๆ (ใช้เวลาเดินทางเพิ่ม 30 นาทีต่อเที่ยว แนะนำให้ออกเดินทางจากสวนผลไม้ตอน 13:30 น.)",
              url: "https://maps.app.goo.gl/quJQTeLxzuezsRPp8?g_st=ic"
            },
            {
              title: "🌷 Miracle of Natural (สวนดอกไม้เมืองหนาว PTT)",
              desc: "ทางเลือกเสริม 2: ชมดอกทิวลิปในโดมแอร์เย็นฉ่ำ 15°C *ต้องออกจากสวนสุภัทราแลนด์ไม่เกิน 13:00 น.* เพื่อให้ส่งยายสิทได้ทันเวลา 17:00 น. (ใช้เวลาเดินทางเพิ่ม 30 นาทีต่อเที่ยว)",
              url: "https://maps.app.goo.gl/AWXM8bCHyyYc9sWk7?g_st=ic"
            }
          ]
        },
        { 
          time: "15:00", 
          title: "เดินทางกลับ (แวะชลบุรีทางผ่าน)", 
          desc: "ออกเดินทางขากลับ แวะซื้อข้าวหลามที่จุดพักรถมอเตอร์เวย์ชลบุรี หรือขับรถผ่านสะพานชลมารควิถีรับลมทะเล", 
          icon: <Navigation className="w-5 h-5" />,
          links: [
            { label: "🗺️ จุดพักรถมอเตอร์เวย์", url: "https://maps.app.goo.gl/yMhZ4A3b68wZ2A7u9" },
            { label: "🗺️ สะพานชลมารควิถี", url: "https://maps.app.goo.gl/b8H6S7m5Z2a7B8wM7" }
          ]
        },
        { 
          time: "17:00", 
          title: "ส่งยายสิท: บ้านยายสิท", 
          desc: "ส่งยายสิทกลับถึงบ้านโดยสวัสดิภาพ บ๊ายบายกอดยายสิทกันตรงนี้", 
          icon: <LogOut className="w-5 h-5" />, 
          highlight: true, 
          links: [{ label: "🗺️ แผนที่ส่งยายสิท", url: "https://maps.app.goo.gl/P224HiMeQSxjY6Z18?g_st=ic" }] 
        },
        { time: "19:30", title: "กลับถึงสระบุรี", desc: "เดินทางกลับถึงบ้านสระบุรีโดยสวัสดิภาพพร้อมหัวใจพองโต", icon: <Heart className="w-5 h-5" />, highlight: true },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-10 font-sans text-neutral-800 antialiased selection:bg-pink-200">
      
      {/* ส่วนหัวแบนเนอร์น่ารักสไตล์โมบาย */}
      <div className="relative bg-[#FFE3E3] pt-8 pb-10 px-5 text-center overflow-hidden rounded-b-[2.5rem] shadow-md border-b-2 border-dashed border-pink-100">
        <div className="absolute top-4 left-4 text-pink-400 opacity-60"><Star fill="currentColor" size={18} /></div>
        <div className="absolute bottom-6 right-6 text-pink-400 opacity-60"><Heart fill="currentColor" size={20} /></div>
        <div className="absolute top-6 right-12 text-yellow-500 opacity-40"><Sun size={36} /></div>

        <div className="relative z-10 max-w-md mx-auto">
          <span className="bg-white/90 text-pink-600 text-[10px] font-black px-3.5 py-1 rounded-full shadow-sm tracking-widest inline-block mb-2 uppercase">
            🌸 Happy Family Road Trip 🌸
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-pink-600 tracking-tight leading-tight">
            ครอบครัวทัวร์ทะเล & สวนผลไม้ 🏖️🍍
          </h1>
          <p className="text-pink-500 text-xs font-bold mt-1 tracking-wide">
            สระบุรี • พระราม 2 • จันทบุรี • ระยอง • ชลบุรี
          </p>

          {/* แถบสรุปสมาชิกขนาดเล็กสำหรับดูบนมือถือ */}
          <div className="flex justify-center gap-6 mt-4 bg-white/60 py-2 px-4 rounded-2xl border border-pink-100 w-fit mx-auto text-xs font-bold text-neutral-700">
            <span className="flex items-center gap-1"><Users size={14} className="text-pink-500" /> สมาชิก 6 คน</span>
            <div className="w-px bg-pink-200 self-stretch"></div>
            <span className="flex items-center gap-1"><Car size={14} className="text-pink-500" /> รถยนต์ส่วนตัว</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-5">
        
        {/* กล่องสรุปคำนวณเวลาการเดินทางแบบเปิด/ปิดได้ (Collapsible) */}
        <div className="bg-white rounded-2xl p-4 shadow-md border border-pink-50 mb-6">
          <button 
            onClick={() => setShowCalculation(!showCalculation)}
            className="w-full flex items-center justify-between font-black text-pink-600 text-xs sm:text-sm"
          >
            <span className="flex items-center gap-2 text-left">
              <Sparkles size={16} className="animate-spin-slow text-pink-400" /> 
              สรุปพิกัดเวลารับ-ส่งยายสิท
            </span>
            {showCalculation ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          {showCalculation && (
            <div className="mt-3 space-y-3 text-xs text-neutral-600 border-t border-dashed border-neutral-100 pt-3 leading-relaxed">
              <div className="p-3 bg-pink-50/50 rounded-xl border border-pink-100">
                <span className="font-black text-pink-600 block mb-0.5">🚗 ขาไป (วันแรก) ออก 05:00 น.</span>
                ไปรับยายสิทที่บ้านพระราม 2 (ถึง 07:15 น.) ล้อหมุน 07:30 น. ยิงยาวไปจันทบุรี ถึงโฮมสเตย์ 11:30 น. ทันมื้อเที่ยงพอดีเป๊ะครับ!
              </div>
              <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                <span className="font-black text-purple-600 block mb-0.5">🗺️ ขากลับ (วันสุดท้าย) กลับทางชลบุรี</span>
                ออกจากสวนผลไม้ มุ่งหน้ามาส่งยายสิทที่บ้านพระราม 2 เวลา 17:00 น. จากนั้นเดินทางกลับสระบุรี ถึงอย่างปลอดภัยช่วง 19:30 น. ครับ
              </div>
            </div>
          )}
        </div>

        {/* รายการกิจกรรมแนวตั้ง แยกสัดส่วนแต่ละวันชัดเจน */}
        <div className="space-y-8">
          {tripData.map((day, dayIdx) => (
            <div key={dayIdx} className="space-y-4">
              
              {/* สติ๊กเกอร์หัวข้อวัน (Day 1, 2, 3) */}
              <div className="flex justify-start">
                <div className={`${day.theme} ${day.borderColor} border px-4 py-1.5 rounded-2xl shadow-sm rotate-[-0.5deg]`}>
                  <h2 className={`text-base font-black ${day.accent} flex items-center gap-1.5`}>
                    <span className={`${day.headerColor} text-white text-[10px] px-2 py-0.5 rounded-md`}>{day.day}</span>
                    <span>{day.date}</span>
                  </h2>
                </div>
              </div>

              {/* กล่อง Timeline ของวันนั้นๆ */}
              <div className="bg-white rounded-[2.5rem] shadow-md border border-neutral-100 p-5">
                <div className="relative border-l-2 border-dashed border-neutral-100 ml-2 pl-6 space-y-6">
                  
                  {day.activities.map((item, actIdx) => (
                    <div key={actIdx} className="relative">
                      {/* จุดไข่ปลาด้านข้าง */}
                      <div className={`absolute -left-[32px] top-1 w-4 h-4 rounded-full ${day.dotColor} border-2 border-white shadow-sm flex items-center justify-center`}>
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                      </div>

                      {/* รายละเอียดกิจกรรม */}
                      <div className={`rounded-xl p-2.5 ${item.highlight ? 'bg-neutral-50/70 border border-dashed ' + day.borderColor : ''}`}>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${day.dotColor} text-white font-mono`}>
                            {item.time} น.
                          </span>
                          <span className={`${day.accent} scale-90`}>{item.icon}</span>
                        </div>
                        <h3 className="text-sm font-black text-neutral-800 leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed font-medium">
                          {item.desc}
                        </p>
                        
                        {/* ลิงก์แผนที่แบบปุ่มกดง่ายบนมือถือ */}
                        {item.links && item.links.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {item.links.map((link, lIdx) => (
                              <a 
                                key={lIdx}
                                href={link.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1.5 rounded-xl bg-white border border-dashed ${day.borderColor} ${day.accent} hover:bg-neutral-50 shadow-sm active:scale-95 transition-transform`}
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        )}

                        {/* กล่องทางเลือกเสริม/สำรอง (สำหรับผู้สูงอายุหรือแผนสลับ) */}
                        {item.alternatives && (
                          <div className={`mt-3 p-3 bg-white border border-dashed ${day.borderColor} rounded-xl shadow-inner`}>
                            <div className={`flex items-center gap-1 text-[9px] font-black ${day.accent} mb-1.5 uppercase tracking-wide`}>
                              <HelpCircle size={12} /> ทางเลือกเสริม/สำรอง
                            </div>
                            <div className="space-y-2">
                              {item.alternatives.map((alt, aIdx) => (
                                <div key={aIdx} className="border-t border-neutral-100 first:border-0 pt-2 first:pt-0">
                                  <div className="flex justify-between items-center gap-2">
                                    <span className="text-xs font-bold text-neutral-800 leading-tight">{alt.title}</span>
                                    <a 
                                      href={alt.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`text-[10px] font-bold px-2 py-1 rounded-lg bg-neutral-50 ${day.accent} border border-neutral-200/60 shrink-0 active:scale-95`}
                                    >
                                      🗺️ แผนที่
                                    </a>
                                  </div>
                                  <p className="text-[10px] text-neutral-500 leading-normal mt-0.5">{alt.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    </div>
                  ))}

                </div>
              </div>

            </div>
          ))}
        </div>

        {/* การ์ดสติ๊กเกอร์ขอบคุณท้ายเว็บเก๋ๆ */}
        <div className="text-center mt-8">
          <div className="inline-block bg-white p-5 rounded-2xl shadow-md border-2 border-dashed border-pink-200 rotate-1 max-w-xs mx-auto">
            <p className="text-pink-500 font-black text-base mb-0.5 flex items-center justify-center gap-1">
              Have a Safe Trip! <Smile size={18} />
            </p>
            <p className="text-neutral-400 text-[11px] font-bold leading-normal">ขอให้ทริปครอบครัวทัวร์ทะเลครั้งนี้ราบรื่น ปลอดภัย และแฮปปี้กันทุกคนนะคะ!</p>
            <div className="flex justify-center gap-1.5 mt-2 text-pink-400">
              <Star fill="currentColor" size={14} className="text-yellow-400" />
              <Heart fill="currentColor" size={14} />
              <Star fill="currentColor" size={14} className="text-yellow-400" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}