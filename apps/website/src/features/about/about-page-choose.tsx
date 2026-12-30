import Image from "next/image";
import { styles } from "@/styles/style";
import { chooseQubitarsSection, chooseQubitarsStats } from "@/data";

const ChooseQubitars = () => {
  const [c1, c2, c3, c4] = chooseQubitarsStats;
  return (
    <section className="relative mb-14 overflow-hidden md:mb-16 lg:mb-20 xl:mb-24">
      <div className="absolute inset-0">
        <Image
          src={chooseQubitarsSection.bgImage}
          alt=""
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-[#0E1320]/90" />
      </div>

      <div className={`relative z-10 ${styles.sectionPadding} pt-14 pb-14`}>
        <div className="text-center mb-8 md:mb-10 lg:mb-12 xl:mb-8">
          <h2 className={`${styles.h2} font-semibold font-outfit leading-tight text-white mb-4 `}>
            {chooseQubitarsSection.title}
          </h2>
          <p className={`${styles.p2} text-white/90 font-inter max-w-3xl mx-auto`}>
            {chooseQubitarsSection.description}
          </p>
        </div>
        <div className="max-w-lg lg:max-w-xl mx-auto">
        <div className="flex gap-4 mb-4 items-stretch">
          <div className="bg-[#182132] flex min-h-[8.25rem] w-[340px] shrink-0 items-center gap-3 p-6 lg:min-h-[8.75rem] lg:w-[380px] border border-[#676767] rounded-lg">
            <div className="shrink-0 text-white border-r border-[#224872] pr-3">
              <Image src={c1.src} alt={`${c1.title} achievement icon - ${c1.description}`} width={48} height={48} className="mb-1 w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
              <h5 className={`${styles.p1} font-bold text-white`}>{c1.value}</h5>
              <p className={`${styles.p4} whitespace-nowrap font-inter text-white`}>{c1.title}</p>
            </div>
            <p className={`${styles.p4} min-w-0 flex-1 leading-snug font-inter text-white`}>{c1.description}</p>
          </div>
          <div className="bg-[#182132] flex min-h-[8.25rem] min-w-0 flex-1 flex-col justify-center text-center p-5 border border-[#676767] rounded-lg lg:min-h-[8.75rem]">
            <Image src={c2.src} alt={`${c2.title} achievement icon - ${c2.description}`} width={38} height={38} className="mx-auto mb-1.5 w-8 h-8 md:w-9 md:h-9" />
            <h5 className={`${styles.p1} font-bold text-white`}>{c2.value}</h5>
            <p className={`${styles.p4} whitespace-nowrap font-inter text-white`}>{c2.title}</p>
          </div>
        </div>
        <div className="flex gap-4 items-stretch">
          <div className="bg-[#182132] flex min-h-[8.25rem] w-[340px] shrink-0 items-center gap-3 p-5 lg:min-h-[8.75rem] lg:w-[380px] border border-[#676767] rounded-lg">
            <div className="shrink-0 text-white border-r border-[#224872] pr-3">
              <Image src={c3.src} alt={`${c3.title} achievement icon - ${c3.description}`} width={40} height={40} className="mb-1 w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10" />
              <h5 className={`${styles.p1} font-bold text-white`}>{c3.value}</h5>
              <p className={`${styles.p4} whitespace-nowrap font-inter text-white`}>{c3.title}</p>
            </div>
            <p className={`${styles.p4} min-w-0 flex-1 leading-snug font-inter text-white`}>{c3.description}</p>
          </div>
          <div className="bg-[#182132] flex min-h-[8.25rem] min-w-0 flex-1 flex-col justify-center text-center p-5 border border-[#676767] rounded-lg lg:min-h-[8.75rem]">
            <Image src={c4.src} alt={`${c4.title} achievement icon - ${c4.description}`} width={38} height={38} className="mx-auto mb-1.5 w-8 h-8 md:w-9 md:h-9" />
            <h5 className={`${styles.p1} font-bold text-white`}>{c4.value}</h5>
            <p className={`${styles.p4} whitespace-nowrap font-inter text-white`}>{c4.title}</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseQubitars;