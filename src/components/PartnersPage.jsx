import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Boxes,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Code2,
  Handshake,
  Layers,
  Megaphone,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow
} from 'lucide-react';
import { WhatsAppIcon, whatsappLink, WHATSAPP_DISPLAY } from './WhatsApp';
import { trackEvent } from '../consent';

const PARTNER_WEBHOOK_URL =
  process.env.REACT_APP_PARTNERS_WEBHOOK_URL ||
  'https://webhook.celantunestecnologia.net/webhook/celantunes-parceria';

const RATE_LIMIT_KEY = 'celantunes.partners.last.v1';
const RATE_LIMIT_MS = 60000;
const MIN_FILL_MS = 3000;

const COUNTRY_CODES = [
  { code: '+55', country: 'BR' },
  { code: '+1', country: 'US' },
  { code: '+44', country: 'GB' },
  { code: '+351', country: 'PT' },
  { code: '+49', country: 'DE' },
  { code: '+33', country: 'FR' },
  { code: '+39', country: 'IT' },
  { code: '+81', country: 'JP' },
  { code: '+86', country: 'CN' }
];

const PROFILES = [
  {
    icon: Code2,
    title: 'Desenvolvedores e squads',
    description: 'Full-stack, mobile, integrações e APIs para tirar projetos do papel com qualidade técnica.'
  },
  {
    icon: Workflow,
    title: 'Automação e integrações',
    description: 'n8n, Make, RPA e conexões entre ERP, CRM, atendimento e canais comerciais.'
  },
  {
    icon: Megaphone,
    title: 'Marketing digital e performance',
    description: 'Tráfego pago, conteúdo, CRO e operação de canais com leitura consistente de dados.'
  },
  {
    icon: Boxes,
    title: 'Donos de SaaS e produtos',
    description: 'Plataformas que resolvem dores reais e podem ser integradas, licenciadas ou white-label.'
  },
  {
    icon: BarChart3,
    title: 'Dados, BI e IA',
    description: 'Pipelines, dashboards, automações com LLM e soluções de IA com guardrails.'
  },
  {
    icon: ServerCog,
    title: 'Infraestrutura, cloud e segurança',
    description: 'DevOps, observabilidade, backups e conformidade para operações críticas.'
  },
  {
    icon: Layers,
    title: 'Design e produto',
    description: 'UX/UI, design systems e prototipação de jornadas para produtos digitais.'
  },
  {
    icon: Sparkles,
    title: 'Outras especialidades',
    description: 'Se o seu trabalho complementa projetos de TI e negócio, cadastre-se. Avaliamos caso a caso.'
  }
];

const FLOW = [
  { title: 'Cliente', description: 'Demanda de TI e objetivos de negócio' },
  { title: 'ARCA Intelligence', description: 'Arquitetura, escopo, governança e acompanhamento', highlight: true },
  { title: 'Parceiro', description: 'Execução especializada na frente definida' }
];

const STEPS = [  {
    title: 'Cadastro',
    description: 'Você preenche o formulário com seu perfil, especialidade e principais entregas.'
  },
  {
    title: 'Curadoria',
    description: 'Analisamos aderência técnica, portfólio e forma de trabalho — sem compromisso.'
  },
  {
    title: 'Alinhamento',
    description: 'Escopo, responsabilidades, sigilo e remuneração são definidos antes de começar.'
  },
  {
    title: 'Projeto',
    description: 'Você executa com acompanhamento e um ponto de contato claro do nosso lado.'
  }
];

const EXPECTATIONS = [
  'Senioridade técnica e autonomia na execução',
  'Comunicação clara com cliente e com a coordenação',
  'Prazos e escopos realistas, sem promessas vazias',
  'Compromisso com segurança, sigilo e LGPD'
];

const BENEFITS = [
  'Projetos com contexto e escopo definidos',
  'Remuneração acordada antes da execução',
  'NDA e regras de confidencialidade quando necessário',
  'Feedback direto, sem camadas desnecessárias'
];

const FAQ = [
  {
    question: 'Preciso ter CNPJ para me cadastrar?',
    answer:
      'Não é obrigatório para começar. Empresas, MEIs e profissionais autônomos podem se cadastrar; o formato de contratação é definido conforme o projeto.'
  },
  {
    question: 'Como funciona a remuneração?',
    answer:
      'Por projeto ou escopo acordado antes do início. O cadastro não garante contratação nem volume de trabalho — cada oportunidade é avaliada e combinada separadamente.'
  },
  {
    question: 'Existe exclusividade?',
    answer:
      'Não. Cada projeto é avaliado de forma independente, com transparência sobre possíveis conflitos de interesse.'
  },
  {
    question: 'Vou atender o cliente diretamente?',
    answer:
      'Depende do modelo. Em alguns projetos você atua junto ao cliente; em outros, em white-label, sob a coordenação da ARCA Intelligence.'
  },
  {
    question: 'Quais dados vocês pedem?',
    answer:
      'Apenas dados de contato e informações profissionais para avaliar aderência. O tratamento está descrito na Política de Privacidade.'
  },
  {
    question: 'Como serei contatado?',
    answer:
      'Se houver aderência a um projeto, o contato é feito pelo WhatsApp ou e-mail informados. O cadastro não gera vínculo nem contratação automática.'
  }
];

function formatPhone(value) {
  let digits = value.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '';

  let formatted = '';
  const ddd = digits.slice(0, 2);
  const firstPart = digits.slice(2, 7);
  const secondPart = digits.slice(7, 11);

  if (ddd) formatted += `(${ddd}`;
  if (digits.length >= 3) formatted += `) ${firstPart}`;
  else if (digits.length === 2) formatted += `)`;
  if (secondPart) formatted += `-${secondPart}`;
  return formatted;
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

// --- Formulário de cadastro de parceiro ---
function PartnerForm({ onOpenPrivacy }) {
  const [feedback, setFeedback] = useState({ message: '', type: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryCode, setCountryCode] = useState('+55');
  const [phone, setPhone] = useState('');
  const [entityType, setEntityType] = useState('Empresa / agência');
  const [specialty, setSpecialty] = useState('Desenvolvimento de software');
  const [experience, setExperience] = useState('2 a 5 anos');
  const [availability, setAvailability] = useState('Projetos pontuais');
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const formStartedAt = useRef(Date.now());
  const feedbackTimer = useRef(null);

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());

    const showFeedback = (message, type, autoClear = false) => {
      clearTimeout(feedbackTimer.current);
      setFeedback({ message, type });
      if (autoClear) {
        feedbackTimer.current = setTimeout(() => setFeedback({ message: '', type: '' }), 10000);
      }
    };

    // Honeypot: campo oculto. Robôs preenchem; pessoas não veem.
    if (raw.website) {
      showFeedback(
        'Cadastro recebido! Vamos analisar seu perfil e entrar em contato em caso de aderência.',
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
        `Você já enviou um cadastro há pouco. Aguarde ${wait}s ou fale direto no WhatsApp.`,
        'error'
      );
      return;
    }

    const clean = (value, max) =>
      String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);

    const name = clean(raw.name, 120);
    const company = clean(raw.company, 120);
    const email = clean(raw.email, 160);
    const portfolio = clean(raw.portfolio_url, 300);
    const message = String(raw.message == null ? '' : raw.message).trim().slice(0, 2000);
    const phoneDigits = phone.replace(/\D/g, '');

    if (!name || !email || message.length < 40 || phoneDigits.length < 10) {
      showFeedback(
        'Preencha nome, e-mail, WhatsApp e descreva sua atuação com pelo menos 40 caracteres.',
        'error'
      );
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
      form_type: 'partner_application',
      lead_source: 'Programa de Parceiros',
      entity_type: entityType,
      name,
      company,
      email,
      whatsapp: `${countryCode} ${phone}`,
      portfolio_url: portfolio,
      specialty,
      experience,
      availability,
      message,
      lgpd_consent: true,
      consent_at: new Date().toISOString()
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(PARTNER_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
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
        'Dados salvos com sucesso! Vamos analisar seu perfil e entrar em contato em caso de aderência.',
        'success',
        true
      );
      form.reset();
      setPhone('');
      setCountryCode('+55');
      setEntityType('Empresa / agência');
      setSpecialty('Desenvolvimento de software');
      setExperience('2 a 5 anos');
      setAvailability('Projetos pontuais');
      setPrivacyChecked(false);
      formStartedAt.current = Date.now();

      try {
        window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
      } catch (error) {
        // Sem armazenamento disponível: o limite por minuto não persiste.
      }
      trackEvent('partner_application', { specialty });
    } catch (error) {
      console.error('Erro no cadastro de parceiro:', error);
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
    <form onSubmit={handleSubmit} className="space-y-5" aria-describedby="partner-form-note">
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="partner-website">Não preencha este campo</label>
        <input
          type="text"
          id="partner-website"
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
          <label htmlFor="partner-entity" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Tipo de cadastro</label>
          <select
            id="partner-entity"
            value={entityType}
            onChange={(e) => setEntityType(e.target.value)}
            className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
          >
            <option className="bg-[#0F252A]">Pessoa física (autônomo)</option>
            <option className="bg-[#0F252A]">Empresa / agência</option>
            <option className="bg-[#0F252A]">Squad / time</option>
            <option className="bg-[#0F252A]">SaaS / produto</option>
          </select>
        </div>

        <div>
          <label htmlFor="partner-name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Nome do responsável</label>
          <input
            type="text"
            id="partner-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            placeholder="Ex: Ana Souza"
            className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-company" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Empresa / marca</label>
          <input
            type="text"
            id="partner-company"
            name="company"
            autoComplete="organization"
            maxLength={120}
            placeholder="Opcional para autônomos"
            className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
          />
        </div>

        <div>
          <label htmlFor="partner-email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">E-mail</label>
          <input
            type="email"
            id="partner-email"
            name="email"
            autoComplete="email"
            inputMode="email"
            maxLength={160}
            placeholder="voce@empresa.com.br"
            pattern="[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$"
            className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-whatsapp" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">WhatsApp</label>
          <div className="flex gap-2">
            <select
              aria-label="Código do país (DDI)"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="glass-input rounded-2xl px-3 text-white focus:outline-none text-xs cursor-pointer"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.country} value={c.code} className="bg-slate-900">{c.country} {c.code}</option>
              ))}
            </select>
            <input
              type="tel"
              id="partner-whatsapp"
              name="phone"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              autoComplete="tel-national"
              inputMode="tel"
              placeholder="(XX) XXXXX-XXXX"
              className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="partner-portfolio" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Portfólio, site ou LinkedIn</label>
          <input
            type="text"
            id="partner-portfolio"
            name="portfolio_url"
            inputMode="url"
            maxLength={300}
            placeholder="https://..."
            className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-specialty" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Especialidade principal</label>
          <select
            id="partner-specialty"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
          >
            <option className="bg-[#0F252A]">Desenvolvimento de software</option>
            <option className="bg-[#0F252A]">Automação e integrações</option>
            <option className="bg-[#0F252A]">Marketing digital e performance</option>
            <option className="bg-[#0F252A]">SaaS / produto</option>
            <option className="bg-[#0F252A]">Dados, BI e IA</option>
            <option className="bg-[#0F252A]">Infraestrutura / cloud / segurança</option>
            <option className="bg-[#0F252A]">Design e produto</option>
            <option className="bg-[#0F252A]">Outra</option>
          </select>
        </div>

        <div>
          <label htmlFor="partner-experience" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Experiência</label>
          <select
            id="partner-experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
          >
            <option className="bg-[#0F252A]">Até 2 anos</option>
            <option className="bg-[#0F252A]">2 a 5 anos</option>
            <option className="bg-[#0F252A]">5 a 10 anos</option>
            <option className="bg-[#0F252A]">Mais de 10 anos</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="partner-availability" className="block text-xs font-semibold text-[#DFCA9B] uppercase tracking-wider mb-2 font-mono">Disponibilidade</label>
        <select
          id="partner-availability"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full glass-input rounded-2xl px-4 py-3 text-[#F4EFEA] focus:outline-none text-sm cursor-pointer bg-[#0F252A]"
        >
          <option className="bg-[#0F252A]">Projetos pontuais</option>
          <option className="bg-[#0F252A]">Parcial (horas por semana)</option>
          <option className="bg-[#0F252A]">Dedicação exclusiva ao projeto</option>
          <option className="bg-[#0F252A]">A definir</option>
        </select>
      </div>

      <div>
        <label htmlFor="partner-message" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-mono">Como você pode agregar</label>
        <textarea
          id="partner-message"
          name="message"
          rows="4"
          minLength={40}
          maxLength={2000}
          placeholder="Conte sua especialidade, projetos relevantes e o tipo de parceria que faz sentido."
          className="w-full glass-input rounded-2xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none text-sm"
          required
        ></textarea>
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="partner-consent"
          checked={privacyChecked}
          onChange={(e) => setPrivacyChecked(e.target.checked)}
          required
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border border-[#C8A76B]/30 bg-[#0F252A] accent-[#C8A76B]"
        />
        <label htmlFor="partner-consent" className="text-xs leading-relaxed text-[#CBD5D4]">
          Autorizo o contato sobre parcerias e li a{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="font-semibold text-[#C8A76B] underline underline-offset-2 hover:text-[#DFCA9B]"
          >
            Política de Privacidade
          </button>
          .
        </label>
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] text-[#0F252A] font-extrabold py-4 px-8 rounded-2xl text-base transition-all hover:scale-[1.01] hover:shadow-xl hover:shadow-[#C8A76B]/25 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
        >
          {isSubmitting ? 'Enviando cadastro...' : 'Enviar cadastro de parceiro'}
          <Send className="w-4 h-4" />
        </button>
        <p id="partner-form-note" className="mt-3 text-center text-[11px] text-[#CBD5D4]/70 font-light">
          Cadastro gratuito e sem compromisso. Não há garantia de contratação.
        </p>
      </div>

      {feedback.message && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 rounded-2xl border text-center text-sm flex items-center justify-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}
        >
          {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}
    </form>
  );
}

// --- Página do Programa de Parceiros ---
export default function PartnersPage({ onOpenPrivacy }) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta ? meta.getAttribute('content') : null;
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonical ? canonical.getAttribute('href') : null;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const previousOgTitle = ogTitle ? ogTitle.getAttribute('content') : null;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const previousOgDescription = ogDescription ? ogDescription.getAttribute('content') : null;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const previousOgUrl = ogUrl ? ogUrl.getAttribute('content') : null;

    const partnerTitle = 'Programa de Parceiros | ARCA Intelligence';
    const partnerDescription =
      'Cadastre seu perfil de desenvolvedor, especialista em automação, marketing digital, SaaS ou outra especialidade para futuras parcerias em projetos de clientes da ARCA Intelligence.';
    const partnerUrl = 'https://arcaintelligence.net/parceiros';

    document.title = partnerTitle;
    if (meta) meta.setAttribute('content', partnerDescription);
    if (canonical) canonical.setAttribute('href', partnerUrl);
    if (ogTitle) ogTitle.setAttribute('content', partnerTitle);
    if (ogDescription) ogDescription.setAttribute('content', partnerDescription);
    if (ogUrl) ogUrl.setAttribute('content', partnerUrl);

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription) meta.setAttribute('content', previousDescription);
      if (canonical && previousCanonical) canonical.setAttribute('href', previousCanonical);
      if (ogTitle && previousOgTitle) ogTitle.setAttribute('content', previousOgTitle);
      if (ogDescription && previousOgDescription) ogDescription.setAttribute('content', previousOgDescription);
      if (ogUrl && previousOgUrl) ogUrl.setAttribute('content', previousOgUrl);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0F252A] text-[#CBD5D4] font-body selection:bg-[#C8A76B]/30 selection:text-[#F4EFEA]">
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const main = document.getElementById('conteudo-parceiros');
          if (!main) return;
          main.focus();
          main.scrollIntoView({ behavior: 'auto', block: 'start' });
        }}
      >
        Ir para o conteúdo
      </button>

      <header className="fixed left-1/2 top-4 z-50 w-[92%] max-w-6xl -translate-x-1/2 rounded-full glass-pill border border-[#C8A76B]/30 px-5 py-3 shadow-2xl shadow-black/40 sm:px-6 bg-[#0F252A]/90">
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="flex items-center gap-3 text-lg font-extrabold tracking-wider text-[#F4EFEA] sm:text-xl group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-[#C8A76B]/40 shadow-md shrink-0 bg-[#0F252A]">
              <img
                src={`${process.env.PUBLIC_URL}/logo-arca.jpg`}
                alt="ARCA Intelligence"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="whitespace-nowrap font-display text-sm sm:text-base font-extrabold tracking-wider text-[#F4EFEA]">
                ARCA <span className="text-[#C8A76B]">INTELLIGENCE</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#CBD5D4]/70 uppercase">
                Programa de Parceiros
              </span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/"
              className="hidden items-center gap-1.5 text-xs font-semibold text-[#CBD5D4] transition-colors hover:text-[#F4EFEA] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar ao site
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('cadastro-parceiro')}
              className="rounded-full bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0F252A] transition-all hover:shadow-lg hover:shadow-[#C8A76B]/25"
            >
              Quero participar
            </button>
          </div>
        </div>
      </header>

      <main id="conteudo-parceiros" tabIndex={-1} className="outline-none">
        {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24 bg-[#0F252A]">
        <div className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#1B3B42]/40 blur-[130px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-40 h-[360px] w-[360px] rounded-full bg-[#C8A76B]/15 blur-[120px]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: 'radial-gradient(circle, #C8A76B 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/30 bg-[#C8A76B]/10 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#C8A76B] backdrop-blur-sm">
                <Handshake className="h-3.5 w-3.5" />
                Programa de Parceiros
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F4EFEA] sm:text-5xl lg:text-6xl">
                Boa execução depende de <span className="text-gradient-gold">gente certa</span> em cada projeto.
              </h1>

              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-[#CBD5D4] sm:text-lg">
                A ARCA Intelligence atua como liderança técnica e arquitetura nos projetos dos seus clientes. Para
                entregar com profundidade, conecta especialistas e empresas a demandas reais — com escopo,
                responsabilidades e remuneração definidos antes de começar.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => scrollToSection('cadastro-parceiro')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8A76B] to-[#DFCA9B] hover:from-[#DFCA9B] hover:to-[#C8A76B] px-7 py-4 text-sm font-extrabold text-[#0F252A] shadow-xl shadow-[#C8A76B]/20 transition-all hover:shadow-[#C8A76B]/35 sm:text-base"
                >
                  Cadastrar meu interesse
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('como-funciona')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C8A76B]/30 glass-panel px-7 py-4 text-sm font-semibold text-[#F4EFEA] transition-colors hover:bg-[#1B3B42]/50 sm:text-base"
                >
                  Como funciona
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono text-[#CBD5D4]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#C8A76B]" />
                  Cadastro gratuito
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#DFCA9B]" />
                  Sem exclusividade
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F4EFEA]" />
                  Resposta em caso de aderência
                </span>
              </div>
            </div>

            {/* Visual: fluxo de parceria */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative mx-auto max-w-sm">
                <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#C8A76B]/15 blur-3xl" aria-hidden="true" />
                <div className="relative glass-panel rounded-3xl border border-[#C8A76B]/30 p-6 shadow-2xl bg-[#0F252A]/90">
                  <div className="flex items-center justify-between border-b border-[#C8A76B]/20 pb-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C8A76B]">
                      Fluxo de parceria
                    </span>
                    <Handshake className="h-4 w-4 text-[#C8A76B]" />
                  </div>

                  <div className="mt-5">
                    {FLOW.map((node, index) => (
                      <div key={node.title}>
                        <div
                          className={`flex items-start gap-3 rounded-2xl border px-4 py-3 ${
                            node.highlight
                              ? 'border-[#C8A76B]/40 bg-[#C8A76B]/15'
                              : 'border-[#C8A76B]/15 bg-[#142F35]/30'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                              node.highlight
                                ? 'bg-[#C8A76B] text-[#0F252A]'
                                : 'border border-[#C8A76B]/30 bg-[#1B3B42]/50 text-[#CBD5D4]'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <div>
                            <p className={`text-sm font-bold ${node.highlight ? 'text-[#F4EFEA]' : 'text-[#DFCA9B]'}`}>
                              {node.title}
                            </p>
                            <p className="mt-0.5 text-xs font-light leading-relaxed text-[#CBD5D4]">
                              {node.description}
                            </p>
                          </div>
                        </div>
                        {index < FLOW.length - 1 && (
                          <div className="ml-[1.65rem] h-3 border-l border-dashed border-[#C8A76B]/30" aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#C8A76B]/20 pt-4">
                    {['Escopo antes do início', 'NDA quando necessário', 'Remuneração acordada', 'Um ponto de contato'].map((item) => (
                      <span key={item} className="flex items-center gap-1.5 text-[10px] font-mono text-[#CBD5D4]">
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-[#C8A76B]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfis */}
      <section className="relative border-t border-[#C8A76B]/20 py-16 md:py-24 bg-[#142F35]/25">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C8A76B] font-mono">Rede de execução</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4EFEA] md:text-4xl">
              Perfis que fazem sentido
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-[#CBD5D4]">
              Empresas e profissionais que complementam o trabalho de arquitetura e governança —
              do código à operação.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PROFILES.map((profile) => {
              const Icon = profile.icon;
              return (
                <article
                  key={profile.title}
                  className="glass-panel rounded-3xl border border-[#C8A76B]/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A76B]/50 hover:shadow-xl hover:shadow-[#C8A76B]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 bg-[#0F252A]/80"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#C8A76B]/30 bg-[#C8A76B]/10 text-[#C8A76B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#F4EFEA]">{profile.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#CBD5D4]">{profile.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="relative scroll-mt-28 border-t border-[#C8A76B]/20 py-16 md:py-24 bg-[#0F252A]">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C8A76B] font-mono">Do cadastro ao projeto</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4EFEA] md:text-4xl">
              Como funciona a parceria
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-[#CBD5D4]">
              Um processo direto, sem etapas artificiais. Se não houver aderência agora, o cadastro
              permanece para oportunidades futuras.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((step, index) => (
              <article key={step.title} className="relative glass-panel rounded-3xl border border-[#C8A76B]/20 p-6 bg-[#142F35]/40">
                <span className="text-gradient-gold font-mono text-4xl font-black">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#F4EFEA]">{step.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#CBD5D4]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Expectativas e benefícios */}
      <section className="relative border-t border-[#C8A76B]/20 py-16 md:py-24 bg-[#142F35]/25">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="glass-panel rounded-3xl border border-[#C8A76B]/20 p-7 md:p-9 bg-[#0F252A]/80">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C8A76B]/30 bg-[#C8A76B]/10 text-[#C8A76B]">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-[#F4EFEA]">O que esperamos de você</h2>
              <ul className="mt-5 space-y-3">
                {EXPECTATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5D4]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A76B]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl border border-[#C8A76B]/20 p-7 md:p-9 bg-[#0F252A]/80">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#DFCA9B]/30 bg-[#DFCA9B]/10 text-[#DFCA9B]">
                <CircleDollarSign className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-[#F4EFEA]">O que você encontra</h2>
              <ul className="mt-5 space-y-3">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5D4]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFCA9B]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-[#CBD5D4]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A76B]" />
            Não trabalhamos com revenda casada nem comissão oculta. A indicação de um parceiro
            passa sempre pela avaliação técnica do projeto e pela transparência com o cliente.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative border-t border-[#C8A76B]/20 py-16 md:py-24 bg-[#0F252A]">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C8A76B] font-mono">Dúvidas frequentes</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4EFEA] md:text-4xl">Antes de se cadastrar</h2>

            <div className="mt-8 space-y-3">
              {FAQ.map((item) => (
                <details key={item.question} className="group glass-panel rounded-2xl border border-[#C8A76B]/20 px-5 py-4 bg-[#142F35]/35">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#F4EFEA] [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#C8A76B] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#CBD5D4]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cadastro */}
      <section id="cadastro-parceiro" className="relative scroll-mt-28 border-t border-[#C8A76B]/20 py-16 md:py-24 bg-[#142F35]/30">
        <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#1B3B42]/30 blur-[130px]" aria-hidden="true" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C8A76B] font-mono">Cadastro de parceiro</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4EFEA] md:text-4xl">
                Conte o que você faz
              </h2>
              <p className="mt-4 text-base font-light leading-relaxed text-[#CBD5D4]">
                Leva cerca de 3 minutos. A análise é manual e focada em aderência real a projetos —
                não enviamos propostas automáticas.
              </p>

              <ul className="mt-6 hidden space-y-3 text-sm text-[#CBD5D4] lg:block">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A76B]" />
                  Cadastro gratuito e sem exclusividade
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DFCA9B]" />
                  Contato apenas se houver aderência a um projeto
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4EFEA]" />
                  Dados usados somente para avaliar a parceria
                </li>
              </ul>

              <div className="mt-7 hidden rounded-3xl border border-[#C8A76B]/30 bg-[#0F252A]/80 p-5 lg:block">
                <p className="text-sm font-semibold text-[#F4EFEA]">Prefere conversar antes?</p>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#CBD5D4]">
                  Tire dúvidas sobre escopo, formatos de contratação e projetos em andamento.
                </p>
                <a
                  href={whatsappLink('Olá! Vim pela página de parceiros da ARCA Intelligence e gostaria de entender melhor como funciona a parceria.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('contact_whatsapp', { location: 'partners' })}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/30 bg-[#1B3B42]/60 px-4 py-2.5 text-xs font-semibold text-[#F4EFEA] transition-colors hover:bg-[#C8A76B] hover:text-[#0F252A]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#C8A76B]" />
                  Falar no WhatsApp
                  <span className="font-mono text-[#DFCA9B]">{WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl border border-[#C8A76B]/30 p-7 shadow-2xl md:p-9 bg-[#0F252A]/90">
                <PartnerForm onOpenPrivacy={onOpenPrivacy} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fechamento */}
      <section className="border-t border-[#C8A76B]/20 py-12 bg-[#0F252A]">
        <div className="container mx-auto flex flex-col items-center gap-5 px-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="text-sm font-semibold text-[#F4EFEA]">Ainda tem dúvidas sobre o programa?</p>
            <p className="mt-1 text-xs font-light text-[#CBD5D4]">
              Fale direto com a liderança técnica antes de enviar o cadastro.
            </p>
          </div>
          <a
            href={whatsappLink('Olá! Tenho dúvidas sobre o Programa de Parceiros da ARCA Intelligence.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('contact_whatsapp', { location: 'partners_footer' })}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A76B]/30 glass-panel px-5 py-3 text-sm font-semibold text-[#F4EFEA] transition-colors hover:bg-[#1B3B42]/60"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#C8A76B]" />
            Conversar no WhatsApp
          </a>
        </div>
      </section>

      </main>

      <footer className="border-t border-[#C8A76B]/20 bg-[#0A1A1E] py-8">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
          <p className="text-xs font-light text-[#CBD5D4]/70">
            &copy; {new Date().getFullYear()} CelAntunes Tecnologia Comercio LTDA. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('cadastro-parceiro')}
              className="text-xs font-medium text-[#CBD5D4] transition-colors hover:text-[#C8A76B]"
            >
              Programa de Parceiros
            </button>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-xs font-medium text-[#CBD5D4] transition-colors hover:text-[#C8A76B]"
            >
              Política de privacidade
            </button>
            <a href="/" className="text-xs font-medium text-[#CBD5D4] transition-colors hover:text-[#C8A76B]">
              Voltar ao site
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
