import { Rocket, Globe, Mail, Phone, MapPin } from 'lucide-react';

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
  { icon: <Globe className="h-5 w-5" />, href: '#' },
  { icon: <Mail className="h-5 w-5" />, href: '#' },
  { icon: <Phone className="h-5 w-5" />, href: '#' },
  { icon: <MapPin className="h-5 w-5" />, href: '#' },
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
