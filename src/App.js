import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Bot,
  Workflow,
  Scale,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  GitBranch,
  CheckCircle2,
  ArrowUpRight,
  Send,
  Menu,
  X,
  FileText
} from 'lucide-react';
import { WhatsAppIcon, WhatsAppFloat, whatsappLink, WHATSAPP_DISPLAY } from './components/WhatsApp';
import { ConsentBanner, PrivacyModal } from './components/Consent';
import PartnersPage from './components/PartnersPage';
import { readConsent, saveConsent, loadAnalytics, revokeAnalytics, trackEvent, trackPageView } from './consent';
import { getRoute, PARTNERS_HREF } from './router';

gsap.registerPlugin(ScrollTrigger);

// --- Componentes Decorativos de Fundo ---
const GridBackground = () => (
  <div 
    className="absolute inset-0 z-0 pointer-events-none opacity-[0.035]" 
    style={{ 
      backgroundImage: 'radial-gradient(circle, #C8A76B 1px, transparent 1px)', 
      backgroundSize: '24px 24px' 
    }}
  ></div>
);

const GlowingBlob = ({ className, color }) => (
  <div 
    className={`absolute rounded-full blur-[130px] opacity-25 pointer-events-none animate-pulse-glow ${className}`} 
    style={{ 
      backgroundColor: color, 
      width: '460px', 
      height: '460px' 
    }}
  ></div>
);

// --- Divisória Dourada Metálica ---
const GoldDivider = ({ className = '' }) => (
  <div className={`gold-sheen-divider ${className}`} aria-hidden="true" />
);

// --- Visualizador 3D Isométrico: Arquitetura Executiva & Governança ---
const IsometricVisual = () => {
  const containerRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const visual = visualRef.current;
    if (!container || !visual) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const tiltX = (y / (rect.height / 2)) * -12;
      const tiltY = (x / (rect.width / 2)) * 12;

      gsap.to(visual, {
        rotateX: 20 + tiltX,
        rotateY: -20 + tiltY,
        duration: 0.6,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(visual, {
        rotateX: 20,
        rotateY: -20,
        duration: 1,
        ease: 'power2.out'
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-[420px] md:h-[520px] flex items-center justify-center perspective-2000 select-none relative z-10" aria-hidden="true">
      <div 
        ref={visualRef} 
        className="relative w-[310px] h-[310px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px] preserve-3d"
        style={{ transform: 'rotateX(20deg) rotateY(-20deg)' }}
      >
        {/* Base Layer: Governança, TCO e Blindagem Orçamentária */}
        <div className="absolute inset-0 rounded-3xl glass-panel glow-gold border border-[#C8A76B]/30 flex items-center justify-center p-6 preserve-3d bg-[#0F252A]/85" style={{ transform: 'translateZ(0px)' }}>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1B3B42]/50 to-[#C8A76B]/10 rounded-3xl"></div>
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#C8A76B 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
          
          <div className="text-left w-full h-full flex flex-col justify-between preserve-3d" style={{ transform: 'translateZ(10px)' }}>
            <div className="flex justify-between items-center border-b border-[#C8A76B]/20 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#C8A76B]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#DFCA9B]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#1B3B42]"></div>
              </div>
              <span className="text-[11px] text-[#C8A76B] font-mono tracking-wider font-semibold">GOVERNANÇA & ROI // CTO</span>
            </div>
            
            <div className="my-auto flex flex-col gap-2.5 font-mono text-[11px]">
              <div className="flex justify-between items-center bg-[#1B3B42]/40 px-3 py-1.5 rounded-lg border border-[#C8A76B]/20">
                <span className="text-[#CBD5D4]">Arquitetura:</span>
                <span className="text-[#F4EFEA] font-bold">Auditada e Documentada</span>
              </div>
              <div className="flex justify-between items-center bg-[#1B3B42]/40 px-3 py-1.5 rounded-lg border border-[#C8A76B]/20">
                <span className="text-[#CBD5D4]">Custos de Software:</span>
                <span className="text-[#C8A76B] font-bold">Revisados (Foco em TCO)</span>
              </div>
              <div className="flex justify-between items-center bg-[#1B3B42]/40 px-3 py-1.5 rounded-lg border border-[#C8A76B]/20">
                <span className="text-[#CBD5D4]">Escolha de Fornecedor:</span>
                <span className="text-[#DFCA9B] font-bold">Independente</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-[#CBD5D4]/70 border-t border-[#C8A76B]/20 pt-3 font-mono">
              <span>FISCALIZAÇÃO TÉCNICA</span>
              <span className="text-[#C8A76B]">RISCO MITIGADO</span>
            </div>
          </div>
        </div>

        {/* Second Layer: Fluxo Transacional (Legado + Middleware + IA + Comercial) */}
        <div className="absolute inset-4 rounded-3xl glass-panel border border-[#C8A76B]/30 shadow-2xl flex flex-col justify-between p-6 preserve-3d bg-[#142F35]/70" style={{ transform: 'translateZ(45px)' }}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] text-[#C8A76B] uppercase tracking-widest font-bold font-mono">ECOSSISTEMA INTEGRADO</p>
              <h4 className="text-base font-bold text-[#F4EFEA] mt-0.5">Automação Comercial & IA</h4>
            </div>
            <div className="bg-[#C8A76B]/10 p-2 rounded-xl border border-[#C8A76B]/30 text-[#C8A76B]">
              <Workflow className="w-4 h-4" />
            </div>
          </div>
          
          {/* Animated Connecting SVG Lines com Ouro Metálico */}
          <div className="w-full h-24 my-2 relative">
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path d="M10,25 Q30,10 50,25 T90,25" fill="none" stroke="rgba(200,167,107,0.2)" strokeWidth="1.5" />
              <path d="M10,25 Q30,40 50,25 T90,25" fill="none" stroke="rgba(244,239,234,0.15)" strokeWidth="1.5" />
              
              <path d="M10,25 Q30,10 50,25 T90,25" fill="none" stroke="url(#gold-flow-1)" strokeWidth="2" className="flow-dash-animation" />
              <path d="M10,25 Q30,40 50,25 T90,25" fill="none" stroke="url(#gold-flow-2)" strokeWidth="2" className="flow-dash-animation" style={{ animationDelay: '-1s' }} />
              
              <defs>
                <linearGradient id="gold-flow-1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C8A76B" stopOpacity="0" />
                  <stop offset="50%" stopColor="#F4EFEA" stopOpacity="1" />
                  <stop offset="100%" stopColor="#C8A76B" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="gold-flow-2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#DFCA9B" stopOpacity="0" />
                  <stop offset="50%" stopColor="#C8A76B" stopOpacity="1" />
                  <stop offset="100%" stopColor="#1B3B42" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              <circle cx="10" cy="25" r="3.5" fill="#C8A76B" />
              <circle cx="50" cy="25" r="5" fill="#F4EFEA" className="animate-ping" style={{ animationDuration: '2.5s' }} />
              <circle cx="50" cy="25" r="3" fill="#F4EFEA" />
              <circle cx="90" cy="25" r="3.5" fill="#C8A76B" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 flex justify-between text-[8px] font-mono text-[#CBD5D4]/80 px-1">
              <span>ERP Atual</span>
              <span className="text-[#C8A76B] font-bold">IA Corporativa</span>
              <span>CRM & Vendas</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center font-mono">
            <div className="bg-[#1B3B42]/50 rounded-xl p-2 border border-[#C8A76B]/20">
              <span className="text-[9px] text-[#CBD5D4] block">Fluxo Comercial</span>
              <span className="text-xs font-bold text-[#F4EFEA]">Integrado</span>
            </div>
            <div className="bg-[#1B3B42]/50 rounded-xl p-2 border border-[#C8A76B]/20">
              <span className="text-[9px] text-[#CBD5D4] block">Retrabalho Manual</span>
              <span className="text-xs font-bold text-[#C8A76B]">Reduzido na Origem</span>
            </div>
          </div>
        </div>

        {/* Highest Depth: Floating Badges */}
        <div 
          className="absolute -top-4 -left-6 glass-panel border border-[#C8A76B]/40 px-3.5 py-2 rounded-2xl shadow-2xl flex items-center gap-2 preserve-3d animate-float-slow bg-[#0F252A]/90" 
          style={{ transform: 'translateZ(95px)' }}
        >
          <div className="w-2 h-2 rounded-full bg-[#C8A76B] animate-ping"></div>
          <span className="text-[11px] text-[#F4EFEA] font-mono font-semibold">100% Independente</span>
        </div>

        <div 
          className="absolute -bottom-5 -right-6 glass-panel border border-[#C8A76B]/40 px-3.5 py-2 rounded-2xl shadow-2xl flex items-center gap-2 preserve-3d animate-float-delayed bg-[#0F252A]/90" 
          style={{ transform: 'translateZ(90px)' }}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#C8A76B]" />
          <span className="text-[11px] text-[#F4EFEA] font-mono font-semibold">Orçamento Protegido</span>
        </div>

        <div 
          className="absolute top-1/2 -right-10 glass-panel border border-[#C8A76B]/30 px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-1.5 preserve-3d animate-float-slow bg-[#142F35]/90"
          style={{ transform: 'translateZ(80px)' }}
        >
          <Bot className="w-3 h-3 text-[#DFCA9B]" />
          <span className="text-[10px] text-[#F4EFEA] font-mono">IA Sob Controle</span>
        </div>
      </div>
    </div>
  );
};

// --- Retrato profissional como Fundo do Hero (com profundidade e tom Slate Teal) ---
const HeroPortrait = () => {
  const base = process.env.PUBLIC_URL;

  return (
    <div className="hero-portrait" aria-hidden="true">
      <div className="hero-portrait-aura" />
      <div className="hero-portrait-frame">
        <picture>
          <source
            type="image/avif"
            srcSet={`${base}/minhafoto-900.avif 900w, ${base}/minhafoto-1400.avif 1400w`}
            sizes="(max-width: 767px) 100vw, 60vw"
          />
          <source
            type="image/webp"
            srcSet={`${base}/minhafoto-900.webp 900w, ${base}/minhafoto-1400.webp 1400w`}
            sizes="(max-width: 767px) 100vw, 60vw"
          />
          <img
            src={`${base}/minhafoto-900.jpg`}
            srcSet={`${base}/minhafoto-900.jpg 900w, ${base}/minhafoto-1400.jpg 1400w`}
            sizes="(max-width: 767px) 100vw, 60vw"
            width="900"
            height="1205"
            alt=""
            fetchPriority="high"
            decoding="async"
            draggable="false"
          />
        </picture>
      </div>
      <div className="hero-portrait-veil" />
      <div className="hero-portrait-caption">
        <span className="hero-portrait-dot" />
        Celantunes — CTO sob Demanda · ARCA Intelligence
      </div>
    </div>
  );
};

// --- Indicador de progresso de leitura em Ouro Champanhe ---
const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4
      }
    });
    return () => {
      tween.scrollTrigger && tween.scrollTrigger.kill();
      tween.kill();
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#C8A76B] via-[#F4EFEA] to-[#C8A76B] shadow-[0_0_12px_rgba(200,167,107,0.65)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

// --- Componente de Menu e Navegação com Nova Logo ARCA INTELLIGENCE ---
const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const menuWasOpen = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      menuWasOpen.current = true;
      const firstLink = drawerRef.current && drawerRef.current.querySelector('a, button');
      if (firstLink) firstLink.focus();
    } else if (menuWasOpen.current) {
      menuWasOpen.current = false;
      if (menuButtonRef.current) menuButtonRef.current.focus();
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
    <header 
      className={`fixed left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 rounded-full transition-all duration-500 ${
        scrolled 
          ? 'top-4 glass-pill py-3 px-6 shadow-2xl shadow-black/40 border border-[#C8A76B]/30' 
          : 'top-6 py-4 px-6 bg-transparent border border-transparent'
      }`}
    >
      <div className="flex justify-between items-center">
        {/* Nova Identidade: ARCA INTELLIGENCE */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-[#C8A76B]/40 shadow-lg shadow-black/40 shrink-0 bg-[#0F252A]">
            <img
              src={`${process.env.PUBLIC_URL}/logo-arca.jpg`}
              alt="ARCA Intelligence"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-display text-base sm:text-lg font-extrabold tracking-wider leading-none text-[#F4EFEA]">
              ARCA <span className="text-[#C8A76B]">INTELLIGENCE</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#CBD5D4]/70 uppercase leading-tight mt-0.5">
              CTO sob Demanda // Celantunes
            </span>
          </div>
        </a>
        
        <nav className="hidden lg:flex space-x-6 items-center text-sm font-medium">
          <a href="#diagnostico" className="text-[#CBD5D4] hover:text-[#F4EFEA] transition-colors nav-link-underline whitespace-nowrap">Diagnóstico</a>
          <a href="#pilares" className="text-[#CBD5D4] hover:text-[#F4EFEA] transition-colors nav-link-underline whitespace-nowrap">Pilares Técnicos</a>
          <a href="#metodologia" className="text-[#CBD5D4] hover:text-[#F4EFEA] transition-colors nav-link-underline whitespace-nowrap">Metodologia</a>
          <a href="#diferenciais" className="text-[#CBD5D4] hover:text-[#F4EFEA] transition-colors nav-link-underline whitespace-nowrap">Diferenciais</a>
          <a href={PARTNERS_HREF} className="text-[#CBD5D4] hover:text-[#F4EFEA] transition-colors nav-link-underline whitespace-nowrap">Parceiros</a>
          <a 
            href="#contato" 
            className="bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] text-[#0F252A] font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#C8A76B]/25 text-xs uppercase tracking-wider whitespace-nowrap"
          >
            Sessão Estratégica
          </a>
        </nav>
        
        <button 
          ref={menuButtonRef}
          onClick={toggleMobileMenu} 
          className="lg:hidden text-[#F4EFEA] hover:text-[#C8A76B] transition-colors"
          aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" ref={drawerRef} className="absolute top-16 left-0 right-0 glass-panel rounded-3xl p-6 mt-2 border border-[#C8A76B]/30 flex flex-col gap-4 text-center lg:hidden animate-float-slow bg-[#0F252A]/95">
          <a href="#diagnostico" onClick={closeMobileMenu} className="py-2 text-[#CBD5D4] hover:text-[#F4EFEA] hover:bg-[#1B3B42]/50 rounded-2xl transition-all">Diagnóstico</a>
          <a href="#pilares" onClick={closeMobileMenu} className="py-2 text-[#CBD5D4] hover:text-[#F4EFEA] hover:bg-[#1B3B42]/50 rounded-2xl transition-all">Pilares Técnicos</a>
          <a href="#metodologia" onClick={closeMobileMenu} className="py-2 text-[#CBD5D4] hover:text-[#F4EFEA] hover:bg-[#1B3B42]/50 rounded-2xl transition-all">Metodologia</a>
          <a href="#diferenciais" onClick={closeMobileMenu} className="py-2 text-[#CBD5D4] hover:text-[#F4EFEA] hover:bg-[#1B3B42]/50 rounded-2xl transition-all">Diferenciais</a>
          <a href={PARTNERS_HREF} onClick={closeMobileMenu} className="py-2 text-[#CBD5D4] hover:text-[#F4EFEA] hover:bg-[#1B3B42]/50 rounded-2xl transition-all">Parceiros</a>
          <a 
            href="#contato" 
            onClick={closeMobileMenu} 
            className="bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] text-[#0F252A] font-extrabold py-3 rounded-2xl mt-2 block transition-all shadow-lg shadow-[#C8A76B]/20"
          >
            Sessão Estratégica
          </a>
        </div>
      )}
    </header>

    {/* Overlay do menu mobile */}
    {isMobileMenuOpen && (
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={closeMobileMenu}
        tabIndex={-1}
        className="fixed inset-0 z-40 cursor-default bg-[#0F252A]/80 backdrop-blur-sm lg:hidden"
      />
    )}
    </>
  );
};

// --- Hero Section ---
const Hero = () => (
  <section id="inicio" className="hero-section relative flex items-center pt-32 pb-20 md:pt-40 md:pb-24 md:min-h-[100svh] overflow-hidden bg-[#0F252A]">
    <HeroPortrait />
    <GridBackground />
    <GlowingBlob className="top-12 -left-36" color="#1B3B42" />
    <GlowingBlob className="bottom-0 right-12" color="#C8A76B" />
    
    <div className="container mx-auto px-6 relative z-10 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Lado Esquerdo: Conteúdo Estratégico */}
        <div className="lg:col-span-7 text-left space-y-6 hero-text-anim">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C8A76B]/10 border border-[#C8A76B]/30 text-[#C8A76B] text-xs font-semibold tracking-wider uppercase font-mono backdrop-blur-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8A76B]" />
            Liderança Técnica & Arquitetura Independente
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F4EFEA] leading-[1.1] tracking-tight">
            Sua operação cresce — sua tecnologia deveria <br />
            <span className="text-gradient-gold">acompanhar, não travar o caixa</span>
          </h1>
          
          <p className="text-[#CBD5D4] text-base sm:text-lg md:text-xl max-w-xl leading-relaxed font-light">
            Atuo ao lado dos sócios como seu <strong className="text-[#F4EFEA] font-medium">CTO sob Demanda na ARCA Intelligence</strong>. 
            Organizo processos antes de qualquer compra, integro seus sistemas atuais para reduzir retrabalho manual, estruturo atendimento com IA e conduzo fornecedores com foco exclusivo no retorno do seu negócio.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#contato" 
              data-magnetic
              className="magnetic-cta bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] text-[#0F252A] font-extrabold py-4 px-6 sm:px-8 rounded-full text-sm sm:text-base transition-all duration-300 inline-flex items-center justify-center gap-2 group shadow-xl shadow-[#C8A76B]/20 hover:shadow-[#C8A76B]/35"
            >
              Solicitar Diagnóstico Estratégico
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a 
              href="#pilares" 
              data-magnetic
              className="magnetic-cta glass-panel hover:bg-[#1B3B42]/50 border border-[#C8A76B]/30 text-[#F4EFEA] font-semibold py-4 px-6 sm:px-8 rounded-full text-sm sm:text-base inline-flex items-center justify-center transition-colors duration-300"
            >
              Ver Como Funciona
            </a>
          </div>
          
          <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#CBD5D4] font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A76B]" /> Independência total (sem comissões)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#DFCA9B]" /> Foco em operações em crescimento
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#F4EFEA]" /> Direção técnica de ponta a ponta
            </span>
          </div>
        </div>

        {/* Lado Direito: Visual 3D Isométrico */}
        <div className="lg:col-span-5 flex justify-center items-center hero-visual-anim lg:pt-32">
          <div className="hero-visual-offset">
            <IsometricVisual />
          </div>
        </div>
      </div>
    </div>

    {/* Indicador de scroll */}
    <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#CBD5D4]/70 z-10">
      <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#C8A76B]">Scroll</span>
      <span className="scroll-cue" />
    </div>
  </section>
);

// --- Diagnóstico Crítico: Auditoria do Problema vs Solução ---
const DiagnosticAudit = () => {
  const problems = [
    {
      badTitle: "Automatizar o Caos Operacional",
      badDesc: "Comprar sistemas caros sobre processos confusos só acelera o retrabalho e o desperdício.",
      solutionTitle: "Organização Antes da Ferramenta",
      solutionDesc: "Mapeamento dos gargalos reais, simplificação dos fluxos e definição clara de requisitos antes de contratar qualquer software ou escrever código."
    },
    {
      badTitle: "Perda de Leads e Gargalos no Faturamento",
      badDesc: "Vendas presas em planilhas manuais, conciliação financeira feita no escuro no fim do mês e estoque fora de sintonia com a expedição.",
      solutionTitle: "Fluxo Comercial Integrado",
      solutionDesc: "Conexão direta entre canais de venda, CRM, emissão fiscal no ERP e conciliação bancária, dando visibilidade diária ao caixa e à operação."
    },
    {
      badTitle: "IA Genérica que Frustra o Cliente",
      badDesc: "Chatbots que inventam respostas, geram atrito no atendimento e não conseguem consultar os dados reais da empresa.",
      solutionTitle: "Atendimento com IA Sob Controle",
      solutionDesc: "Agentes treinados exclusivamente na base da sua empresa, conectados aos pedidos do seu ERP e com passagem rápida para sua equipe humana."
    },
    {
      badTitle: "Venda Casada e Dependência de Fornecedores",
      badDesc: "Integradores e consultorias que indicam ferramentas com base em comissões próprias, prendendo sua empresa a contratos caros e difíceis de trocar.",
      solutionTitle: "Seleção Independente de Fornecedores",
      solutionDesc: "Condução técnica imparcial da concorrência, auditoria de contratos e fiscalização de entregas defendendo apenas o caixa da sua empresa."
    }
  ];

  return (
    <section id="diagnostico" className="py-24 md:py-32 relative overflow-hidden bg-[#142F35]/35 border-y border-[#C8A76B]/20">
      <GridBackground />
      <GlowingBlob className="top-1/2 left-0 -translate-y-1/2" color="#1B3B42" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4 section-header">
          <span className="text-[#C8A76B] uppercase tracking-widest text-xs font-extrabold font-mono">DIAGNÓSTICO E GOVERNANÇA</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#F4EFEA] tracking-tight">
            O Maior Risco Não É a Falta de Software, É a <span className="text-gradient-gold">Falta de Arquitetura</span>
          </h2>
          <p className="text-[#CBD5D4] max-w-2xl mx-auto text-base font-light leading-relaxed">
            Você já reparou que, quando uma empresa compra um sistema novo sobre processos desorganizados, o retrabalho não some — ele apenas fica mais caro? Se a base não está desenhada antes da contratação, cada ferramenta nova vira mais uma planilha paralela. Veja o que muda quando há direção técnica antes da execução:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((item, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-8 rounded-3xl border border-[#C8A76B]/20 flex flex-col justify-between hover:border-[#C8A76B]/50 transition-all duration-300 bg-[#0F252A]/80"
            >
              {/* O Risco Comum */}
              <div className="mb-6 pb-6 border-b border-[#C8A76B]/15">
                <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase font-bold tracking-wider mb-2">
                  <X className="w-4 h-4 text-rose-400" />
                  O Risco Tradicional do Mercado
                </div>
                <h4 className="text-lg font-bold text-[#F4EFEA] mb-2">{item.badTitle}</h4>
                <p className="text-[#CBD5D4] text-sm leading-relaxed">{item.badDesc}</p>
              </div>

              {/* A Solução do CTO sob Demanda */}
              <div>
                <div className="flex items-center gap-2 text-[#C8A76B] font-mono text-xs uppercase font-bold tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A76B]" />
                  Nossa Abordagem Estratégica
                </div>
                <h4 className="text-lg font-bold text-[#DFCA9B] mb-2">{item.solutionTitle}</h4>
                <p className="text-[#F4EFEA]/90 text-sm leading-relaxed">{item.solutionDesc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-sm text-[#CBD5D4] font-light">
            Reconheceu algum desses gargalos na sua operação?
          </p>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/40 bg-[#0F252A]/80 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#DFCA9B] transition-all hover:bg-[#C8A76B] hover:text-[#0F252A]"
          >
            Conversar sobre o meu cenário
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

// --- Bento Grid de Pilares Técnicos ---
const Services = () => (
  <section id="pilares" className="py-24 md:py-32 relative overflow-hidden bg-[#0F252A]">
    <GridBackground />
    <GlowingBlob className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" color="#1B3B42" />
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-20 space-y-4 section-header">
        <span className="text-[#C8A76B] uppercase tracking-widest text-xs font-extrabold font-mono">PILARES DE ATUAÇÃO</span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#F4EFEA] tracking-tight">Engenharia de Soluções com Foco em ROI</h2>
        <p className="text-[#CBD5D4] max-w-xl mx-auto text-base font-light">
          Da evolução dos sistemas que você já usa até agentes de IA conectados à sua rotina comercial — em linguagem de negócio.
        </p>
      </div>
      
      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Card 1: Modernização dos Sistemas Atuais (8 cols) */}
        <div className="bento-card md:col-span-8 glass-panel rounded-3xl p-8 border border-[#C8A76B]/20 flex flex-col justify-between tilting-card-wrapper min-h-[380px] bg-[#142F35]/45">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="bg-[#C8A76B]/10 w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C8A76B]/30 text-[#C8A76B]">
                <GitBranch className="w-6 h-6" />
              </div>
              <span className="bg-[#1B3B42] border border-[#C8A76B]/30 text-[#DFCA9B] text-[11px] font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                Preservação de Ativos
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[#F4EFEA] mb-3">Modernização dos Sistemas Atuais &amp; Automação Comercial</h3>
            <p className="text-[#CBD5D4] text-sm leading-relaxed max-w-xl">
              Você não precisa paralisar a empresa nem descartar o ERP que já sustenta seu fiscal para ganhar agilidade comercial. Construímos pontes seguras de integração entre o que você já usa hoje, seu CRM e sua logística: o pedido entra, o estoque atualiza e o financeiro enxerga em tempo real, preservando o investimento já feito.
            </p>
            
            {/* Visual Flow Mockup */}
            <div className="mt-6 p-4 rounded-2xl bg-[#0F252A]/90 border border-[#C8A76B]/25 font-mono text-[10px] sm:text-[11px]">
              <div className="flex justify-between items-center text-[#CBD5D4] mb-3 border-b border-[#C8A76B]/20 pb-2">
                <span>EVOLUÇÃO GRADUAL DA OPERAÇÃO</span>
                <span className="text-[#C8A76B] flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A76B] animate-pulse"></span>
                  OPERAÇÃO CONTÍNUA
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#1B3B42]/50 p-3 rounded-xl border border-[#C8A76B]/20">
                  <span className="text-[#DFCA9B] font-bold block mb-1">1. Sistemas Atuais</span>
                  <p className="text-[#CBD5D4] text-[10px]">Seu ERP, dados fiscais e histórico preservados sem interrupções.</p>
                </div>
                <div className="bg-[#C8A76B]/15 p-3 rounded-xl border border-[#C8A76B]/35">
                  <span className="text-[#C8A76B] font-bold block mb-1">2. Camada de Integração</span>
                  <p className="text-[#F4EFEA] text-[10px]">Regras de negócio, validações e troca automática de dados.</p>
                </div>
                <div className="bg-[#1B3B42]/50 p-3 rounded-xl border border-[#C8A76B]/20">
                  <span className="text-[#F4EFEA] font-bold block mb-1">3. Vendas &amp; Atendimento</span>
                  <p className="text-[#CBD5D4] text-[10px]">CRM atualizado, pedidos automáticos e rastreio em tempo real.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-[#C8A76B]/20 pt-4 flex justify-between items-center text-[11px] text-[#CBD5D4] font-mono">
            <span>APIS · MIDDLEWARE · INTEGRAÇÃO CONTÍNUA</span>
            <span className="text-[#C8A76B] font-bold">EVOLUÇÃO SEGURA</span>
          </div>
        </div>

        {/* Card 2: Atendimento com IA Transacional (4 cols) */}
        <div className="bento-card md:col-span-4 glass-panel rounded-3xl p-8 border border-[#C8A76B]/20 flex flex-col justify-between tilting-card-wrapper min-h-[380px] bg-[#142F35]/45">
          <div>
            <div className="bg-[#C8A76B]/10 w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C8A76B]/30 text-[#C8A76B] mb-6">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#F4EFEA] mb-3">Atendimento Automatizado com IA</h3>
            <p className="text-[#CBD5D4] text-sm leading-relaxed">
              Agentes de IA treinados apenas com as regras e documentos da sua empresa. O sistema consulta pedidos, políticas e estoque direto no seu ERP, responde no WhatsApp ou site e aciona sua equipe humana sempre que o caso exige decisão.
            </p>
            
            <div className="mt-6 p-3 rounded-2xl bg-[#0F252A]/90 border border-[#C8A76B]/25 font-mono text-[11px] space-y-2">
              <div className="flex items-center justify-between text-[#CBD5D4]">
                <span>Base de Conhecimento:</span>
                <span className="text-[#C8A76B] font-bold">Restrita à Empresa</span>
              </div>
              <div className="flex items-center justify-between text-[#CBD5D4]">
                <span>Consulta no ERP:</span>
                <span className="text-[#DFCA9B] font-bold">Em Tempo Real</span>
              </div>
              <div className="flex items-center justify-between text-[#CBD5D4]">
                <span>Passagem para Humano:</span>
                <span className="text-[#F4EFEA] font-bold">Rápida e Assistida</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-[#C8A76B]/20 pt-4">
            <span className="text-[11px] text-[#CBD5D4] font-mono tracking-wider">RAG PRIVADO // AGENTES TRANSACIONAIS</span>
          </div>
        </div>

        {/* Card 3: Seleção Imparcial de Fornecedores & RFP (4 cols) */}
        <div className="bento-card md:col-span-4 glass-panel rounded-3xl p-8 border border-[#C8A76B]/20 flex flex-col justify-between tilting-card-wrapper min-h-[380px] bg-[#142F35]/45">
          <div>
            <div className="bg-[#C8A76B]/10 w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C8A76B]/30 text-[#C8A76B] mb-6">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#F4EFEA] mb-3">Auditoria &amp; Seleção de Fornecedores</h3>
            <p className="text-[#CBD5D4] text-sm leading-relaxed">
              Apoio 100% independente na escolha de ERPs, CRMs, plataformas de BI e empresas de desenvolvimento. Estruturamos o escopo de cotação, comparamos o custo total em 3 anos, revisamos contratos e cobramos o cronograma técnico.
            </p>
            
            <div className="mt-6 p-3 rounded-2xl bg-[#0F252A]/90 border border-[#C8A76B]/25 font-mono text-[11px] space-y-1.5">
              <div className="flex items-center gap-2 text-[#C8A76B]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Independência total (sem comissões)
              </div>
              <div className="flex items-center gap-2 text-[#DFCA9B]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Análise de custo total em 3 anos
              </div>
              <div className="flex items-center gap-2 text-[#F4EFEA]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Fiscalização técnica de entregas
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-[#C8A76B]/20 pt-4">
            <span className="text-[11px] text-[#CBD5D4] font-mono tracking-wider">RFP · SCORECARD · GOVERNANÇA CONTRATUAL</span>
          </div>
        </div>

        {/* Card 4: Inteligência Financeira e Decisão Executiva (8 cols) */}
        <div className="bento-card md:col-span-8 glass-panel rounded-3xl p-8 border border-[#C8A76B]/20 flex flex-col justify-between tilting-card-wrapper min-h-[380px] bg-[#142F35]/45">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="bg-[#C8A76B]/10 w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C8A76B]/30 text-[#C8A76B]">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="bg-[#1B3B42] border border-[#C8A76B]/30 text-[#DFCA9B] text-[11px] font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                Visibilidade Executiva
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[#F4EFEA] mb-3">Cockpit Executivo &amp; Conciliação em Tempo Real</h3>
            <p className="text-[#CBD5D4] text-sm leading-relaxed max-w-xl">
              Fim das discussões de diretoria sobre quem tem a &ldquo;planilha correta&rdquo;. Consolidamos dados bancários, fiscais e operacionais em uma única fonte confiável para você acompanhar DRE gerencial, margens e indicadores no dia a dia.
            </p>
            
            {/* KPI Mockup */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
              <div className="bg-[#0F252A]/90 p-3 rounded-2xl border border-[#C8A76B]/20">
                <span className="text-[10px] text-[#CBD5D4] block">DRE Gerencial</span>
                <span className="text-sm font-bold text-[#C8A76B]">Atualizado</span>
              </div>
              <div className="bg-[#0F252A]/90 p-3 rounded-2xl border border-[#C8A76B]/20">
                <span className="text-[10px] text-[#CBD5D4] block">Conciliação</span>
                <span className="text-sm font-bold text-[#DFCA9B]">Diária</span>
              </div>
              <div className="bg-[#0F252A]/90 p-3 rounded-2xl border border-[#C8A76B]/20">
                <span className="text-[10px] text-[#CBD5D4] block">Margem &amp; Caixa</span>
                <span className="text-sm font-bold text-[#F4EFEA]">Integrados</span>
              </div>
              <div className="bg-[#0F252A]/90 p-3 rounded-2xl border border-[#C8A76B]/20">
                <span className="text-[10px] text-[#CBD5D4] block">Fonte de Dados</span>
                <span className="text-sm font-bold text-[#C8A76B]">Única e Auditável</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-[#C8A76B]/20 pt-4 flex justify-between items-center text-[11px] text-[#CBD5D4] font-mono">
            <span>POWER BI // DATA WAREHOUSE // GOVERNANÇA DE DADOS</span>
            <span className="text-[#C8A76B] font-bold">FONTE ÚNICA DA VERDADE</span>
          </div>
        </div>

      </div>
    </div>
  </section>
);

// --- Metodologia de Trabalho em 4 Fases ---
const Methodology = () => {
  const phases = [
    {
      num: '01',
      title: 'Diagnóstico & Organização',
      desc: 'Mapeamento dos fluxos atuais, gargalos ocultos e custos de tecnologia. Enxugamos processos redundantes antes de qualquer nova contratação.'
    },
    {
      num: '02',
      title: 'Arquitetura & Plano Diretor',
      desc: 'Desenho do mapa técnico para sustentar o crescimento: integrações com seus sistemas atuais, automação comercial, segurança e uso prático de IA.'
    },
    {
      num: '03',
      title: 'Cotação & Seleção Independente',
      desc: 'Condução técnica da concorrência entre fornecedores e integradores com critérios objetivos, protegendo contratos e o custo total em 3 anos.'
    },
    {
      num: '04',
      title: 'Acompanhamento de Implantação',
      desc: 'Fiscalização de terceiros, validação de cada etapa entregue, testes com sua equipe e garantia de que o projeto entre no ar gerando resultado.'
    }
  ];

  return (
    <section id="metodologia" className="py-24 md:py-32 relative overflow-hidden bg-[#142F35]/25 border-t border-[#C8A76B]/20">
      <GlowingBlob className="-top-36 -right-36" color="#1B3B42" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Lado Esquerdo */}
          <div className="lg:col-span-5 space-y-6 section-header">
            <span className="text-[#C8A76B] uppercase tracking-widest text-xs font-extrabold font-mono">NOSSA METODOLOGIA</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#F4EFEA] tracking-tight leading-[1.1]">
              Governança em <br />
              <span className="text-gradient-gold">4 Fases Estratégicas</span>
            </h2>
            <p className="text-[#CBD5D4] text-base md:text-lg leading-relaxed font-light">
              Não atuo como uma fábrica de software que lucra vendendo horas de código; atuo como sua liderança técnica para garantir que cada investimento em tecnologia apareça no resultado da empresa.
            </p>
            
            <div className="pt-4">
              <div className="p-6 rounded-3xl glass-panel border border-[#C8A76B]/30 space-y-3 bg-[#0F252A]/80">
                <span className="text-xs font-mono text-[#C8A76B] uppercase tracking-wider block font-semibold">Quem Lidera a Arquitetura</span>
                <div className="flex items-start gap-4">
                  <div className="shrink-0 relative">
                    <img
                      src={`${process.env.PUBLIC_URL}/minhafoto-avatar.webp`}
                      alt="Celantunes — CTO sob Demanda na ARCA Intelligence"
                      width="48"
                      height="48"
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-2xl border border-[#C8A76B]/40 object-cover"
                    />
                    <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#C8A76B] border-2 border-[#0F252A]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#F4EFEA]">Celantunes — CTO sob Demanda</p>
                    <p className="text-[#CBD5D4] text-xs leading-relaxed">
                      Liderança técnica sênior sem o custo fixo de um executivo em tempo integral. Trabalho diretamente com os sócios e diretores para transformar a TI em alavanca previsível de margem e escala — com independência total e conversa direta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Lado Direito: Fases */}
          <div className="lg:col-span-7 space-y-6">
            {phases.map((phase, idx) => (
              <div 
                key={idx} 
                className="about-item glass-panel border border-[#C8A76B]/20 p-6 md:p-8 rounded-3xl flex gap-6 items-start hover:border-[#C8A76B]/50 transition-all duration-300 group bg-[#0F252A]/70"
              >
                <span className="text-3xl md:text-4xl font-extrabold text-gradient-gold font-mono opacity-70 group-hover:opacity-100 transition-opacity">
                  {phase.num}
                </span>
                <div className="space-y-1.5">
                  <h4 className="text-xl font-bold text-[#F4EFEA]">{phase.title}</h4>
                  <p className="text-[#CBD5D4] text-sm leading-relaxed font-light">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-sm text-[#CBD5D4] font-light">
            Quer entender em qual dessas fases sua empresa precisa destravar primeiro?
          </p>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/40 bg-[#0F252A]/80 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#DFCA9B] transition-all hover:bg-[#C8A76B] hover:text-[#0F252A]"
          >
            Mapear meu próximo passo
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

// --- Valores e Diferenciais Consultivos ---
const ValueCard = ({ title, icon, description }) => (
  <div className="value-card glass-panel p-8 rounded-3xl border border-[#C8A76B]/20 hover:border-[#C8A76B]/50 transition-all duration-500 flex flex-col justify-between tilting-card-wrapper group bg-[#142F35]/40">
    <div>
      <div className="bg-[#0F252A] w-12 h-12 rounded-2xl flex items-center justify-center border border-[#C8A76B]/25 text-[#CBD5D4] mb-6 group-hover:text-[#C8A76B] transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-[#F4EFEA] mb-2">{title}</h3>
      <p className="text-[#CBD5D4] text-xs leading-relaxed font-light">{description}</p>
    </div>
  </div>
);

const Differentials = () => {
  const diffsData = [
    {
      title: "Independência Total",
      icon: <Scale className="w-5 h-5 text-[#C8A76B]" />,
      description: "Nossa receita vem apenas da consultoria — nunca de licenças ou comissões de terceiros. Cada recomendação serve exclusivamente ao resultado da sua empresa."
    },
    {
      title: "Foco Real em Retorno (ROI)",
      icon: <TrendingUp className="w-5 h-5 text-[#DFCA9B]" />,
      description: "Tecnologia só entra no plano quando reduz custo operacional, libera sua equipe do retrabalho ou sustenta mais vendas no DRE."
    },
    {
      title: "Rigor Técnico com Fornecedores",
      icon: <ShieldCheck className="w-5 h-5 text-[#C8A76B]" />,
      description: "Cobramos prazos, qualidade de entrega e segurança de igual para igual com as equipes técnicas, impedindo que terceiros 'enrolem' a sua diretoria."
    },
    {
      title: "Tradução Executiva",
      icon: <FileText className="w-5 h-5 text-[#DFCA9B]" />,
      description: "Conversamos em linguagem de negócio com os sócios e traduzimos cada decisão em especificações precisas para os desenvolvedores executarem."
    },
    {
      title: "Evolução com a Operação Rodando",
      icon: <GitBranch className="w-5 h-5 text-[#C8A76B]" />,
      description: "Respeitamos o que já funciona hoje. Construímos automações e integrações em etapas seguras, preservando o ritmo diário da empresa."
    }
  ];

  return (
    <section id="diferenciais" className="py-24 md:py-32 relative overflow-hidden bg-[#0F252A] border-t border-[#C8A76B]/20">
      <GlowingBlob className="bottom-0 left-0" color="#1B3B42" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4 section-header">
          <span className="text-[#C8A76B] uppercase tracking-widest text-xs font-extrabold font-mono">POR QUE A ARCA INTELLIGENCE</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#F4EFEA] tracking-tight">Postura de Liderança, Não de Venda</h2>
          <p className="text-[#CBD5D4] max-w-xl mx-auto text-base font-light">
            Como seu conselheiro técnico, assumo a responsabilidade pela coerência técnica e financeira das decisões de tecnologia da sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diffsData.map((val, idx) => (
            <ValueCard 
              key={idx}
              title={val.title}
              icon={val.icon}
              description={val.description}
            />
          ))}
          
          <div className="glass-panel p-8 rounded-3xl border border-[#C8A76B]/30 flex flex-col justify-center items-center text-center animate-pulse-border bg-[#142F35]/50">
            <span className="text-[#C8A76B] text-xs font-mono uppercase tracking-widest mb-3">Defesa do Seu Capital</span>
            <p className="text-[#CBD5D4] italic text-xs leading-relaxed max-w-[230px]">
              Evitamos contratações equivocadas de software que costumam consumir meses de orçamento e energia do time antes de entregar valor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Formulário de Contato / Solicitação de Diagnóstico ---
const countryCodes = [
  { code: '+55', country: 'BR' }, { code: '+1', country: 'US' }, { code: '+44', country: 'GB' },
  { code: '+351', country: 'PT' }, { code: '+49', country: 'DE' }, { code: '+33', country: 'FR' },
  { code: '+39', country: 'IT' }, { code: '+81', country: 'JP' }, { code: '+86', country: 'CN' }
];

const WEBHOOK_URL =
  process.env.REACT_APP_CONTACT_WEBHOOK_URL ||
  'https://webhook.celantunestecnologia.net/webhook/celantunes-contato';
const RATE_LIMIT_KEY = 'celantunes.contact.last.v1';
const RATE_LIMIT_MS = 60000;
const MIN_FILL_MS = 3000;

const Contact = ({ onOpenPrivacy }) => {
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryCode, setCountryCode] = useState('+55');
  const [whatsapp, setWhatsapp] = useState('');
  const [companySize, setCompanySize] = useState('PME em Expansão');
  const [primaryNeed, setPrimaryNeed] = useState('Processos Desorganizados & Governança de TI');
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const formStartedAt = useRef(Date.now());
  const feedbackTimer = useRef(null);

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  const handleWhatsappChange = (e) => {
    let digits = e.target.value.replace(/\D/g, '');
    digits = digits.slice(0, 11);

    if (digits.length === 0) {
      setWhatsapp('');
      return;
    }
    
    let formatted = '';
    const ddd = digits.slice(0, 2);
    const firstPart = digits.slice(2, 7);
    const secondPart = digits.slice(7, 11);

    if (ddd) formatted += `(${ddd}`;
    if (digits.length >= 3) formatted += `) ${firstPart}`;
    else if (digits.length === 2) formatted += `)`;
    if (secondPart) formatted += `-${secondPart}`;
    
    setWhatsapp(formatted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());

    const showFeedback = (message, type, autoClear = false) => {
      clearTimeout(feedbackTimer.current);
      setFeedback({ message, type });
      if (autoClear) {
        feedbackTimer.current = setTimeout(() => setFeedback({ message: '', type: '' }), 9000);
      }
    };

    if (raw.website) {
      showFeedback(
        'Solicitação recebida com sucesso! Analisaremos seu perfil para a sessão de diagnóstico estratégico.',
        'success',
        true
      );
      return;
    }

    if (Date.now() - formStartedAt.current < MIN_FILL_MS) {
      showFeedback('Envio muito rápido. Revise os dados e clique novamente.', 'error');
      return;
    }

    let lastSent = 0;
    try {
      lastSent = Number(window.localStorage.getItem(RATE_LIMIT_KEY)) || 0;
    } catch (error) {
      lastSent = 0;
    }
    if (Date.now() - lastSent < RATE_LIMIT_MS) {
      const wait = Math.ceil((RATE_LIMIT_MS - (Date.now() - lastSent)) / 1000);
      showFeedback(
        `Você já enviou uma solicitação há pouco. Aguarde ${wait}s ou fale direto no WhatsApp.`,
        'error'
      );
      return;
    }

    const clean = (value, max) => String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
    const name = clean(raw.name, 120);
    const company = clean(raw.company, 120);
    const email = clean(raw.email, 160);
    const message = String(raw.message == null ? '' : raw.message).trim().slice(0, 2000);
    const phoneDigits = whatsapp.replace(/\D/g, '');

    if (!name || !company || !email || !message || phoneDigits.length < 10) {
      showFeedback('Preencha nome, empresa, e-mail, WhatsApp e a descrição do momento atual.', 'error');
      return;
    }
    if (!privacyChecked) {
      showFeedback('Para enviar, é necessário autorizar o contato conforme a Política de Privacidade.', 'error');
      return;
    }

    setIsSubmitting(true);
    clearTimeout(feedbackTimer.current);
    setFeedback({ message: '', type: '' });

    const data = {
      name,
      company,
      email,
      whatsapp: `${countryCode} ${whatsapp}`,
      company_size: companySize,
      primary_need: primaryNeed,
      message,
      lead_source: 'Diagnóstico CTO sob Demanda (ARCA Intelligence)',
      lgpd_consent: true,
      consent_at: new Date().toISOString()
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      });

      let result = null;
      try {
        result = await response.json();
      } catch (parseError) {
        result = null;
      }

      if (!response.ok || !result || result.success !== true || result.saved !== true) {
        throw new Error(result?.message || `Webhook respondeu com status ${response.status}`);
      }

      showFeedback(
        'Dados salvos com sucesso! Analisaremos seu perfil para a sessão de diagnóstico estratégico.',
        'success',
        true
      );
      form.reset();
      setWhatsapp('');
      setCountryCode('+55');
      setCompanySize('PME em Expansão');
      setPrimaryNeed('Processos Desorganizados & Governança de TI');
      setPrivacyChecked(false);
      formStartedAt.current = Date.now();

      try {
        window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch (error) {
        // Sem armazenamento disponível
      }
      trackEvent('generate_lead', { form: 'diagnostico' });
    } catch (error) {
      console.error('Erro no envio do formulário:', error);
      if (error.name === 'AbortError') {
        showFeedback('O envio demorou mais que o esperado. Tente novamente ou fale direto no WhatsApp.', 'error');
      } else {
        showFeedback('Não foi possível enviar agora. Seus dados continuam no formulário — tente novamente ou fale direto no WhatsApp.', 'error');
      }
    } finally {
      clearTimeout(timeout);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="py-24 md:py-32 relative overflow-hidden bg-[#142F35]/30 border-t border-[#C8A76B]/20">
      <GlowingBlob className="top-12 -left-36" color="#1B3B42" />
      <GlowingBlob className="bottom-0 right-12" color="#C8A76B" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Lado Esquerdo: Chamada Executiva */}
          <div className="lg:col-span-5 space-y-6 text-left section-header">
            <span className="text-[#C8A76B] uppercase tracking-widest text-xs font-extrabold font-mono">DIAGNÓSTICO ESTRATÉGICO</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#F4EFEA] tracking-tight">
              Como Seria Decidir Seu Próximo Passo em TI com Total Clareza?
            </h2>
            <p className="text-[#CBD5D4] text-base leading-relaxed font-light">
              Em uma conversa objetiva de diagnóstico (45 min, confidencial e direta com o arquiteto), olhamos juntos para seus sistemas atuais, identificamos onde o retrabalho está drenando margem e definimos os primeiros passos práticos — para você decidir com segurança antes de assinar qualquer contrato.
            </p>
            
            <div className="space-y-3 pt-4 border-t border-[#C8A76B]/20 font-mono text-xs">
              <span className="text-[11px] uppercase tracking-wider text-[#C8A76B] font-bold block">Como funciona a sessão</span>
              <div className="flex items-center gap-3 text-[#CBD5D4]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#C8A76B] animate-pulse shrink-0"></div>
                45 min online e confidencial, direto com quem lidera a arquitetura
              </div>
              <div className="flex items-center gap-3 text-[#CBD5D4]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#DFCA9B] shrink-0"></div>
                Leitura prática dos seus gargalos atuais e prioridades de curto prazo
              </div>
              <div className="flex items-center gap-3 text-[#CBD5D4]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#F4EFEA] shrink-0"></div>
                Retorno claro sobre viabilidade e próximos passos, sem compromisso de contratação
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappLink('Olá! Vim pelo site da ARCA Intelligence e prefiro conversar direto sobre o diagnóstico de TI.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_whatsapp', { location: 'contact' })}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#C8A76B]/40 bg-[#1B3B42]/60 px-5 py-3 text-sm font-semibold text-[#F4EFEA] transition-colors hover:bg-[#C8A76B] hover:text-[#0F252A]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C8A76B]" />
                Falar direto no WhatsApp
                <span className="text-[#DFCA9B] font-mono text-xs">{WHATSAPP_DISPLAY}</span>
              </a>
              <p className="mt-2 text-[11px] text-[#CBD5D4]/70 font-light">
                Resposta em horário comercial. Sem formulário, se preferir.
              </p>
            </div>
          </div>
          
          {/* Lado Direito: Formulário Estratégico */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-[#C8A76B]/30 shadow-2xl relative bg-[#0F252A]/90">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Armadilha anti-spam */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="website">Não preencha este campo</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    aria-hidden="true"
                    defaultValue=""
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Seu Nome / Cargo</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      autoComplete="name"
                      className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] placeholder-gray-500 focus:outline-none text-sm" 
                      placeholder="Ex: Carlos Mendes (Diretor / Sócio)"
                      required 
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Nome da Empresa</label>
                    <input 
                      type="text" 
                      id="company" 
                      name="company" 
                      autoComplete="organization"
                      className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] placeholder-gray-500 focus:outline-none text-sm" 
                      placeholder="Sua Empresa"
                      required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">E-mail Corporativo</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      autoComplete="email"
                      inputMode="email"
                      className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] placeholder-gray-500 focus:outline-none text-sm" 
                      placeholder="diretoria@empresa.com.br"
                      required 
                      pattern="[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="whatsapp" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">WhatsApp Direto</label>
                    <div className="flex gap-2">
                      <select 
                        name="country_code" 
                        aria-label="Código do país (DDI)"
                        value={countryCode} 
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="glass-input rounded-2xl px-3 text-[#F4EFEA] focus:outline-none text-xs cursor-pointer bg-[#0F252A]"
                      >
                        {countryCodes.map(c => <option key={c.country} value={c.code} className="bg-[#0F252A]">{c.country} {c.code}</option>)}
                      </select>
                      <input 
                        type="tel" 
                        id="whatsapp" 
                        name="whatsapp_number"
                        value={whatsapp}
                        onChange={handleWhatsappChange}
                        autoComplete="tel-national"
                        inputMode="tel"
                        placeholder="(XX) XXXXX-XXXX"
                        className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] placeholder-gray-500 focus:outline-none text-sm" 
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company_size" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Porte da Empresa</label>
                    <select 
                      id="company_size"
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
                      className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
                    >
                      <option value="PME em Expansão" className="bg-[#0F252A]">PME em Expansão (10–50)</option>
                      <option value="Média Empresa" className="bg-[#0F252A]">Média Empresa (50–200)</option>
                      <option value="Grande Empresa / Corporação" className="bg-[#0F252A]">Grande Empresa (200+)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="primary_need" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Principal Gargalo / Foco</label>
                    <select 
                      id="primary_need"
                      value={primaryNeed}
                      onChange={(e) => setPrimaryNeed(e.target.value)}
                      className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
                    >
                      <option value="Processos Desorganizados & Governança de TI" className="bg-[#0F252A]">Processos &amp; Governança de TI</option>
                      <option value="Sistemas Atuais & Automação Comercial" className="bg-[#0F252A]">Sistemas Atuais &amp; Automação Comercial</option>
                      <option value="Atendimento com IA Corporativa" className="bg-[#0F252A]">Atendimento com IA Corporativa</option>
                      <option value="Seleção de Fornecedores e Contratos" className="bg-[#0F252A]">Seleção de Fornecedores e Contratos</option>
                      <option value="Dados & DRE em Tempo Real" className="bg-[#0F252A]">Dados &amp; DRE em Tempo Real</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Descreva Brevemente o Momento Atual</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="3" 
                    maxLength={2000}
                    className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] placeholder-gray-500 focus:outline-none text-sm" 
                    placeholder="Quais sistemas utilizam hoje e onde está o maior retrabalho da operação?" 
                    required
                  ></textarea>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="lgpd_consent"
                    name="lgpd_consent"
                    checked={privacyChecked}
                    onChange={(e) => setPrivacyChecked(e.target.checked)}
                    required
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border border-[#C8A76B]/40 bg-[#0F252A] accent-[#C8A76B]"
                  />
                  <label htmlFor="lgpd_consent" className="text-xs leading-relaxed text-[#CBD5D4]">
                    Autorizo o contato sobre esta solicitação e li a{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-[#C8A76B] underline underline-offset-2 hover:text-[#DFCA9B]"
                    >
                      Política de Privacidade
                    </button>
                    . Seus dados não são usados para anúncios.
                  </label>
                </div>
                
                <div className="text-center pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="w-full bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] text-[#0F252A] font-extrabold py-4 px-8 rounded-2xl text-base transition-all hover:scale-[1.01] hover:shadow-xl hover:shadow-[#C8A76B]/25 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Processando solicitação...' : 'Solicitar minha sessão de diagnóstico'}
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
              
              {feedback.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 p-4 rounded-2xl border text-center text-sm flex items-center justify-center gap-2 ${
                  feedback.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                    : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}>
                  {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  <span>{feedback.message}</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- Rodapé ---
const Footer = ({ onOpenPrivacy, onOpenConsent }) => (
  <footer className="relative overflow-hidden bg-[#0A1A1E] border-t border-[#C8A76B]/20 py-12 md:py-16">
    <div className="container mx-auto px-6 relative z-10 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Lado Esquerdo com Nova Logo */}
        <div className="text-center md:text-left space-y-2">
          <a href="#inicio" className="text-lg font-black text-[#F4EFEA] tracking-wider flex items-center justify-center md:justify-start gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#C8A76B]/40 shadow-md bg-[#0F252A] shrink-0">
              <img
                src={`${process.env.PUBLIC_URL}/logo-arca.jpg`}
                alt="ARCA Intelligence"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-display font-extrabold text-[#F4EFEA]">ARCA <span className="text-[#C8A76B]">INTELLIGENCE</span></span>
              <span className="block text-[10px] font-mono text-[#CBD5D4]/70">CELANTUNES // CTO SOB DEMANDA</span>
            </div>
          </a>
          <p className="text-xs text-[#CBD5D4]/70 font-light">&copy; {new Date().getFullYear()} CelAntunes Tecnologia Comercio LTDA. Todos os direitos reservados.</p>
        </div>

        {/* Lado Direito: contato direto e privacidade */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={PARTNERS_HREF}
            className="text-xs font-semibold text-[#C8A76B] underline-offset-4 transition-colors hover:text-[#DFCA9B] hover:underline"
          >
            Programa de parceiros
          </a>
          <a
            href={whatsappLink('Olá! Vim pelo site da ARCA Intelligence e gostaria de conversar sobre a TI da minha empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('contact_whatsapp', { location: 'footer' })}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/30 bg-[#1B3B42]/60 px-4 py-2 text-xs font-semibold text-[#F4EFEA] transition-colors hover:bg-[#C8A76B] hover:text-[#0F252A]"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#C8A76B]" />
            {WHATSAPP_DISPLAY}
          </a>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs font-medium text-[#CBD5D4] underline-offset-4 transition-colors hover:text-[#C8A76B] hover:underline"
          >
            Política de privacidade
          </button>
          <button
            type="button"
            onClick={onOpenConsent}
            className="text-xs font-medium text-[#CBD5D4] underline-offset-4 transition-colors hover:text-[#C8A76B] hover:underline"
          >
            Preferências de cookies
          </button>
        </div>

      </div>

      <div className="pt-6 border-t border-[#C8A76B]/15 text-center md:text-right">
        <span className="text-[11px] text-[#CBD5D4]/70 font-mono tracking-widest uppercase">
          GOVERNANÇA DE TI // ARQUITETURA DE SOLUÇÕES // AUTOMAÇÃO COM IA // FOCO EM ROI
        </span>
      </div>

    </div>
  </footer>
);

// --- Componente Principal ---
export default function App() {
  const scrollRef = useRef(null);
  const [route, setRoute] = useState(() => getRoute());
  const [consent, setConsent] = useState(() => readConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const isFirstRouteRender = useRef(true);

  const showConsentBanner = !consent || preferencesOpen;

  useEffect(() => {
    const syncRoute = () => setRoute(getRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const openPreferences = useCallback(() => {
    setPrivacyOpen(false);
    setPreferencesOpen(true);
  }, []);

  useEffect(() => {
    if (isFirstRouteRender.current) {
      isFirstRouteRender.current = false;
      return;
    }
    const pagePath = route === 'partners' ? '/parceiros' : '/';
    const pageTitle =
      route === 'partners'
        ? 'Programa de Parceiros | ARCA Intelligence'
        : 'ARCA Intelligence | Conselheiro Estratégico & Arquiteto de TI (CTO sob Demanda)';
    trackPageView(pagePath, pageTitle);
  }, [route]);

  useEffect(() => {
    if (!consent) return;
    if (consent.status === 'granted') {
      loadAnalytics();
    } else {
      revokeAnalytics();
    }
  }, [consent]);

  const handleConsent = (status) => {
    const saved = saveConsent(status);
    setConsent(saved);
    setPreferencesOpen(false);
    if (status === 'granted') {
      loadAnalytics();
      trackEvent('consent_analytics', { status });
    } else {
      revokeAnalytics();
    }
  };

  useEffect(() => {
    if (route !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-text-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo('.hero-visual-anim',
        { opacity: 0, scale: 0.95, rotateY: -10 },
        { opacity: 1, scale: 1, rotateY: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );

      gsap.utils.toArray('.section-header').forEach((header) => {
        gsap.fromTo(header,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

      gsap.fromTo('.bento-card',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#pilares',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.fromTo('.value-card',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#diferenciais',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.fromTo('.about-item',
        { opacity: 0, x: -35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#metodologia',
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.to('.hero-visual-anim', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, scrollRef);

    return () => ctx.revert();
  }, [route]);

  useEffect(() => {
    if (route !== 'home') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !finePointer) return;

    const cleanups = [];
    const portrait = document.querySelector('.hero-portrait-frame');

    if (portrait) {
      const portraitTween = gsap.fromTo(portrait,
        { yPercent: 2 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#inicio',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        }
      );
      cleanups.push(() => {
        portraitTween.scrollTrigger && portraitTween.scrollTrigger.kill();
        portraitTween.kill();
      });

      const portraitX = gsap.quickTo(portrait, 'x', { duration: 1.4, ease: 'power3.out' });
      const portraitY = gsap.quickTo(portrait, 'y', { duration: 1.4, ease: 'power3.out' });
      const onPointerMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        portraitX(nx * -26);
        portraitY(ny * -16);
      };
      window.addEventListener('pointermove', onPointerMove);
      cleanups.push(() => window.removeEventListener('pointermove', onPointerMove));
    }

    document.querySelectorAll('.tilting-card-wrapper').forEach((card) => {
      gsap.set(card, { transformPerspective: 900, transformOrigin: 'center center', force3D: true });
      const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.55, ease: 'power3.out' });
      const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.55, ease: 'power3.out' });
      const lift = gsap.quickTo(card, 'z', { duration: 0.55, ease: 'power3.out' });

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(2)}%`);
        rotY((px - 0.5) * 13);
        rotX((0.5 - py) * 10);
      };
      const onEnter = () => lift(22);
      const onLeave = () => {
        lift(0);
        rotX(0);
        rotY(0);
      };

      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerenter', onEnter);
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerenter', onEnter);
        card.removeEventListener('pointerleave', onLeave);
      });
    });

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * 0.16);
        yTo((e.clientY - (rect.top + rect.height / 2)) * 0.26);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [route]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const timeout = setTimeout(refresh, 800);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(timeout);
    };
  }, []);

  if (route === 'partners') {
    return (
      <div className={showConsentBanner ? 'bg-[#0F252A] pb-40 md:pb-28' : 'bg-[#0F252A]'}>
        <PartnersPage onOpenPrivacy={openPrivacy} />

        {showConsentBanner && (
          <ConsentBanner
            onAccept={() => handleConsent('granted')}
            onReject={() => handleConsent('denied')}
            onOpenPrivacy={openPrivacy}
          />
        )}

        <PrivacyModal open={privacyOpen} onClose={closePrivacy} onOpenConsent={openPreferences} />

        <WhatsAppFloat raised={showConsentBanner} location="partners" />
      </div>
    );
  }

  return (
    <div ref={scrollRef} className={`relative min-h-screen bg-[#0F252A] text-[#CBD5D4] overflow-hidden font-body selection:bg-[#C8A76B]/30 selection:text-[#F4EFEA] ${showConsentBanner ? 'pb-40 md:pb-28' : ''}`}>
      {/* Background Mesh Blobs */}
      <GlowingBlob className="top-1/4 left-1/3" color="#1B3B42" />
      <GlowingBlob className="top-2/3 right-1/4" color="#C8A76B" />

      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>

      <ScrollProgress />
      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <GoldDivider />
        <DiagnosticAudit />
        <GoldDivider />
        <Services />
        <GoldDivider />
        <Methodology />
        <GoldDivider />
        <Differentials />
        <GoldDivider />
        <Contact onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} onOpenConsent={openPreferences} />

      {showConsentBanner && (
        <ConsentBanner
          onAccept={() => handleConsent('granted')}
          onReject={() => handleConsent('denied')}
          onOpenPrivacy={openPrivacy}
        />
      )}

      <PrivacyModal open={privacyOpen} onClose={closePrivacy} onOpenConsent={openPreferences} />

      <WhatsAppFloat raised={showConsentBanner} />
    </div>
  );
}
