import React, { useState } from 'react';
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

const CTAButton = ({ text = "QUERO ENTRAR AGORA", sub = "Garantia de 7 dias, risco zero." }) => (
  <div className="flex flex-col items-center gap-3 w-full max-w-lg mx-auto">
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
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

export default function App() {
  return (
    <div className="bg-[#030303] min-h-screen font-sans text-white overflow-hidden">

      {/* =================== AVISO DE URGÊNCIA =================== */}
      <div className="bg-red-700/90 text-white text-center text-xs md:text-sm font-semibold py-2.5 px-4 tracking-wide">
        ⚠️ ATENÇÃO: Esta oferta é por tempo limitado. O preço pode aumentar a qualquer momento.
      </div>

      {/* =================== 1. HERO - PROMESSA CLARA =================== */}
      <section className="relative pt-20 md:pt-32 pb-20 px-4 max-w-5xl mx-auto text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-emerald-600/8 rounded-full blur-[150px] -z-10 pointer-events-none" />

        <FadeIn delay={0.1}>
          <div className="inline-block border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-8">
            Método Império Digital com IA
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]">
            Crie um site em <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">15 minutos</span> e venda por <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">R$ 1.500</span> — sem saber uma linha de código.
          </h1>
        </FadeIn>

        <FadeIn delay={0.25} className="max-w-3xl mx-auto">
          <p className="text-lg md:text-2xl text-neutral-400 mb-10 font-light leading-relaxed">
            O método que mais de <strong className="text-white font-bold">3.200 pessoas</strong> já usam para construir apps reais, fechar clientes e gerar renda — <em className="text-white">partindo do absoluto zero, em menos de uma tarde, sem investir um centavo em infraestrutura.</em>
          </p>
        </FadeIn>

        <FadeIn delay={0.35}>
          <CTAButton text="QUERO ENTRAR AGORA" sub="7 dias de garantia incondicional. Sem perguntas." />
        </FadeIn>

        {/* Social Proof Micro */}
        <FadeIn delay={0.45} className="mt-10 flex flex-wrap justify-center items-center gap-6 text-sm text-neutral-500">
          <div className="flex items-center gap-2"><Users size={16} className="text-emerald-500" /> <span><strong className="text-white">+3.200</strong> alunos ativos</span></div>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(i=><Star key={i} size={16} className="text-yellow-400" fill="currentColor"/>)}
            <span className="ml-1"><strong className="text-white">4.9</strong>/5</span>
          </div>
          <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-500" /> <span>Garantia total de 7 dias</span></div>
        </FadeIn>
      </section>

      {/* =================== 2. DOR — QUEBRANDO A CRENÇA LIMITANTE =================== */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-6 leading-tight">
              Você ainda acredita que <span className="text-red-500">precisa de código</span> para construir algo de valor?
            </h2>
            <p className="text-center text-neutral-400 text-lg mb-16 max-w-2xl mx-auto">
              Essa é a crença que está te custando tempo, dinheiro e oportunidades todos os dias.
            </p>
          </FadeIn>

          <div className="space-y-5">
            {[
              { crencha: "\"Preciso de anos aprendendo programação antes de criar qualquer coisa.\"", realidade: "Com o método certo de prompts, você cria aplicações funcionais em horas — não anos." },
              { crencha: "\"Minhas ideias não valem nada sem um sócio técnico ou dinheiro pra pagar um dev.\"", realidade: "A IA é o seu sócio técnico trabalhando 24/7 — e ela nunca pede sociedade dos lucros." },
              { crencha: "\"O mercado digital é saturado, não tem mais espaço para mais um produto.\"", realidade: "Existe demanda infinita por soluções sob medida. O que falta não é espaço — é quem sabe construir." },
            ].map((item, i) => (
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

      {/* =================== 3. NARRATIVA — A HISTÓRIA QUE CONECTA =================== */}
      <section className="py-24 px-4 max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">A Virada</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-black leading-tight">Eu criei um site em 18 minutos e cobrei R$ 2.400 por ele.</h2>
          </div>
        </FadeIn>

        <div className="space-y-6 text-lg text-neutral-300 leading-relaxed">
          <FadeIn delay={0.1}>
            <p>Em 2022, eu passei <strong className="text-white">7 meses</strong> tentando aprender programação do zero. Python, JavaScript, React. 300+ horas no YouTube. Resultado? Um arquivo HTML quebrado e zero clientes.</p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p>Até que um amigo me desafiou: <em className="text-white">"Consegue criar o site da minha empresa hoje à noite?"</em> Eu disse sim. Não sabia como. Mas testei uma abordagem completamente diferente com a IA.</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p><strong className="text-white">18 minutos depois</strong>, o site estava no ar. Com domínio, design profissional e formulário de contato funcionando. Ele pagou R$ 2.400 na hora. Me indicou para dois amigos no dia seguinte.</p>
          </FadeIn>
          <FadeIn delay={0.25}>
            <div className="bg-[#051a10] border-l-4 border-emerald-500 rounded-r-2xl p-6 my-8">
              <Quote size={32} className="text-emerald-500 mb-4 opacity-50" />
              <p className="text-white text-xl font-semibold italic">"Não aprendi a programar. Aprendi a dar ordens certas. E a IA faz o resto — em minutos, não meses."</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p>Sistematizei toda a estrutura de como fazer isso. Cada prompt que funcionou. Cada tipo de projeto e quanto cobrar. <strong className="text-white">Hoje ensino o método para mais de 3.200 alunos</strong> — a maioria fechou o primeiro cliente em menos de 30 dias.</p>
          </FadeIn>
        </div>
      </section>

      {/* =================== 4. REVELAÇÃO — A REGRA DE OURO =================== */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">O Segredo</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-black mb-8 leading-tight">
              A "Regra de Ouro da IA"<br/>que muda tudo.
            </h2>
            <p className="text-neutral-400 text-xl max-w-2xl mx-auto mb-16">
              Não é sobre qual IA você usa. É sobre <strong className="text-white">como você a instrui.</strong> Um único comando, feito do jeito certo, vale por um projeto inteiro.
            </p>
          </FadeIn>

          {/* The Golden Rule Visual */}
          <FadeIn delay={0.2}>
            <div className="relative bg-[#050505] border border-emerald-500/20 rounded-3xl p-8 md:p-12 shadow-[0_0_80px_rgba(16,185,129,0.1)] max-w-2xl mx-auto">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-t-3xl" />
              <TerminalSquare size={36} className="text-emerald-500 mx-auto mb-6" />
              <p className="text-sm uppercase tracking-widest text-neutral-500 mb-4 font-bold">// A Persona — o início de tudo</p>
              <p className="font-mono text-left text-white/90 text-base md:text-lg leading-loose bg-black/50 p-6 rounded-2xl border border-white/5">
                <span className="text-emerald-400">"Você é um </span>
                <span className="text-white font-bold">Arquiteto de Software Sênior</span>
                <span className="text-emerald-400"> com 20 anos de experiência.</span>
                <br/><br/>
                <span className="text-neutral-400">Antes de escrever qualquer linha de código,</span>
                <br/>
                <span className="text-white font-bold">faça todas as perguntas que precisar</span>
                <br/>
                <span className="text-neutral-400">para entregar uma solução perfeita."</span>
                <br/><br/>
                <span className="animate-pulse text-emerald-500">█</span>
              </p>
              <p className="mt-6 text-neutral-500 text-sm">Esse único bloco substitui 6 meses de aprendizado técnico.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* =================== 5. RESULTADO ASPIRACIONAL =================== */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">O Que É Possível</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-black leading-tight">Esses resultados são de alunos reais.</h2>
            <p className="mt-4 text-neutral-400 text-lg">Pessoas que começaram sem saber absolutamente nada.</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Lucas M.", city: "SP", result: "R$ 6.400", period: "em 47 dias", text: "Criei o primeiro site em 20 minutos e cobrei R$ 1.800. O cliente aprovou na hora. Em 47 dias, fechei 4 projetos no total. Nunca toquei em código na vida.", stars: 5 },
            { name: "Fernanda K.", city: "BH", result: "R$ 3.800", period: "em 3 semanas", text: "Fiz um site de agendamento para uma clínica em 2 horas. Cobrei R$ 1.200 na primeira semana e mais 3 contratos depois. Antes eu nem sabia o que era HTML.", stars: 5 },
            { name: "Rodrigo T.", city: "RJ", result: "R$ 9.200", period: "em 90 dias", text: "Criei 4 apps em 3 meses. Um deles virou SaaS e hoje roda de forma recorrente. Meu custo de desenvolvimento: zero. Minha margem: 100%.", stars: 5 },
          ].map((t, i) => (
            <FadeIn key={i} delay={i * 0.15} className="bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl hover:border-emerald-500/30 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} size={16} fill="currentColor" className="text-yellow-400" />)}
                </div>
                <p className="text-neutral-300 leading-relaxed mb-6 italic">"{t.text}"</p>
              </div>
              <div className="border-t border-white/5 pt-6 flex justify-between items-end">
                <div>
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-neutral-500 text-sm">{t.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-400 font-black text-2xl">{t.result}</p>
                  <p className="text-neutral-500 text-xs">{t.period}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* =================== 6. AUTORIDADE =================== */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-black font-black text-4xl mb-6 shadow-[0_0_40px_rgba(16,185,129,0.4)]">IM</div>
            <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">Quem vai te ensinar</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-black mb-4">Fundador do método Império Digital</h2>
            <p className="text-neutral-400 leading-relaxed text-lg mb-6">
            Mais de <strong className="text-white">3.200 alunos formados</strong>. Mais de <strong className="text-white">R$ 2M gerados em projetos</strong> criados com IA. Metodologias testadas e aplicadas em projetos reais no Brasil, Portugal e EUA — muitos deles entregues em <strong className="text-white">menos de 1 hora</strong>.
          </p>
          <p className="text-neutral-400 leading-relaxed">
            Nada de teoria. Nada de "e aí, estudou hoje?". É método baseado em resultados reais — o mesmo que você aplica no primeiro dia e já pode cobrar de um cliente na mesma semana.
          </p>
          </FadeIn>

          <FadeIn delay={0.2} className="grid grid-cols-2 gap-4">
            {[
              { num: "+3.200", label: "Alunos treinados" },
              { num: "R$2M+", label: "Gerados com o método" },
              { num: "4.9★", label: "Avaliação média" },
              { num: "7 dias", label: "Para garantia total" },
            ].map((stat, i) => (
              <div key={i} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 text-center hover:border-emerald-500/20 transition-colors">
                <p className="text-3xl font-black text-white mb-1">{stat.num}</p>
                <p className="text-neutral-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* =================== 8. PARA QUEM É / NÃO É =================== */}
      <section className="py-24 px-4 max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black">Isso é para você?</h2>
            <p className="mt-4 text-neutral-400 text-lg">Seja honesto. 30 segundos de leitura valem meses de frustração.</p>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-6">
          <FadeIn delay={0.1} className="bg-[#051a10] border border-emerald-500/20 rounded-2xl p-8">
            <h3 className="text-emerald-400 font-black text-xl mb-6 flex items-center gap-3"><CheckCircle2 size={24}/> Isso É Para Você Se...</h3>
            <ul className="space-y-4">
              {[
                "Quer criar sites e apps mas não quer passar anos aprendendo código",
                "Tem uma ideia de negócio digital e não sabe como tirar do papel",
                "Quer renda extra criando projetos para clientes locais ou online",
                "Está cansado de depender de programadores para executar suas ideias",
                "Quer entrar no mercado tech sem começar do zero do jeito errado",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-200">
                  <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0"/>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.2} className="bg-[#1a0808] border border-red-500/20 rounded-2xl p-8">
            <h3 className="text-red-400 font-black text-xl mb-6 flex items-center gap-3"><X size={24}/> Não É Para Você Se...</h3>
            <ul className="space-y-4">
              {[
                "Quer um esquema de dinheiro fácil sem nenhum esforço",
                "Não está disposto a dedicar ao menos 1 hora por dia no início",
                "Já é desenvolvedor experiente (o método é para quem parte do zero)",
                "Está buscando um curso teórico com centenas de horas de vídeo",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-400">
                  <X size={18} className="text-red-500 mt-0.5 shrink-0"/>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* =================== 9. FAQ — DESTROYERS DE OBJEÇÃO =================== */}
      <section className="py-24 px-4 bg-black border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black">Ainda tem dúvidas?</h2>
              <p className="mt-4 text-neutral-400 text-lg">As perguntas mais comuns — respondidas sem enrolação.</p>
            </div>
          </FadeIn>
          <div className="space-y-4">
            {[
              { q: "Funciona mesmo sem nenhum conhecimento técnico?", a: "Sim. O método foi desenvolvido especificamente para quem parte do zero. Nossos melhores resultados vêm de pessoas que nunca escreveram uma linha de código na vida." },
              { q: "Quanto tempo leva para criar o primeiro projeto?", a: "A maioria dos alunos publica o primeiro site entre 15 e 40 minutos após a primeira aula. Não é exagero — é o que os dados mostram." },
              { q: "Precisa pagar por ferramentas ou plataformas?", a: "Não. Todo o método usa ferramentas com plano gratuito. Seu investimento é zero além do acesso ao método." },
              { q: "Consigo mesmo realmente cobrar R$ 1.500 por um site?", a: "R$ 1.500 é o preço mínimo para sites simples para negócios locais. Alunos avançados cobram de R$ 3.000 a R$ 8.000 por projetos mais completos. O mercado está sedento por isso." },
              { q: "E se eu não gostar? Tem garantia?", a: "Sete dias de garantia total e incondicional. Você entra, testa, e se não gostar por qualquer motivo — incluindo 'mudei de ideia' — devolvemos 100% do seu dinheiro. Simples assim." },
            ].map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} delay={i * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* =================== 10. ANCORAGEM DE PREÇO =================== */}
      <section className="py-24 px-4 max-w-2xl mx-auto text-center">
        <FadeIn>
          <span className="text-emerald-500 text-sm uppercase tracking-widest font-bold">Investimento</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-black mb-8">Menos que um almoço. <br/>Mais que um diploma.</h2>
          <p className="text-neutral-400 text-lg mb-12">
            Um desenvolvedor cobra <strong className="text-white">R$ 5.000/mês</strong>. Uma agência cobra
            <strong className="text-white"> R$ 8.000</strong> por um site. Você aprende a entregar o mesmo
            — <em className="text-white">em 15 minutos.</em> Por muito menos.
          </p>
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
            <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6">E-book Digital — Acesso Imediato</div>
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-2">De</p>
            <p className="text-4xl font-black text-neutral-600 line-through mb-4">R$ 97,00</p>
            <p className="text-neutral-500 text-sm uppercase tracking-widest mb-2">Por apenas</p>
            <p className="text-7xl md:text-8xl font-black text-white mb-1">R$ 27<span className="text-3xl text-neutral-400">,00</span></p>
            <p className="text-neutral-500 text-sm mb-8">pagamento único · acesso vitalício</p>
            <CTAButton text="QUERO O E-BOOK AGORA" sub="Oferta por tempo limitado. Garanta antes que o preço suba." />
          </div>
        </FadeIn>
      </section>

      {/* =================== 11. CTA FINAL — URGÊNCIA + GARANTIA =================== */}
      <section className="py-32 px-4 bg-black border-t border-white/5 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeIn>
            <AlertTriangle size={40} className="text-yellow-500 mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Hoje à noite você pode criar seu <span className="text-emerald-400">primeiro app.</span> E cobrar por ele amanhã.  
            </h2>
            <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
              Não é hipérbole. São <strong className="text-white">15 a 30 minutos</strong> para construir algo que tem valor real de mercado. A única coisa que separa você de fazer isso esta semana é o método. <strong className="text-white">Que está aqui.</strong>
            </p>

            <div className="bg-[#050505] border border-emerald-500/30 rounded-[2.5rem] p-8 md:p-14 shadow-[0_0_100px_rgba(16,185,129,0.1)] relative overflow-hidden mb-12">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500" />

              <div className="mb-10">
                <p className="text-neutral-400 text-sm font-semibold uppercase tracking-widest mb-2">Acesso Completo ao</p>
                <h3 className="text-3xl md:text-4xl font-black text-white">Império Digital com IA</h3>
              </div>

              <div className="text-left max-w-sm mx-auto space-y-3 mb-10">
                {[
                  "Crie seu primeiro site hoje — em menos de 30 minutos",
                  "A Regra de Ouro da IA que nenhum curso ensina",
                  "Feche clientes reais ainda nesta semana",
                  "Acesso vitalício — incluindo atualizações futuras",
                  "Comunidade ativa de mais de 3.200 alunos",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <span className="text-neutral-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <CTAButton text="SIM! EU QUERO CRIAR MEU PRIMEIRO APP" sub="Garantia incondicional por 7 dias. Cancele quando quiser." />
            </div>

            {/* Guarantee Badge */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-6 bg-[#0a0a0a] border border-white/10 rounded-2xl">
              <ShieldCheck size={52} className="text-emerald-500 shrink-0" />
              <div className="text-left">
                <h4 className="font-black text-white text-xl">Garantia Incondicional de 7 Dias</h4>
                <p className="text-neutral-400 leading-relaxed">Se você entrar, aplicar e não sentir que valeu cada centavo, basta mandar um e-mail em até 7 dias e devolvemos 100% do seu investimento. Sem burocracia, sem perguntas.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-black border-t border-white/5 text-center text-neutral-600 text-xs">
        <p className="max-w-xl mx-auto mb-2 px-4 leading-relaxed">
          Este produto é entregue em formato digital. Os resultados apresentados são de alunos reais, mas não constituem garantia de lucro. Resultados individuais dependem exclusivamente da dedicação e aplicação de cada pessoa.
        </p>
        <p className="mt-4">© 2026 Império Digital com IA. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
