import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { Menu, X, ArrowRight, Play, Rocket, Check, Star as LucideStar, Search, Layers, Zap, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { motion, useSpring } from 'framer-motion';

interface NavLink {
    label: string;
    href: string;
    isActive?: boolean;
}

interface Partner {
    logoUrl: string;
    href: string;
}

interface ResponsiveHeroBannerProps {
    logoUrl?: string;
    backgroundImageUrl?: string;
    navLinks?: NavLink[];
    ctaButtonText?: string;
    ctaButtonHref?: string;
    badgeText?: string;
    badgeLabel?: string;
    title?: string;
    titleLine2?: string;
    description?: string;
    primaryButtonText?: string;
    primaryButtonHref?: string;
    secondaryButtonText?: string;
    secondaryButtonHref?: string;
    partnersTitle?: string;
    partners?: Partner[];
}

const ResponsiveHeroBanner: React.FC<ResponsiveHeroBannerProps> = ({
    logoUrl = "",
    backgroundImageUrl = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    navLinks = [
        { label: "Home", href: "#", isActive: true },
        { label: "Missions", href: "#" },
        { label: "Destinations", href: "#" },
        { label: "Technology", href: "#" },
        { label: "Book Flight", href: "#" }
    ],
    ctaButtonText = "Reserve Seat",
    ctaButtonHref = "#",
    badgeLabel = "New",
    badgeText = "First Commercial Flight to Mars 2026",
    title = "Journey Beyond Earth",
    titleLine2 = "Into the Cosmos",
    description = "Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable.",
    primaryButtonText = "Book Your Journey",
    primaryButtonHref = "#",
    secondaryButtonText = "Watch Launch",
    secondaryButtonHref = "#",
    partnersTitle = "Partnering with leading space agencies worldwide",
    partners = [
        { logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=120&h=36&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=120&h=36&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=120&h=36&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=120&h=36&auto=format&fit=crop", href: "#" },
        { logoUrl: "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?q=80&w=120&h=36&auto=format&fit=crop", href: "#" }
    ]
}) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <section className="w-full isolate min-h-screen overflow-hidden relative font-sans">
            {}
            <img
                src={backgroundImageUrl}
                alt="Background Space"
                className="w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/40 ring-1 ring-black/30" />

            {}
            <header className="z-20 xl:top-4 relative">
                <div className="mx-6">
                    <div className="flex items-center justify-between pt-6">
                        <a href="#" className="inline-flex items-center justify-center text-white gap-2 font-bold text-xl tracking-wide">
                            {logoUrl ? (
                                <img src={logoUrl} alt="Logo" className="h-10 object-contain" />
                            ) : (
                                <>
                                    <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm ring-1 ring-white/20">
                                        <Rocket className="h-6 w-6 text-white" />
                                    </div>
                                    <span>NOVA</span>
                                </>
                            )}
                        </a>

                        {}
                        <nav className="hidden md:flex items-center gap-2 z-20">
                            <div className="flex items-center gap-1 rounded-full bg-black/20 px-1 py-1 ring-1 ring-white/10 backdrop-blur-md">
                                {navLinks.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.href}
                                        className={`px-4 py-2.5 text-sm font-medium hover:text-white transition-colors rounded-full ${link.isActive ? 'text-white bg-white/10' : 'text-white/70 hover:bg-white/5'
                                            }`}
                                    >
                                        {link.label}
                                    </a>
                                ))}
                                <a
                                    href={ctaButtonHref}
                                    className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-200 transition-colors shadow-lg shadow-white/10"
                                >
                                    {ctaButtonText}
                                    <ArrowRight className="h-4 w-4" />
                                </a>
                            </div>
                        </nav>

                        {}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/20 ring-1 ring-white/15 backdrop-blur-md z-30 transition-transform active:scale-95"
                            aria-expanded={mobileMenuOpen}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6 text-white/90" />
                            ) : (
                                <Menu className="h-6 w-6 text-white/90" />
                            )}
                        </button>
                    </div>

                    {}
                    <div className={`md:hidden absolute top-24 left-0 right-0 mx-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 origin-top ${mobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
                        <div className="flex flex-col p-4 gap-2">
                            {navLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${link.isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href={ctaButtonHref}
                                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-base font-medium text-neutral-900 hover:bg-neutral-200 transition-colors"
                            >
                                {ctaButtonText}
                                <ArrowRight className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {}
            <div className="z-10 relative">
                <div className="sm:pt-28 md:pt-32 lg:pt-40 max-w-7xl mx-auto pt-32 px-6 pb-16">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-black/20 px-2.5 py-2 ring-1 ring-white/20 backdrop-blur-md animate-fade-slide-in-1">
                            <span className="inline-flex items-center text-xs font-bold tracking-wider uppercase text-neutral-900 bg-white rounded-full py-1 px-3">
                                {badgeLabel}
                            </span>
                            <span className="text-sm font-medium text-white/90 pr-2">
                                {badgeText}
                            </span>
                        </div>

                        <h1 className="sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1] text-5xl text-white tracking-tight font-serif animate-fade-slide-in-2 font-medium">
                            {title}
                            <br className="hidden sm:block" />
                            <span className="text-white/80 italic">{titleLine2}</span>
                        </h1>

                        <p className="sm:text-xl animate-fade-slide-in-3 text-lg text-white/70 max-w-2xl mt-8 mx-auto font-light leading-relaxed">
                            {description}
                        </p>

                        {}
                        <div className="flex flex-col sm:flex-row sm:gap-6 mt-12 gap-4 items-center justify-center animate-fade-slide-in-4">
                            <a
                                href={primaryButtonHref}
                                className="inline-flex items-center justify-center w-full sm:w-auto gap-2 hover:bg-white/20 text-base font-medium text-white bg-white/10 ring-white/30 ring-1 rounded-full py-4 px-8 transition-all hover:ring-white/50 backdrop-blur-sm"
                            >
                                {primaryButtonText}
                                <ArrowRight className="h-5 w-5" />
                            </a>
                            <a
                                href={secondaryButtonHref}
                                className="inline-flex items-center justify-center w-full sm:w-auto gap-2 rounded-full bg-transparent px-8 py-4 text-base font-medium text-white/80 hover:text-white transition-colors group"
                            >
                                <div className="bg-white/10 p-2 rounded-full ring-1 ring-white/20 group-hover:bg-white/20 transition-all">
                                    <Play className="w-4 h-4 fill-white" />
                                </div>
                                {secondaryButtonText}
                            </a>
                        </div>
                    </div>

                    {}
                    <div className="mx-auto mt-24 max-w-5xl border-t border-white/10 pt-10">
                        <p className="animate-fade-slide-in-1 text-sm font-medium uppercase tracking-widest text-white/50 text-center mb-8">
                            {partnersTitle}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 animate-fade-slide-in-2 items-center justify-items-center gap-8 px-4">
                            {partners.map((partner, index) => (
                                <a
                                    key={index}
                                    href={partner.href}
                                    className="relative inline-flex items-center justify-center w-[140px] h-[40px] opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
                                >
                                    <img 
                                        src={partner.logoUrl} 
                                        alt={`Partner ${index + 1}`} 
                                        className="w-full h-full object-cover rounded-md"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- UTILITY FUNCTIONS ---
export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export function useMediaQuery(query: string) {
  const [value, setValue] = useState(false);

  useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setValue(event.matches);
    }

    const result = matchMedia(query);
    result.addEventListener("change", onChange);
    setValue(result.matches);

    return () => result.removeEventListener("change", onChange);
  }, [query]);

  return value;
}

// --- INTERACTIVE STARFIELD ---
function Star({
  mousePosition,
  containerRef,
}: {
  mousePosition: { x: number | null; y: number | null };
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  const [initialPos] = useState({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
  });

  const springConfig = { stiffness: 100, damping: 15, mass: 0.1 };
  const springX = useSpring(0, springConfig);
  const springY = useSpring(0, springConfig);

  useEffect(() => {
    if (!containerRef.current || mousePosition.x === null || mousePosition.y === null) {
      springX.set(0);
      springY.set(0);
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const starX = containerRect.left + (parseFloat(initialPos.left) / 100) * containerRect.width;
    const starY = containerRect.top + (parseFloat(initialPos.top) / 100) * containerRect.height;

    const deltaX = mousePosition.x - starX;
    const deltaY = mousePosition.y - starY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    const radius = 600;

    if (distance < radius) {
      const force = 1 - distance / radius;
      const pullX = deltaX * force * 0.5;
      const pullY = deltaY * force * 0.5;
      springX.set(pullX);
      springY.set(pullY);
    } else {
      springX.set(0);
      springY.set(0);
    }
  }, [mousePosition, initialPos, containerRef, springX, springY]);

  return (
    <motion.div
      className="absolute bg-white rounded-full"
      style={{
        top: initialPos.top,
        left: initialPos.left,
        width: `${1 + Math.random() * 2}px`,
        height: `${1 + Math.random() * 2}px`,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{
        duration: 2 + Math.random() * 3,
        repeat: Infinity,
        delay: Math.random() * 5,
      }}
    />
  );
}

function InteractiveStarfield({
  mousePosition,
  containerRef,
}: {
  mousePosition: { x: number | null; y: number | null };
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      {Array.from({ length: 150 }).map((_, i) => (
        <Star key={`star-${i}`} mousePosition={mousePosition} containerRef={containerRef} />
      ))}
    </div>
  );
}

// --- PRICING COMPONENT LOGIC ---
interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular?: boolean;
}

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

const demoPlans = [
  {
    name: "Explorador",
    price: "250",
    yearlyPrice: "200",
    period: "mês",
    features: [
      "Assento padrão em voo orbital",
      "Treinamento básico de gravidade zero",
      "Seguro de viagem interplanetário",
      "Acesso ao lounge da base de lançamento",
    ],
    description: "Perfeito para a sua primeira experiência no espaço.",
    buttonText: "Iniciar Jornada",
    href: "#",
  },
  {
    name: "Viajante Estelar",
    price: "850",
    yearlyPrice: "700",
    period: "mês",
    features: [
      "Assento premium com vista panorâmica",
      "Treinamento avançado com astronautas",
      "Traje espacial personalizado",
      "Módulo de gravidade exclusivo a bordo",
      "Prioridade de embarque e suporte VIP",
    ],
    description: "Ideal para entusiastas que buscam conforto extremo.",
    buttonText: "Reservar Agora",
    href: "#",
    isPopular: true,
  },
  {
    name: "Pioneiro de Marte",
    price: "2500",
    yearlyPrice: "2100",
    period: "mês",
    features: [
      "Tudo do pacote Viajante Estelar",
      "Estadia de 3 dias na colônia marciana",
      "Expedição guiada em rover em marte",
      "Comunicações quânticas ilimitadas",
    ],
    description: "Para os verdadeiros aventureiros interplanetários.",
    buttonText: "Contatar Especialista",
    href: "#",
  },
];

// --- HOW IT WORKS COMPONENT ---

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
    {/* Icon */}
    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">
      {icon}
    </div>
    {/* Title and Description */}
    <h3 className="mb-3 text-2xl font-serif text-white">{title}</h3>
    <p className="mb-8 text-white/60 font-light leading-relaxed">{description}</p>
    {/* Benefits List */}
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
        {/* Section Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center space-y-6">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl text-white font-serif">
            How it works
          </h2>
          <p className="text-white/60 text-lg whitespace-pre-line font-light">
            Our service uses advanced technologies for instant auto parts search
            across thousands of stores in your city.
          </p>
        </div>

        {/* Step Indicators with Connecting Line */}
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

        {/* Steps Grid */}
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

// --- FOOTER COMPONENT ---

const footerColumns = [
  {
    title: 'Missões',
    links: ['Voo Orbital', 'Colônia Marciana', 'Estação Lunar', 'Treinamento', 'Suporte VIP'],
  },
  {
    title: 'Recursos',
    links: ['Documentação', 'Estudos de Caso', 'Blog', 'Webinars', 'Comunidade'],
  },
  {
    title: 'Empresa',
    links: ['Sobre Nós', 'Carreiras', 'Contato', 'Parceiros', 'Imprensa'],
  },
];

const legalLinks = ['Termos de Serviço', 'Política de Privacidade', 'Acessibilidade'];

const socialIcons = [
  { icon: <Instagram className="h-5 w-5" />, href: '#' },
  { icon: <Twitter className="h-5 w-5" />, href: '#' },
  { icon: <Linkedin className="h-5 w-5" />, href: '#' },
  { icon: <Youtube className="h-5 w-5" />, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-black text-white relative w-full pt-20 pb-10 border-t border-white/10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white/5 border border-white/10 backdrop-blur-md mb-16 rounded-3xl p-8 md:p-12 transition-all hover:border-white/20">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-3xl font-bold md:text-4xl font-serif text-white">
                Mantenha-se atualizado com a NOVA.
              </h3>
              <p className="text-white/60 mb-6 font-light leading-relaxed">
                Junte-se a milhares de exploradores que confiam na NOVA para
                jornadas interplanetárias inovadoras e seguras.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <input
                  type="email"
                  placeholder="Digite seu e-mail"
                  className="w-full sm:w-auto flex-1 bg-black/50 border border-white/20 text-white rounded-full px-6 py-3 focus:ring-1 focus:ring-white/50 focus:outline-none transition-all placeholder:text-white/40"
                />
                <button className="bg-white text-black hover:bg-neutral-200 rounded-full px-8 py-3 font-medium transition whitespace-nowrap">
                  Inscrever-se
                </button>
              </div>
            </div>
            <div className="hidden justify-end md:flex">
              <div className="relative">
                <div className="absolute inset-0 rotate-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm" />
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=320&h=240&auto=format&fit=crop"
                  alt="Exploração Espacial"
                  className="relative w-80 rounded-2xl object-cover ring-1 ring-white/20 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-6 flex items-center space-x-2">
              <div className="bg-white/10 flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/20">
                <Rocket className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-widest text-white">NOVA</span>
            </div>
            <p className="text-white/60 mb-6 font-light text-sm leading-relaxed">
              Capacitando a humanidade com soluções de viagens interplanetárias acessíveis, seguras e escaláveis.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="bg-white/5 border border-white/10 hover:bg-white/20 hover:scale-105 flex h-10 w-10 items-center justify-center rounded-full transition-all text-white/80 hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          
          {footerColumns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h4 className="mb-6 text-xl font-serif text-white">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((text) => (
                  <li key={text}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-white transition-colors font-light text-sm flex items-center gap-2 group"
                    >
                      <span className="h-px w-0 bg-white transition-all group-hover:w-2"></span>
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between border-t border-white/10 pt-8 md:flex-row gap-4">
          <p className="text-white/60 text-sm font-light">
            © {new Date().getFullYear()} NOVA Space Inc. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((text) => (
              <a
                key={text}
                href="#"
                className="text-white/60 hover:text-white text-sm font-light transition-colors"
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
    return (
        <main className="min-h-screen bg-black">
            {/* CSS Injetado para fontes e animações, permitindo rodar em um único arquivo aqui no preview */}
            <style dangerouslySetInnerHTML={{__html: `
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&display=swap');

                .font-serif {
                    font-family: 'Instrument Serif', serif;
                }
                .font-sans {
                    font-family: 'Inter', sans-serif;
                }

                @keyframes fadeSlideIn {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-slide-in-1 {
                    animation: fadeSlideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
                    opacity: 0;
                }
                .animate-fade-slide-in-2 {
                    animation: fadeSlideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
                    opacity: 0;
                }
                .animate-fade-slide-in-3 {
                    animation: fadeSlideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
                    opacity: 0;
                }
                .animate-fade-slide-in-4 {
                    animation: fadeSlideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
                    opacity: 0;
                }
            `}} />
            
            <ResponsiveHeroBanner
                badgeLabel="Lançamento"
                badgeText="Primeiro Voo Comercial para Marte 2026"
                title="Jornada Além da Terra"
                titleLine2="Rumo ao Cosmos"
                description="Experimente o cosmos como nunca antes. Nossa espaçonave avançada e tecnologia de ponta tornam as viagens interplanetárias acessíveis, seguras e inesquecíveis."
                primaryButtonText="Agende sua Jornada"
                secondaryButtonText="Assistir Decolagem"
                ctaButtonText="Reservar Assento"
                partnersTitle="Parceria com as principais agências espaciais do mundo"
            />

            {/* SEÇÃO HOW IT WORKS INJETADA AQUI */}
            <HowItWorks />

            {/* SEÇÃO PRICING NOVA INJETADA AQUI */}
            <PricingSection
                plans={demoPlans}
                title="Escolha seu Plano de Viagem"
                description="Selecione o pacote ideal para sua jornada cósmica. Todos os planos incluem treinamento básico e seguro interplanetário."
            />

            {/* SEÇÃO FOOTER INJETADA AQUI */}
            <Footer />
        </main>
    );
}
