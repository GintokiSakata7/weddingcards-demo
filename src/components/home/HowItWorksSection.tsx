import React from 'react';
import { ORDERING_STEPS } from '../../data/gallery';
import { EditorialReveal } from '../animations/Reveal';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="bg-[#F2ECE1] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <EditorialReveal direction="left">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              From First Impression to Studio Proofing.
            </h2>
          </EditorialReveal>
        </div>

        {/* Visual Editorial Timeline Ribbon */}
        <div className="relative grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {ORDERING_STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative border-t border-[#B8924C]/40 pt-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-editorial text-4xl font-light text-[#B8924C]">
                  {item.step}
                </span>
                <span className="h-[1px] w-12 bg-[#E4DACB] transition-all duration-500 group-hover:w-20 group-hover:bg-[#B8924C]" />
              </div>
              <h3 className="mt-3 font-editorial text-2xl text-[#24201B]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B6258] sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
