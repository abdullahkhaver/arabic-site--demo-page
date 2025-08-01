import Hero from '@/components/Home/Hero';
import Image from 'next/image';
import { TreePine,Download } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          {/* Left Image with decorations */}
          <div className="relative w-full max-w-[450px] mx-auto">
            {/* Image inside border box */}
            <div className="border-[12px] sm:border-[16px] border-[#3A6351] rounded-xl w-full h-[400px] sm:h-[500px] overflow-hidden relative">
              <Image
                src="/banner.jpg"
                alt="Decorative tree"
                width={450}
                height={500}
                className="object-cover w-full h-full"
                priority
              />

              {/* Bottom card - fully inside */}
              <div
                dir="rtl"
                className="font-changa absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-[#A0937E] rounded-full shadow-lg px-4 py-2 sm:py-3 w-[85%] sm:w-3/4 flex items-center gap-2 sm:gap-3 border-2 border-[#3A6351]/30 z-10"
              >
                <div className="bg-[#3A6351] p-1.5 sm:p-2 rounded-full text-white flex-shrink-0">
                  <TreePine className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                  نص توضيحي هنا يصف المحتوى
                </span>
              </div>
            </div>

            {/* Top-left icon - half-in/half-out */}
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="bg-[#3A6351] p-2 rounded-full text-white border-4 border-white shadow-md">
                <TreePine className="w-6 h-6" />
              </div>
            </div>

            {/* ✅ Top-right card – Responsive Fix */}
            <div
              dir="rtl"
              className="absolute top-16 sm:top-20 right-2 sm:right-0 translate-x-0 sm:translate-x-1/2 -translate-y-1/2 bg-[#A0937E] rounded-full shadow-lg px-3 sm:px-4 py-1.5 sm:py-2 w-[70%] sm:w-[45%] max-w-[260px] flex items-center gap-2 border-2 border-[#3A6351]/30 z-20"
            >
              <div className="bg-[#3A6351] p-1 rounded-full text-white flex-shrink-0">
                <TreePine className="w-3 h-3" />
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-white tracking-wide leading-tight">
                وصف مختصر للعنصر الجانبي
              </span>
            </div>
          </div>

          {/* Right Text */}
          <div dir="rtl" className="text-[#2C3E3A]">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 font-changa text-black tracking-tight">
              من نحن
            </h2>
            <div className="space-y-4">
              <p className="font-changa text-base sm:text-lg leading-relaxed text-gray-800">
                <span className="font-bold text-black">نحن شركة رائدة</span> في
                تقديم الحلول التقنية الحديثة، نركز على توفير تجربة رقمية مميزة
                لعملائنا من خلال الابتكار والجودة.
              </p>
              <p className="font-changa text-base sm:text-lg leading-relaxed text-gray-800">
                نتميز بفريق من الخبراء المختصين في مختلف المجالات التقنية، مما
                يمكننا من تقديم حلول شاملة تلبي جميع احتياجات عملائنا.
              </p>
              <p className="font-changa text-base sm:text-lg leading-relaxed text-gray-800">
                نؤمن بأن الجودة والابتكار هما أساس النجاح، لذلك نحرص على تقديم
                أحدث الحلول التقنية بأعلى معايير الجودة.
              </p>
              <p className="font-changa text-base sm:text-lg leading-relaxed text-gray-800">
                نسعى دائماً لبناء شراكات طويلة الأمد مع عملائنا من خلال تقديم
                خدمات مميزة تدعم نمو أعمالهم.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDD8D1] py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Left Text */}
          <div dir="rtl" className="text-[#2C3E3A]">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-changa text-[#3A6351] tracking-tight leading-snug">
              شجرة
            </h2>
            <div className="space-y-5" dir="rtl">
              <p className="font-changa text-[18px] leading-[1.9] text-gray-700">
                لوريم إيبسوم هو ببساطة نص شكلي (أي شكلي) في صناعة الطباعة
                والتنضيد. ظل لوريم إيبسوم النص الشكلي القياسي في هذه الصناعة منذ
                القرن السادس عشر، عندما قام طابع مجهول بنسخ نسخة طبق الأصل من
                الحروف وخلطها لإنتاج كتاب نماذج الحروف. وقد صمد هذا النص ليس فقط
                لخمسة قرون، بل أيضًا بعد قفزة التنضيد الإلكتروني، وظل على حاله
                دون تغيير يُذكر. انتشر في ستينيات القرن الماضي مع إصدار أوراق
                Letraset التي تحتوي على مقاطع من لوريم إيبسوم، ومؤخرًا مع برامج
                النشر المكتبي مثل Aldus PageMaker التي تتضمن إصدارات من لوريم
                إيبسوم.
              </p>
            </div>
          </div>

          {/* Right Image with rounded cut corners and floating cards */}
          <div className="relative w-full h-[500px]">
            {/* Rounded Image */}
            <div
              className="absolute inset-0 z-10 overflow-hidden"
              style={{
                borderTopRightRadius: '60px',
                borderBottomLeftRadius: '60px',
              }}
            >
              <Image
                src="/tree.png"
                alt="Our Services"
                fill
                className="object-contain"
              />
            </div>

            {/* Top-right floating card */}
            <div
              className="hidden sm:flex absolute z-20 bg-white rounded-full shadow-md items-center gap-2 px-4 py-2"
              style={{ top: '1px', right: '115px' }}
              dir="rtl"
            >
              <div className="bg-[#3A6351] p-2 rounded-full">
                <Download className="w-4 h-4 text-white" />
              </div>
              <span className="font-changa text-sm font-medium text-black">
                جودة عالية
              </span>
            </div>

            {/* Bottom-left floating card */}
            <div
              dir="rtl"
              className="hidden sm:flex absolute z-20 bg-[#fff] rounded-full shadow-md  items-center gap-2 px-4 py-2"
              style={{ bottom: '10px', left: '105px' }}
            >
              <span className="font-changa text-sm font-medium text-black">
                حلول مبتكرةلول مبتكرة
              </span>
              <div className="bg-[#3A6351] text-white p-2 rounded-full">
                <TreePine className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
