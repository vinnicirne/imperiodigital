import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Star,
  Quote,
  TrendingUp,
  TerminalSquare,
  Users,
  Sparkles,
  X,
  AlertTriangle
} from 'lucide-react';
import { translations } from './translations';

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.75, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const CHECKOUT_URL = "https://pay.kiwify.com.br/10MYzCu";

// Helper para cookies e External ID (Mantendo sua CAPI funcionando!)
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

const getExternalId = () => {
  let extId = localStorage.getItem('fb_ext_id');
  if (!extId) {
    extId = 'ext_' + Math.random().toString(36).substr(2, 12);
    localStorage.setItem('fb_ext_id', extId);
  }
  return extId;
};

const sendFbcapi = async (eventName, eventId, customData = {}) => {
  try {
    const userData = {
      fbp: getCookie('_fbp'),
      fbc: getCookie('_fbc'),
      external_id: getExternalId(),
    };

    await fetch('/api/fb-capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventName,
        userData,
        eventId,
        eventSourceUrl: window.location.href,
        customData: customData,
      }),
    });
  } catch (err) {
    console.error('Erro ao enviar CAPI:', err);
  }
};

const CTAButton = ({ text, sub, value = 27.00 }) => (
  <div className="flex flex-col items-center gap-3 w-full max-w-lg mx-auto">
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        const eventId = "ic_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
        const eventData = { value, currency: 'BRL' };
        if (window.fbq) window.fbq('track', 'InitiateCheckout', eventData, { eventID: eventId });
        sendFbcapi('InitiateCheckout', eventId, eventData);
      }}
      className="w-full relative inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-5 rounded-full font-black text-xl overflow-hidden transition-all hover:scale-105 duration-300 shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.7)] group"
    >
      <span className="relative z-10 uppercase tracking-tight">{text}</span>
      <ChevronRight className="relative z-10 group-hover:translate-x-1 transition-transform shrink-0" size={24} />
    </a>
    <div className="flex items-center gap-2 text-sm text-neutral-400">
      <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
      <span>{sub}</span>
    </div>
  </div>
);

const FaqItem = ({ q, a, delay = 0 }) => {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div
        className={`border rounded-2xl overflow-hidden cursor-pointer transition-colors duration-300 ${
          open ? 'border-emerald-500/40 bg-[#051a10]' : 'border-white/5 bg-[#0a0a0a] hover:border-white/10'
        }`}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center justify-between p-6 gap-4">
          <p className="text-white font-bold text-left">{q}</p>
          <ChevronRight size={20} className={`text-emerald-500 shrink-0 transition-transform duration-300 ${open ? 'rotate-90' : ''}`} />
        </div>
        {open && (
          <div className="px-6 pb-6 text-neutral-400 leading-relaxed border-t border-white/5 pt-4">
            {a}
          </div>
        )}
      </div>
    </FadeIn>
  );
};

export default function LandingPage({ lang = 'pt' }) {
  const t = translations[lang];

  useEffect(() => {
    const eventId = "pv_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
    if (window.fbq) window.fbq('track', 'PageView', {}, { eventID: eventId });
    sendFbcapi('PageView', eventId);
    window.scrollTo(0, 0);
  }, [lang]);

  return (
    <div className="bg-[#030303] min-h-screen font-sans text-white overflow-hidden">
      {/* ⚠️ AVISO DE URGÊNCIA */}
      <div className="bg-red-700/90 text-white text-center text-xs md:text-sm font-semibold py-2.5 px-4 tracking-wide">
        {t.urgency}
      </div>

      {/* =================== 1. HERO - ESTILO PREMIUM (REFERÊNCIA: EFFATA/GOLDEN ADS) =================== */}
      <section className="relative min-h-[90vh] flex items-center pt-16 md:pt-0 pb-16 px-4 overflow-hidden">
        
        {/* Luzes de Fundo (Depth) */}
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[160px] -z-10 pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* LADO ESQUERDO: O HOOK (TEXTO) */}
          <div className="text-left">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-8 backdrop-blur-sm">
                <Sparkles size={14} className="animate-bounce" />
                {t.badge || "Método Império Digital com IA"}
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-black tracking-tight text-white mb-8 leading-[0.95] drop-shadow-2xl" dangerouslySetInnerHTML={{ __html: t.heroTitle }} />
            </FadeIn>

            <FadeIn delay={0.25} className="max-w-2xl">
              <p className="text-lg md:text-xl text-neutral-400 mb-12 font-medium leading-relaxed" dangerouslySetInnerHTML={{ __html: t.heroSub }} />
            </FadeIn>

            <FadeIn delay={0.35}>
              <div className="flex flex-col items-start gap-6">
                <CTAButton text={t.cta} sub={t.ctaSub} />
                
                {/* Social Proof Micro */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500 mt-4">
                  <div className="flex items-center gap-2 border-r border-white/10 pr-6">
                    <Users size={18} className="text-emerald-500" /> 
                    <span><strong className="text-white text-lg">{t.socialUsers.split(' ')[0]}</strong> {t.socialUsers.split(' ').slice(1).join(' ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-emerald-500" /> 
                    <span>{t.socialShield}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* LADO DIREITO: A IMAGEM DE AUTORIDADE */}
          <FadeIn delay={0.4} className="relative mt-8 lg:mt-0 hidden lg:block">
            <div className="relative group perspective-1000">
              {/* Efeito Glow atrás da foto */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-[3rem] blur-3xl -z-10 group-hover:scale-110 transition-transform duration-700" />
              
              {/* Moldura Glassmorphism */}
              <div className="relative border border-white/10 rounded-[3rem] overflow-hidden bg-black/40 backdrop-blur-md p-1 shadow-2xl">
                <img 
                  src="/expert-hero.png" 
                  alt="Founder Expert" 
                  className="w-full h-auto object-cover rounded-[2.8rem] hover:scale-[1.02] transition-transform duration-500 grayscale-[20%] hover:grayscale-0"
                />
                
                {/* Overlay de autoridade (estilo ZapSuite) */}
                <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
                   <div className="flex items-center justify-between">
                      <div>
                        <p className="text-emerald-400 text-xs font-black uppercase tracking-widest mb-1">{t.authorSubtitle}</p>
                        <p className="text-white font-bold text-xl">{t.authorName}</p>
                      </div>
                      <div className="bg-emerald-500/20 p-3 rounded-2xl">
                        <TrendingUp size={24} className="text-emerald-400" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* 2. DOR */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: t.painTitle }} />
            <p className="text-center text-neutral-400 text-lg mb-16 max-w-2xl mx-auto">{t.painSub}</p>
          </FadeIn>
          <div className="space-y-5">
            {t.pains.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/5">
                <div className="bg-[#1a0a0a] p-6 flex items-start gap-4">
                  <X size={22} className="text-red-500 mt-1 shrink-0" />
                  <p className="text-neutral-300 italic font-medium">{item.crencha}</p>
                </div>
                <div className="bg-[#051a10] p-6 flex items-start gap-4 border-t md:border-t-0 md:border-l border-white/5">
                  <CheckCircle2 size={22} className="text-emerald-500 mt-1 shrink-0" />
                  <p className="text-emerald-200 font-medium">{item.realidade}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NARRATIVA */}
      <section className="py-24 px-4 max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">{t.storyBadge}</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-black leading-tight">{t.storyTitle}</h2>
          </div>
        </FadeIn>
        <div className="space-y-6 text-lg text-neutral-300 leading-relaxed">
          {t.storyText.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              {i === 3 ? (
                <div className="bg-[#051a10] border-l-4 border-emerald-500 rounded-r-2xl p-6 my-8">
                  <Quote size={32} className="text-emerald-500 mb-4 opacity-50" />
                  <p className="text-white text-xl font-semibold italic">{p}</p>
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: p }} />
              )}
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 4. REVELAÇÃO */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">{t.secretBadge}</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-black mb-8 leading-tight" dangerouslySetInnerHTML={{ __html: t.secretTitle }} />
            <p className="text-neutral-400 text-xl max-w-2xl mx-auto mb-16" dangerouslySetInnerHTML={{ __html: t.secretSub }} />
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative bg-[#050505] border border-emerald-500/20 rounded-3xl p-8 md:p-12 shadow-[0_0_80px_rgba(16,185,129,0.1)] max-w-2xl mx-auto">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-t-3xl" />
              <TerminalSquare size={36} className="text-emerald-500 mx-auto mb-6" />
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-4 font-bold">{t.terminalPromptTitle}</p>
              <p className="font-mono text-left text-white/90 text-base md:text-lg leading-loose bg-black/50 p-6 rounded-2xl border border-white/5">
                <span className="text-emerald-400">{t.terminalPrompt[0]}</span>
                <span className="text-white font-bold">{t.terminalPrompt[1]}</span>
                <span className="text-emerald-400">{t.terminalPrompt[2]}</span>
                <br/><br/>
                <span className="text-neutral-400">{t.terminalPrompt[3]}</span>
                <br/>
                <span className="text-white font-bold">{t.terminalPrompt[4]}</span>
                <br/>
                <span className="text-neutral-400">{t.terminalPrompt[5]}</span>
                <br/><br/>
                <span className="animate-pulse text-emerald-500">█</span>
              </p>
              <p className="mt-6 text-neutral-500 text-sm">{t.terminalNote}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. RESULTADOS */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black leading-tight">{t.resultsTitle}</h2>
            <p className="mt-4 text-neutral-400 text-lg">{t.resultsSub}</p>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {t.testimonials.map((test, i) => (
             <FadeIn key={i} delay={i * 0.15} className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl hover:border-emerald-500/30 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map(j => <Star key={j} size={16} fill="currentColor" className="text-yellow-400" />)}
                  </div>
                  <p className="text-neutral-300 leading-relaxed mb-6 italic">"{test.text}"</p>
                </div>
                <div className="border-t border-white/5 pt-6 flex justify-between items-end">
                  <div>
                    <p className="font-bold text-white">{test.name}</p>
                    <p className="text-neutral-500 text-sm">{test.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-black text-2xl">{test.result}</p>
                    <p className="text-neutral-500 text-xs">{test.period}</p>
                  </div>
                </div>
             </FadeIn>
          ))}
        </div>
      </section>

       {/* 6. AUTORIDADE */}
       <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-black font-black text-4xl mb-6 shadow-[0_0_40px_rgba(16,185,129,0.4)]">IM</div>
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">{t.authorSubtitle}</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black mb-4">{t.authorTitle}</h2>
            {t.authorText.map((p, i) => (
              <p key={i} className="text-neutral-400 leading-relaxed text-lg mb-6" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </FadeIn>
          <FadeIn delay={0.2} className="grid grid-cols-2 gap-4">
            {t.stats.map((stat, i) => (
              <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-center hover:border-emerald-500/20 transition-colors">
                <p className="text-3xl font-black text-white mb-1">{stat.num}</p>
                <p className="text-neutral-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* 8. PARA QUEM É */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black">{t.forYouTitle}</h2>
            <p className="mt-4 text-neutral-400 text-lg">{t.forYouSub}</p>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.1} className="bg-[#051a10] border border-emerald-500/20 rounded-2xl p-8">
            <h3 className="text-emerald-400 font-black text-xl mb-6 flex items-center gap-3"><CheckCircle2 size={24}/> {t.isFor}</h3>
            <ul className="space-y-4">
              {t.isForList.map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-neutral-200">
                  <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0"/>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.2} className="bg-[#1a0808] border border-red-500/20 rounded-2xl p-8">
            <h3 className="text-red-400 font-black text-xl mb-6 flex items-center gap-3"><X size={24}/> {t.isNot}</h3>
            <ul className="space-y-4">
              {t.isNotList.map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-neutral-400">
                  <X size={18} className="text-red-500 mt-0.5 shrink-0"/>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black">{t.faqTitle}</h2>
              <p className="mt-4 text-neutral-400 text-lg">{t.faqSub}</p>
            </div>
          </FadeIn>
          <div className="space-y-4">
            {t.faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. PREÇO */}
      <section className="py-24 px-4 max-w-2xl mx-auto text-center">
        <FadeIn>
          <h2 className="mt-4 text-3xl md:text-5xl font-black mb-8" dangerouslySetInnerHTML={{ __html: t.pricingTitle }} />
          <p className="text-neutral-400 text-lg mb-12" dangerouslySetInnerHTML={{ __html: t.pricingSub }} />
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
            <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6">{t.pricingBadge}</div>
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-2">{t.priceFrom}</p>
            <p className="text-4xl font-black text-neutral-600 line-through mb-4">R$ 97,00</p>
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-2">{t.priceTo}</p>
            <p className="text-7xl md:text-8xl font-black text-white mb-1">R$ 27<span className="text-3xl text-neutral-400">,00</span></p>
            <p className="text-neutral-500 text-sm mb-8">{t.priceSub}</p>
            <CTAButton text={t.finalCta} sub={t.ctaSub} />
          </div>
        </FadeIn>
      </section>

      {/* 11. FINAL */}
      <section className="py-32 px-4 bg-black border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeIn>
            <AlertTriangle size={40} className="text-yellow-500 mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: t.finalTitle }} />
            <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto" dangerouslySetInnerHTML={{ __html: t.finalSub }} />
            <div className="bg-[#050505] border border-emerald-500/30 rounded-[2.5rem] p-8 md:p-14 shadow-[0_0_100px_rgba(16,185,129,0.1)] relative overflow-hidden mb-12">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500" />
              <div className="mb-10">
                <p className="text-neutral-400 text-sm font-semibold uppercase tracking-widest mb-2">{t.finalChecklistTitle}</p>
                <h3 className="text-3xl md:text-4xl font-black text-white">{t.badge}</h3>
              </div>
              <div className="text-left max-w-sm mx-auto space-y-3 mb-10">
                {t.finalChecklist.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <span className="text-neutral-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <CTAButton text={t.finalCta} sub={t.ctaSub} />
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl">
              <ShieldCheck size={52} className="text-emerald-500 shrink-0" />
              <div className="text-left">
                <h4 className="font-black text-white text-xl">{t.guaranteeTitle}</h4>
                <p className="text-neutral-400 leading-relaxed">{t.guaranteeSub}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="py-10 bg-black border-t border-white/5 text-center text-neutral-600 text-xs px-4">
        <p className="max-w-xl mx-auto mb-2 leading-relaxed">{t.footerNote}</p>
        <p className="mt-4">© 2026 {t.badge}. {t.rights}</p>
      </footer>
    </div>
  );
}
