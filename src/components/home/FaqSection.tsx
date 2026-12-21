import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { EditorialReveal } from '../animations/Reveal';

export const FaqSection: React.FC = () => {
  const { faqs } = useStore();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 text-center">
          <EditorialReveal direction="up">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              ATELIER QUESTIONS
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#24201B] sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </EditorialReveal>
        </div>

        <div className="divide-y divide-[#E4DACB] border-y border-[#E4DACB]">
          {faqs.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-editorial text-xl text-[#24201B] sm:text-2xl">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4DACB] text-[#8B6832]">
                    {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                {open && (
                  <p className="mt-3 max-w-3xl text-xs leading-relaxed text-[#6B6258] sm:text-sm">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
