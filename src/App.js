import React, { useState } from 'react';

// --- Ícones como Componentes ---
const DatabaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4M4 7s0 4.083 8 4.083S20 7 20 7"/></svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
);

const AutomationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

// --- Componentes da UI ---

const Header = () => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!isMobileMenuOpen);
    };
    
    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    }

    return (
        <>
            <header id="inicio" className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <a href="#inicio" className="text-2xl font-bold text-white">
                        Cel<span className="text-sky-400">antunes</span>
                    </a>
                    <nav className="hidden md:flex space-x-8 items-center">
                        <a href="#servicos" className="hover:text-sky-400 transition-colors">Soluções</a>
                        <a href="#sobre" className="hover:text-sky-400 transition-colors">Sobre Nós</a>
                        <a href="#valores" className="hover:text-sky-400 transition-colors">Nossos Valores</a>
                        <a href="#contato" className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors">
                            Fale Conosco
                        </a>
                    </nav>
                    <button onClick={toggleMobileMenu} className="md:hidden text-white">
                        <MenuIcon />
                    </button>
                </div>
                {/* Menu Mobile */}
                {isMobileMenuOpen && (
                    <div id="mobile-menu" className="md:hidden bg-slate-800">
                        <a href="#servicos" onClick={closeMobileMenu} className="block text-center py-3 px-6 hover:bg-slate-700 transition-colors">Soluções</a>
                        <a href="#sobre" onClick={closeMobileMenu} className="block text-center py-3 px-6 hover:bg-slate-700 transition-colors">Sobre Nós</a>
                        <a href="#valores" onClick={closeMobileMenu} className="block text-center py-3 px-6 hover:bg-slate-700 transition-colors">Nossos Valores</a>
                        <a href="#contato" onClick={closeMobileMenu} className="block text-center py-3 px-6 hover:bg-slate-700 transition-colors">Fale Conosco</a>
                    </div>
                )}
            </header>
        </>
    );
};

const Hero = () => (
    <main className="container mx-auto px-6 py-20 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Transforme Dados em Decisões, <br className="hidden md:block" />
            <span className="gradient-text">Tarefas em Resultados.</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-8">
            Nossa missão é desenvolver soluções tecnológicas inteligentes que integram dados e automatizam fluxos de trabalho, liberando sua equipe para focar na inovação e no crescimento.
        </p>
        <a href="#contato" className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 inline-block">
            Quero Otimizar Meus Processos
        </a>
        <p className="mt-6 text-sm text-gray-500">Celantunes Tecnologia: Seu parceiro em soluções digitais.</p>
    </main>
);

const ServiceCard = ({ icon, title, description }) => (
    <div className="bg-slate-900 p-8 rounded-xl border border-slate-700 hover:border-sky-500 transition-colors">
        <div className="text-sky-400 mb-4">{icon}</div>
        <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

const Services = () => (
    <section id="servicos" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Nossas Soluções para o seu Negócio</h2>
                <p className="text-gray-400 mt-2">Automatize, integre e cresça com tecnologia de ponta.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ServiceCard icon={<DatabaseIcon />} title="Extração de Dados" description="Coletamos e organizamos dados de diversas fontes, transformando informações brutas em insights valiosos para sua estratégia." />
                <ServiceCard icon={<CodeIcon />} title="Sistemas Internos" description="Desenvolvemos sistemas customizados para gerenciar seus processos, centralizar informações e aumentar a produtividade da sua equipe." />
                <ServiceCard icon={<AutomationIcon />} title="Automação com N8N" description="Criamos workflows poderosos que conectam suas ferramentas, automatizam tarefas repetitivas e eliminam erros manuais." />
            </div>
        </div>
    </section>
);

const About = () => (
    <section id="sobre" className="py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
                <img src="https://placehold.co/600x400/1e293b/38bdf8?text=Vis%C3%A3o+Celantunes" alt="Visão da Empresa" className="rounded-xl shadow-2xl shadow-sky-900/20" />
            </div>
            <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nossa Visão de Futuro</h2>
                <p className="text-lg text-gray-400 mb-6 leading-relaxed">
                    "Construir um futuro onde toda pequena e média empresa possa operar com a mesma eficiência de uma grande corporação, utilizando a tecnologia de forma simples e acessível para alcançar um crescimento sustentável."
                </p>
                <p className="text-gray-400">
                    Acreditamos que a tecnologia é a grande equalizadora. Nosso objetivo é descomplicar o acesso a ferramentas de automação e inteligência de dados, permitindo que empresas como a sua compitam em pé de igualdade, focando no que fazem de melhor.
                </p>
            </div>
        </div>
    </section>
);

const ValueCard = ({ title, description }) => (
    <div className="bg-slate-900 p-6 rounded-lg">
        <h4 className="text-xl font-semibold text-sky-400 mb-2">{title}</h4>
        <p className="text-gray-400 text-sm">{description}</p>
    </div>
);

const Values = () => (
    <section id="valores" className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Nossos Valores</h2>
                <p className="text-gray-400 mt-2">Os princípios que guiam cada linha de código e cada projeto.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <ValueCard title="Paixão pelo Cliente" description="Não medimos esforços para entender e resolver a dor real do nosso cliente. O sucesso dele é o nosso sucesso." />
                <ValueCard title="Inovação com Simplicidade" description="Buscamos a solução mais inteligente, não a mais complicada. A melhor tecnologia é aquela que parece fácil de usar." />
                <ValueCard title="Integridade Absoluta" description="Somos transparentes em nossas negociações e fazemos o que é certo, sempre. Nossa reputação é nosso ativo mais valioso." />
                <ValueCard title="Colaboração e Respeito" description="Acreditamos que juntos somos mais fortes. Ouvimos todas as ideias e construímos um ambiente de confiança mútua." />
                <ValueCard title="Sede de Aprendizado" description="Somos curiosos, estudamos constantemente e não temos medo de errar para evoluir e entregar o que há de mais moderno." />
                <div className="bg-slate-900 p-6 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500 italic text-center">E estes são apenas os que nos guiam...</p>
                </div>
            </div>
        </div>
    </section>
);

const countryCodes = [
    { code: '+55', country: 'BR' }, { code: '+1', country: 'US' }, { code: '+44', country: 'GB' },
    { code: '+351', country: 'PT' }, { code: '+49', country: 'DE' }, { code: '+33', country: 'FR' },
    { code: '+39', country: 'IT' }, { code: '+81', country: 'JP' }, { code: '+86', country: 'CN' }
];

const Contact = () => {
    const [feedback, setFeedback] = useState({ message: '', type: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [countryCode, setCountryCode] = useState('+55');
    const [whatsapp, setWhatsapp] = useState('');

    const handleWhatsappChange = (e) => {
        let digits = e.target.value.replace(/\D/g, '');
        digits = digits.slice(0, 11);

        if (digits.length === 0) {
            setWhatsapp('');
            return;
        }
        
        // Aplica máscara de telefone brasileira (DDD + número)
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
        setIsSubmitting(true);
        setFeedback({ message: '', type: '' });

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Combina o código do país com o número do WhatsApp antes de enviar
        data.whatsapp = `${countryCode} ${whatsapp}`;
        
        const webhookUrl = 'https://cela-n8n-webhook.5doyjr.easypanel.host/webhook/adcf802b-00fd-4456-90a3-aa6e2f59db9f';

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setFeedback({ message: 'Obrigado pelo seu contato! Retornaremos em breve.', type: 'success' });
                e.target.reset();
                setWhatsapp('');
                setCountryCode('+55');
            } else {
                throw new Error('Falha ao enviar a mensagem.');
            }
        } catch (error) {
            console.error("Erro no envio do formulário:", error);
            setFeedback({ message: 'Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.', type: 'error' });
        } finally {
            setIsSubmitting(false);
            setTimeout(() => {
                setFeedback({ message: '', type: '' });
            }, 5000);
        }
    };

    return (
        <section id="contato" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Vamos Conversar?</h2>
                    <p className="text-gray-400 mt-2">Envie sua mensagem e descubra como podemos ajudar seu negócio a decolar.</p>
                </div>
                <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-xl border border-slate-700">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-300 mb-2">Seu Nome</label>
                            <input type="text" id="name" name="name" className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" required />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-300 mb-2">Seu Email</label>
                            <input type="email" id="email" name="email" className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" required pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,4}$" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="whatsapp" className="block text-gray-300 mb-2">WhatsApp</label>
                            <div className="flex">
                                <select 
                                    name="country_code" 
                                    value={countryCode} 
                                    onChange={(e) => setCountryCode(e.target.value)}
                                    className="bg-slate-700 border border-slate-600 rounded-l-lg px-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                                >
                                    {countryCodes.map(c => <option key={c.country} value={c.code}>{c.country} {c.code}</option>)}
                                </select>
                                <input 
                                    type="tel" 
                                    id="whatsapp" 
                                    name="whatsapp_number"
                                    value={whatsapp}
                                    onChange={handleWhatsappChange}
                                    placeholder="(XX) XXXXX-XXXX"
                                    className="w-full bg-slate-700 border border-slate-600 rounded-r-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" 
                                    required 
                                />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label htmlFor="message" className="block text-gray-300 mb-2">Mensagem</label>
                            <textarea id="message" name="message" rows="5" className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-sky-500" placeholder="Conte-nos sobre seu desafio..." required></textarea>
                        </div>
                        <div className="text-center">
                            <button type="submit" disabled={isSubmitting} className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed">
                                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                            </button>
                        </div>
                    </form>
                    {feedback.message && (
                        <div className={`text-center mt-4 ${feedback.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                            {feedback.message}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="bg-slate-800 border-t border-slate-700 py-8">
        <div className="container mx-auto px-6 text-center text-gray-500">
            <p>&copy; 2025 Celantunes Tecnologia. Todos os direitos reservados.</p>
            <p className="text-sm mt-1">Seu parceiro em soluções digitais.</p>
        </div>
    </footer>
);


// --- Componente Principal ---
export default function App() {
    return (
        <div className="bg-slate-900 text-gray-300">
            <Header />
            <Hero />
            <Services />
            <About />
            <Values />
            <Contact />
            <Footer />
        </div>
    );
}