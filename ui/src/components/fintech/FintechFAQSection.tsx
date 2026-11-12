import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "../motion/ScrollReveal";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-is-wealthpass",
    question: "What is WealthPass?",
    answer:
      "WealthPass helps people explore potential forgotten or unclaimed financial assets and understand where to begin their search. It is designed to make the process of identifying relevant resources, organizing records, and understanding possible next steps clearer and more structured.",
  },
  {
    id: "kinds-of-assets",
    question: "What kinds of assets can I look for?",
    answer:
      "Depending on your circumstances, you can organize searches for inactive bank accounts, unclaimed fixed deposits, shares and dividends, mutual funds, matured life insurance policies, provident fund balances, and other financial deposits. The resources and procedures available will depend on the asset type and the specific institution involved.",
  },
  {
    id: "deceased-family-member",
    question: "Can I search for assets belonging to a deceased family member?",
    answer:
      "You may investigate a deceased family member's potential assets if you have the appropriate lawful authority, such as being a legal heir, nominee, or estate administrator. Access to records and the ability to submit a claim depend strictly on each institution's official requirements and applicable succession laws.",
  },
  {
    id: "recover-money",
    question: "Does WealthPass recover the money for me?",
    answer:
      "No. WealthPass does not hold your funds, execute bank transfers, or file claims on your behalf. We provide the structured roadmap, official depository resources, and document checklists you need. The actual verification, claim submission, and disbursement are handled directly between you and the holding institution or statutory authority.",
  },
  {
    id: "protect-personal-information",
    question: "How does WealthPass protect my personal information?",
    answer:
      "We implement strict data minimization principles aligned with the Digital Personal Data Protection Act (DPDP). All data in transit is encrypted using modern TLS standards, and sensitive session tokens are securely hashed. We never sell, rent, or trade your personal information to third-party data brokers or advertisers, and full biometrics or full government ID numbers are never stored in our systems.",
  },
];

export const FintechFAQSection: React.FC = () => {
  // Track open item index; default is all collapsed (null)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#F5F0E8] text-[#25231F] py-20 sm:py-24 lg:py-32 border-t border-[#E5DED4]/80 relative"
      aria-labelledby="faq-main-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ==================================================
              LEFT COLUMN: Editorial Heading & Accordion List (~58%)
             ================================================== */}
          <div className="lg:col-span-7 flex flex-col">
            <ScrollReveal delay={0} distance={14} duration={480}>
              <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#6D685F] mb-4 block font-sans select-none">
                QUESTIONS &amp; CLARITY
              </span>
            </ScrollReveal>

            <ScrollReveal delay={80} distance={18} duration={520}>
              <h2
                id="faq-main-heading"
                className="font-headline text-[38px] sm:text-[46px] md:text-[50px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#25231F] mb-5 font-normal"
              >
                Frequently asked questions
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={160} distance={16} duration={500}>
              <p className="text-[#6D685F] text-base sm:text-[17px] leading-[1.65] mb-8 lg:mb-12 font-sans font-normal max-w-xl">
                Clear, transparent answers about how WealthPass helps families explore potential forgotten assets, what documents may be needed, and where our guidance begins and ends.
              </p>
            </ScrollReveal>

            {/* Accordion Container */}
            <div className="border-t border-[#E5DED4] divide-y divide-[#E5DED4]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                const questionId = `faq-q-${item.id}`;
                const answerId = `faq-a-${item.id}`;

                return (
                  <div key={item.id} className="transition-colors">
                    <button
                      id={questionId}
                      type="button"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0070E0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E8] transition-colors cursor-pointer select-none"
                    >
                      <span className="font-headline text-[19px] sm:text-[21px] md:text-[22px] leading-[1.3] text-[#25231F] group-hover:text-[#0070E0] transition-colors font-normal">
                        {item.question}
                      </span>

                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[#25231F] group-hover:text-[#0070E0] transition-colors"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-5 h-5 stroke-[1.75]" />
                        ) : (
                          <Plus className="w-5 h-5 stroke-[1.75]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={answerId}
                          role="region"
                          aria-labelledby={questionId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="text-[#6D685F] text-[15px] sm:text-[16px] leading-[1.72] pb-6 font-sans font-normal pr-4 sm:pr-8">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ==================================================
              RIGHT COLUMN: Large Rectangular Editorial Image (~42%)
             ================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="lg:sticky lg:top-28 self-start pt-2 w-full">
              <ScrollReveal delay={240} distance={22} duration={580}>
                <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/5] rounded-[28px] sm:rounded-[32px] overflow-hidden border border-[#E5DED4] shadow-[0_16px_40px_rgba(37,35,31,0.06)] bg-[#E5DED4]/30">
                  <img
                    src="/static/assets/faq-family-review.jpg"
                    alt="Elderly father and adult son reviewing family financial papers and records together with a laptop in a sunlit room"
                    className="w-full h-full object-cover select-none"
                    loading="lazy"
                  />
                </div>

                {/* Subtle caption */}
                <div className="mt-4 px-2 text-center lg:text-left">
                  <p className="text-xs sm:text-[13px] text-[#8E887E] font-sans">
                    Thoughtful guidance for multi-generational financial discovery.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
