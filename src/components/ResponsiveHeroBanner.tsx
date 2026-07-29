import React, { useState } from 'react';
import { Menu, X, ArrowRight, Play, Rocket } from 'lucide-react';
import { NavLink, Partner } from '../types';

export interface ResponsiveHeroBannerProps {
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

export const ResponsiveHeroBanner: React.FC<ResponsiveHeroBannerProps> = ({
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
            <img
                src={backgroundImageUrl}
                alt="Background Space"
                className="w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/40 ring-1 ring-black/30" />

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
