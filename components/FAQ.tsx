import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How realistic are the Digital SAT practice tests?",
      a: "Our tests are meticulously designed to replicate the exact interface, adaptive algorithm, and difficulty levels of the official College Board Digital SAT. We update our question bank monthly to reflect the latest trends."
    },
    {
      q: "Can I use Prepify for both SAT and IELTS?",
      a: "Yes! Prepify is a hybrid platform. You can switch between SAT and IELTS dashboards at any time. Both platforms offer specialized tools, mock tests, and analytics tailored to each exam's unique structure."
    },
    {
      q: "Does the platform work on tablets and mobile?",
      a: "Absolutely. While we recommend taking full-length practice tests on a desktop or laptop to simulate real conditions, all practice drills, flashcards, and analytics are fully responsive for on-the-go learning."
    },
    {
      q: "What is the 'AI Tutor' feature?",
      a: "The AI Tutor is an advanced LLM trained specifically on standardized test pedagogy. It provides instant, step-by-step explanations for any question and can help you visualize complex math or grammar concepts."
    },
    {
      q: "Is there a score increase guarantee?",
      a: "Yes, our Elite plan comes with a +150 point guarantee for SAT and a +1.0 band guarantee for IELTS, provided you complete the recommended study path and practice tests."
    }
  ];

  return (
    /* Increased top padding (pt-32) to prevent the header from cutting off the text seen in your screenshot */
    <section className="pt-32 pb-24 bg-[#EFE6DE] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-[#9A0002] mb-6 uppercase tracking-tighter leading-none">
              Frequently Asked Questions
            </h2>
            <p className="text-[#9A0002]/60 font-black uppercase text-[12px] tracking-[0.3em]">
              Everything you need to know about PREPIFY
            </p>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="border-b border-[#9A0002]/10 last:border-0"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full py-8 flex items-center justify-between text-left group transition-all"
                >
                  <span className={`text-xl font-black transition-colors ${openIndex === idx ? 'text-[#9A0002]' : 'text-slate-900 group-hover:text-[#9A0002]'}`}>
                    {faq.q}
                  </span>
                  <Plus 
                    className={`shrink-0 transition-transform duration-500 ${openIndex === idx ? 'rotate-45 text-[#9A0002]' : 'text-slate-400 group-hover:text-[#9A0002]'}`} 
                    size={28} 
                  />
                </button>
                
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    openIndex === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-8 text-slate-700 font-bold leading-relaxed text-base max-w-2xl">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;