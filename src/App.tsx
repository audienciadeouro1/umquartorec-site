/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  ArrowUpRight, 
  Instagram, 
  Linkedin, 
  Menu, 
  X, 
  Video, 
  Film, 
  Cpu,
  ChevronRight,
  Camera,
  Star,
  CheckCircle2,
  Users
} from "lucide-react";
import { useState, useEffect } from "react";

// --- MOCK DATA ---

const SERVICES = [
  {
    id: 1,
    title: "Conteúdo Recorrente B2B",
    description: "Constância e estética cinematográfica para marcas que buscam autoridade diária.",
    icon: <Video className="w-6 h-6 stroke-1" />,
    tag: "High Volume"
  },
  {
    id: 2,
    title: "Produções High-Ticket",
    description: "Videoclipes e projetos autorais com execução técnica de nível internacional.",
    icon: <Film className="w-6 h-6 stroke-1" />,
    tag: "Cinematographic"
  },
  {
    id: 3,
    title: "Inovação com IA",
    description: "Comerciais e visualizers gerados por inteligência artificial para o futuro das marcas.",
    icon: <Cpu className="w-6 h-6 stroke-1" />,
    tag: "Next Gen"
  }
];

const PROJECTS = [
  {
    id: 1,
    title: "Gastronomia Leblon",
    niche: "Restaurante de Luxo",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    youtubeId: "v_6L0-Jclv0" // Placeholder
  },
  {
    id: 2,
    title: "Art Vision 2026",
    niche: "Videoclipe Comercial",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    youtubeId: "dQw4w9WgXcQ" // Placeholder
  },
  {
    id: 3,
    title: "Tech Innovation",
    niche: "Comercial com IA",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    youtubeId: "aqz-KE-bpKQ" // Placeholder
  },
  {
    id: 4,
    title: "Clínica Prime",
    niche: "Health & Aesthetics",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    youtubeId: "3m0Vv5GjJm0" // Placeholder
  }
];

const LOGOS = [
  { id: 1, name: "Luxury Brand", icon: <Star className="opacity-40" /> },
  { id: 2, name: "Health Co", icon: <CheckCircle2 className="opacity-40" /> },
  { id: 3, name: "Tech Giant", icon: <Cpu className="opacity-40" /> },
  { id: 4, name: "Artist One", icon: <Users className="opacity-40" /> },
];

const WHATSAPP_LINK = "https://wa.me/5521967490363?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20produtora%20audiovisual";

// --- COMPONENTS ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white selection:text-black font-sans relative">
      
      {/* --- HEADER --- */}
      <nav className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-3 md:py-4 luxury-transition ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-zinc-900" : "bg-transparent"
      }`}>
        <div className="h-14 md:h-16">
          <img 
            src="/assets/logos/logo-site-umquarto.png" 
            alt="umquartorec logo" 
            className="h-full w-auto object-contain"
          />
        </div>
        
        <div className="hidden md:flex gap-10 text-[13px] uppercase tracking-[0.2em] font-medium text-zinc-400">
          <a href="#portfolio" className="hover:text-white transition-colors">Projetos</a>
          <a href="#solucoes" className="hover:text-white transition-colors">Soluções</a>
          <a href="#diferencial" className="hover:text-white transition-colors">Visão</a>
        </div>

        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:block bg-white text-black px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all"
        >
          Agendar Diagnóstico
        </a>

        <button 
          className="md:hidden text-white" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* MOBILE MENU overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center space-y-8 text-xl font-light tracking-widest"
          >
            <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>PROJETOS</a>
            <a href="#solucoes" onClick={() => setIsMenuOpen(false)}>SOLUÇÕES</a>
            <a href="#diferencial" onClick={() => setIsMenuOpen(false)}>VISÃO</a>
            <a href={WHATSAPP_LINK} className="text-white bg-zinc-900 px-8 py-4">CONTATO</a>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="grid grid-cols-1 md:grid-cols-12 min-h-screen">
        
        {/* --- LEFT SECTION: HERO + AUTHORITY --- */}
        <section className="md:col-span-12 lg:col-span-7 flex flex-col justify-start lg:pt-48 px-6 md:px-16 pt-32 pb-20 relative min-h-screen">
          {/* Background Highlight */}
          <div className="absolute top-1/4 left-0 w-64 h-64 bg-zinc-800/10 rounded-full blur-[120px] -z-10" />
          
          <motion.div 
            className="space-y-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="h-px w-20 bg-zinc-800"></div>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05] max-w-2xl text-balance">
              Audiovisual de <span className="italic font-serif text-zinc-400">Alto Padrão</span> para Marcas que Exigem Posicionamento.
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-md font-light leading-relaxed">
              Da concepção estratégica à execução cinematográfica no Rio de Janeiro.
            </p>
            <div className="pt-6">
              <a 
                href={WHATSAPP_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 bg-white text-black px-8 md:px-12 py-5 md:py-6 text-xs font-bold uppercase tracking-[0.2em] group hover:bg-zinc-200 transition-all"
              >
                Agendar Diagnóstico Estratégico
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

            {/* Texto de posicionamento da marca */}
            <div className="pt-12 flex flex-col gap-6 max-w-lg">
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">
                A imagem chega antes da <span className="italic font-serif">palavra.</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Há 10 anos no mercado do Rio de Janeiro, aprendemos uma coisa: o vídeo não é só um registro, é o seu maior ativo de percepção de valor. Seja capturando a intensidade de um artista na rua ou a precisão milimétrica de um prato de alta gastronomia, nosso foco é o mesmo. Nós não entregamos volume, entregamos impacto cinematográfico.
              </p>
            </div>
          </motion.div>

          {/* Social Proof Bar (Authority) - Desktop Only in this specific spot */}
          <div className="hidden lg:block absolute bottom-0 left-0 w-full p-12 bg-zinc-950/50 border-t border-zinc-900">
            <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-8 font-medium">Marcas que elevaram seu nível visual:</p>
            <div className="flex items-center gap-12 opacity-30 grayscale saturate-0">
              {LOGOS.map(logo => (
                <div key={logo.id} className="flex items-center gap-2">
                  {logo.icon}
                  <span className="text-[10px] font-bold uppercase tracking-widest">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- RIGHT SECTION: PORTFOLIO + SOLUTIONS --- */}
        <section className="md:col-span-12 lg:col-span-5 bg-zinc-950 border-l border-zinc-900 flex flex-col pt-20 lg:pt-0">
          
          {/* Portfolio Preview Grid */}
          <div className="grid grid-cols-2 p-px bg-zinc-900 overflow-hidden shrink-0" id="portfolio">
            {PROJECTS.map((project) => (
              <div 
                key={project.id} 
                onClick={() => setSelectedProject(project)}
                className="bg-zinc-950 p-8 h-64 md:h-80 flex flex-col justify-end relative group cursor-pointer overflow-hidden border border-zinc-900/50"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 luxury-transition filter grayscale" 
                />
                <div className="relative z-10 space-y-1 translate-y-2 group-hover:translate-y-0 luxury-transition">
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">{project.niche}</span>
                  <h3 className="text-base font-medium tracking-tight">{project.title}</h3>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-white/10 rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 luxury-transition">
                   <Play className="w-4 h-4 fill-white" />
                </div>
              </div>
            ))}
          </div>

          {/* Services/Solutions List */}
          <div className="p-8 md:p-14 space-y-12 flex-grow" id="solucoes">
            <div className="flex justify-between items-end pt-12 lg:pt-0">
               <h2 className="text-[11px] uppercase tracking-[0.3em] text-zinc-500 font-bold">Nossas Soluções</h2>
               <a href={WHATSAPP_LINK} className="text-[10px] underline underline-offset-8 text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">Ver Todas</a>
            </div>
            
            <div className="space-y-2 pb-10">
              {SERVICES.map((service) => (
                <a 
                  key={service.id} 
                  href={WHATSAPP_LINK}
                  className="group flex items-center justify-between py-8 border-b border-zinc-900 hover:border-zinc-700 transition-colors"
                >
                  <div className="space-y-2">
                    <h4 className="text-lg font-medium tracking-tight">{service.title}</h4>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium opacity-60 group-hover:opacity-100 transition-opacity">
                      {service.tag} — {service.description.split('.')[0]}
                    </p>
                  </div>
                  <div className="w-10 h-10 border border-zinc-900 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </a>
              ))}
            </div>

            {/* Simple Footer inside side panel */}
            <footer className="mt-auto flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-widest text-zinc-600 border-t border-zinc-900 pt-10 gap-6">
              <div>© 2026 UMQUARTOREC</div>
              <div className="flex gap-8">
                <a href="https://www.instagram.com/umquartorec" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">INSTAGRAM</a>
                <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
                <a href="#" className="hover:text-white transition-colors">BEHANCE</a>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* --- VISION SECTION (ADDITIONAL CONTEXT) --- */}
      <section id="diferencial" className="bg-white text-black py-24 md:py-40 px-6 md:px-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeIn}>
            <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 mb-8 block font-bold">The Standard</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-[1.1]">
              Visão Estratégica + <br/><span className="font-serif italic text-zinc-400">Engenharia de Imagem.</span>
            </h2>
          </motion.div>
          <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-zinc-800">
              Não entregamos apenas vídeos. Criamos <span className="font-bold underline decoration-zinc-300 underline-offset-8">ativos de marketing</span> de alta conversão projetados para elevar sua percepção de valor. Combinamos tecnologia de ponta com um olhar artístico aguçado.
            </p>
            <div className="pt-10">
              <a href={WHATSAPP_LINK} className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-2 hover:opacity-50 transition-all group">
                Falar com um Consultor
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- DETAILED FOOTER --- */}
      <footer className="bg-gradient-to-b from-zinc-950 to-black text-white py-24 md:py-32 px-6 md:px-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-12">
            
            <div className="space-y-8">
              <div className="text-2xl font-bold tracking-tighter uppercase">umquartorec</div>
              <p className="text-zinc-500 text-sm font-light leading-relaxed max-w-xs">
                Audiovisual de alto padrão focado em elevar o posicionamento de marcas e artistas.
              </p>
              <div className="flex space-x-6 text-zinc-400">
                <a href="https://www.instagram.com/umquartorec" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300"><Instagram size={18} /></a>
                <a href="#" className="hover:text-white transition-colors duration-300"><Linkedin size={18} /></a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Navegação</h4>
              <ul className="space-y-4 text-sm text-zinc-400 font-light">
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a></li>
                <li><a href="#solucoes" className="hover:text-white transition-colors">Soluções</a></li>
                <li><a href="#diferencial" className="hover:text-white transition-colors">Visão Estratégica</a></li>
                <li><a href={WHATSAPP_LINK} className="hover:text-white transition-colors">Diagnóstico</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Contato</h4>
              <ul className="space-y-4 text-sm text-zinc-400 font-light">
                <li>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                    (21) 96749-0363
                  </a>
                </li>
                <li>
                  <a href="mailto:umquartorec@gmail.com" className="hover:text-white transition-colors">
                    umquartorec@gmail.com
                  </a>
                </li>
                <li className="pt-2">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-600 mb-1">Localização</p>
                  Rio de Janeiro, RJ - Brasil
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Institucional</h4>
              <ul className="space-y-4 text-sm text-zinc-400 font-light">
                <li>CNPJ: 00.000.000/0001-00</li>
                <li>© 2026 umquartorec</li>
                <li className="text-[10px] text-zinc-600 uppercase tracking-widest">Designed for Excellence</li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

      {/* --- VIDEO MODAL --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-5xl aspect-video bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 text-white hover:text-zinc-400 transition-colors z-10"
                onClick={() => setSelectedProject(null)}
              >
                <X size={24} />
              </button>

              <iframe
                title={selectedProject.title}
                src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-bold mb-1">{selectedProject.niche}</p>
                <h3 className="text-xl font-medium tracking-tight">{selectedProject.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

