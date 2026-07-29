import React from 'react';
import { Search, Layers, Zap } from 'lucide-react';
import { cn } from '../utils';

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
}

const StepCard: React.FC<StepCardProps> = ({
  icon,
  title,
  description,
  benefits,
}) => (
  <div
    className={cn(
      "relative rounded-3xl border border-white/10 bg-white/5 p-8 text-white transition-all duration-300 ease-in-out backdrop-blur-sm",
      "hover:scale-105 hover:shadow-2xl hover:shadow-white/10 hover:border-white/40 hover:bg-white/10"
    )}
  >
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">
      {icon}
    </div>
    <h3 className="mb-3 text-2xl font-serif text-white">{title}</h3>
    <p className="mb-8 text-white/60 font-light leading-relaxed">{description}</p>
    <ul className="space-y-4">
      {benefits.map((benefit, index) => (
        <li key={index} className="flex items-start gap-3">
          <div className="flex h-5 w-5 mt-0.5 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
            <div className="h-2 w-2 rounded-full bg-white"></div>
          </div>
          <span className="text-white/70 text-sm font-light">{benefit}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const HowItWorks: React.FC<React.HTMLAttributes<HTMLElement>> = ({
  className,
  ...props
}) => {
  const stepsData = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Enter your query",
      description:
        "Enter part name or article number, and we'll instantly check availability across thousands of stores.",
      benefits: [
        "Smart search understands even imprecise queries",
        "Automatic city detection",
        "Search history for quick access",
      ],
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Choose the best offer",
      description:
        "Compare prices, location and availability, choose the optimal option.",
      benefits: [
        "Sort by price, distance and rating",
        "Filter by availability and manufacturer",
        "Detailed information about each offer",
      ],
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Contact the store",
      description:
        "Call the store directly or request a callback through our service.",
      benefits: [
        "Direct contact without intermediaries",
        "Parts reservation capability",
        "Route building to store",
      ],
    },
  ];

  return (
    <section
      id="how-it-works"
      className={cn("w-full bg-black py-24 sm:py-32 border-t border-white/10 relative z-20", className)}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mx-auto mb-20 max-w-3xl text-center space-y-6">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl text-white font-serif">
            How it works
          </h2>
          <p className="text-white/60 text-lg whitespace-pre-line font-light">
            Our service uses advanced technologies for instant auto parts search
            across thousands of stores in your city.
          </p>
        </div>

        <div className="relative mx-auto mb-16 w-full max-w-5xl hidden md:block">
          <div
            aria-hidden="true"
            className="absolute left-[16.6667%] top-1/2 h-px w-[66.6667%] -translate-y-1/2 bg-white/10"
          ></div>
          <div className="relative grid grid-cols-3">
            {stepsData.map((_, index) => (
              <div
                key={index}
                className="flex h-12 w-12 items-center justify-center justify-self-center rounded-full bg-black font-semibold text-white ring-1 ring-white/20 z-10"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3 relative z-10">
          {stepsData.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
              benefits={step.benefits}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
