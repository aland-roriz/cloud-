import { ResponsiveHeroBanner } from './components/ResponsiveHeroBanner';
import { HowItWorks } from './components/HowItWorks';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';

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

export default function App() {
  return (
    <main className="min-h-screen bg-black">
      {/* CSS Injetado para fontes e animações */}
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

      <HowItWorks />

      <PricingSection
        plans={demoPlans}
        title="Escolha seu Plano de Viagem"
        description="Selecione o pacote ideal para sua jornada cósmica. Todos os planos incluem treinamento básico e seguro interplanetário."
      />

      <Footer />
    </main>
  );
}
