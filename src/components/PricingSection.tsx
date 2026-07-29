import React, { useState, useRef, createContext, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Star as LucideStar } from 'lucide-react';
import { InteractiveStarfield } from './InteractiveStarfield';
import { PricingPlan } from '../types';
import { cn, useMediaQuery } from '../utils';

interface PricingSectionProps {
  plans: PricingPlan[];
  title?: string;
  description?: string;
}

const PricingContext = createContext<{
  isMonthly: boolean;
  setIsMonthly: (value: boolean) => void;
}>({
  isMonthly: true,
  setIsMonthly: () => {},
});

export function PricingSection({
  plans,
  title = "Simple, Transparent Pricing",
  description = "Choose the plan that's right for you. All plans include our core features and support.",
}: PricingSectionProps) {
  const [isMonthly, setIsMonthly] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = event;
    setMousePosition({ x: clientX, y: clientY });
  };

  return (
    <PricingContext.Provider value={{ isMonthly, setIsMonthly }}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePosition({ x: null, y: null })}
        className="relative w-full bg-black py-20 sm:py-32 border-t border-white/10 overflow-hidden"
      >
        <InteractiveStarfield mousePosition={mousePosition} containerRef={containerRef} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl text-white font-serif">
              {title}
            </h2>
            <p className="text-white/60 text-lg whitespace-pre-line font-light">
              {description}
            </p>
          </div>
          <PricingToggle />
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 items-start gap-8">
            {plans.map((plan, index) => (
              <PricingCard key={index} plan={plan} index={index} />
            ))}
          </div>
        </div>
      </div>
    </PricingContext.Provider>
  );
}

function PricingToggle() {
  const { isMonthly, setIsMonthly } = useContext(PricingContext);
  const monthlyBtnRef = useRef<HTMLButtonElement>(null);
  const annualBtnRef = useRef<HTMLButtonElement>(null);
  const [pillStyle, setPillStyle] = useState({});

  useEffect(() => {
    const btnRef = isMonthly ? monthlyBtnRef : annualBtnRef;
    if (btnRef.current) {
      setPillStyle({
        width: btnRef.current.offsetWidth,
        transform: `translateX(${btnRef.current.offsetLeft}px)`,
      });
    }
  }, [isMonthly]);

  return (
    <div className="flex justify-center">
      <div className="relative flex w-fit items-center rounded-full bg-white/5 p-1 ring-1 ring-white/10 backdrop-blur-sm">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full bg-white p-1"
          style={pillStyle}
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
        />
        <button
          ref={monthlyBtnRef}
          onClick={() => setIsMonthly(true)}
          className={cn(
            "relative z-10 rounded-full px-6 sm:px-8 py-2.5 text-sm font-medium transition-colors",
            isMonthly ? "text-black" : "text-white/60 hover:text-white"
          )}
        >
          Mensal
        </button>
        <button
          ref={annualBtnRef}
          onClick={() => setIsMonthly(false)}
          className={cn(
            "relative z-10 rounded-full px-6 sm:px-8 py-2.5 text-sm font-medium transition-colors",
            !isMonthly ? "text-black" : "text-white/60 hover:text-white"
          )}
        >
          Anual
          <span className={cn("hidden sm:inline", !isMonthly ? "text-black/80" : "")}>
            {" "}(20% OFF)
          </span>
        </button>
      </div>
    </div>
  );
}

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const { isMonthly } = useContext(PricingContext);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{
        y: plan.isPopular && isDesktop ? -20 : 0,
        opacity: 1,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20, delay: index * 0.15 }}
      className={cn(
        "rounded-3xl p-8 flex flex-col relative bg-white/5 backdrop-blur-md",
        plan.isPopular ? "border-2 border-white shadow-2xl shadow-white/10" : "border border-white/10"
      )}
    >
      {plan.isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <div className="bg-white py-1.5 px-4 rounded-full flex items-center gap-1.5">
            <LucideStar className="text-black h-4 w-4 fill-current" />
            <span className="text-black text-xs font-bold uppercase tracking-wider">
              Mais Popular
            </span>
          </div>
        </div>
      )}
      <div className="flex-1 flex flex-col text-center">
        <h3 className="text-2xl font-serif text-white">{plan.name}</h3>
        <p className="mt-2 text-sm text-white/60 font-light">{plan.description}</p>
        <div className="mt-8 flex items-baseline justify-center gap-x-1">
          <span className="text-6xl font-serif tracking-tight text-white">
            ${isMonthly ? plan.price : plan.yearlyPrice}
          </span>
          <span className="text-sm font-medium leading-6 tracking-wide text-white/50">
            / {plan.period}
          </span>
        </div>
        <p className="text-xs text-white/40 mt-2">
          {isMonthly ? "Faturado Mensalmente" : "Faturado Anualmente"}
        </p>

        <ul role="list" className="mt-10 space-y-4 text-sm leading-6 text-left text-white/70">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-x-3 items-start">
              <Check className="h-5 w-5 flex-none text-white mt-0.5" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-8">
          <a
            href={plan.href}
            className={cn(
              "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
              plan.isPopular 
                ? "bg-white text-black hover:bg-neutral-200 hover:scale-105" 
                : "border border-white/20 bg-transparent hover:bg-white/10 text-white",
              "h-12 px-8 w-full"
            )}
          >
            {plan.buttonText}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
