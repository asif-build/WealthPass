import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { WordsPullUpMultiStyle } from "./WordsPullUpMultiStyle";

interface AnimatedLetterProps {
  char: string;
  progress: any;
  range: [number, number];
}

const AnimatedLetter = ({ char, progress, range }: AnimatedLetterProps) => {
  // Clamp range to [0, 1] to keep interpolation within boundaries
  const start = Math.max(0, Math.min(1, range[0]));
  const end = Math.max(0, Math.min(1, range[1]));
  const adjustedRange = (start >= end ? [start, start + 0.01] : [start, end]) as [number, number];

  const opacity = useTransform(progress, adjustedRange, [0.3, 1]);

  return (
    <motion.span style={{ opacity }} className="char-span text-[#111111] font-medium">
      {char}
    </motion.span>
  );
};

export const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hook scroll progress targeting this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const headingSegments = [
    { text: "We are WealthPass, ", className: "font-extrabold text-[#111111]" },
    { text: "a regulated fintech platform. ", className: "font-extrabold text-[#003087]" },
    { text: "We help nominees and legal heirs recover unclaimed financial assets.", className: "font-bold text-[#545D68]" },
  ];

  const bodyText =
    "Over the last seven years, unclaimed wealth in India has grown to over ₹1 Lakh Crore across banks, insurance companies, and corporate registries. We partner with statutory processes, legal experts, and families to bring closure and bank-grade security to your financial inheritance under RBI Master Directions 2025.";

  const characters = bodyText.split("");

  return (
    <section id="about" className="py-20 md:py-24 px-4 md:px-6 bg-[#F5F7FA] flex justify-center items-center border-b border-[#D9E2EC]">
      <div className="w-full max-w-6xl bg-white rounded-[24px] p-8 sm:p-12 md:p-16 text-center flex flex-col items-center justify-center border border-[#D9E2EC] shadow-soft relative overflow-hidden">
        {/* Subtle accent light inside card */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[200px] bg-[#009CDE]/10 rounded-full blur-[100px] pointer-events-none" />
        
        <span className="text-[#003087] text-xs uppercase tracking-widest mb-6 font-bold bg-[#EAF8FF] px-3.5 py-1.5 rounded-full border border-[#D9E2EC]">
          STATUTORY RECOVERY MISSION
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-4xl leading-[1.08] tracking-[-0.035em] mb-8 font-sans">
          <WordsPullUpMultiStyle segments={headingSegments} />
        </h2>

        <div ref={containerRef} className="max-w-3xl text-[#545D68] text-base sm:text-lg md:text-xl leading-relaxed md:leading-loose tracking-normal font-normal">
          {characters.map((char, index) => {
            const charProgress = index / characters.length;
            const range: [number, number] = [charProgress - 0.1, charProgress + 0.05];
            
            return (
              <AnimatedLetter
                key={index}
                char={char}
                progress={scrollYProgress}
                range={range}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
