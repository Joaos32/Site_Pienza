import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Menu,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";

type Product = {
  name: string;
  type: "Pendente" | "Mesa" | "Parede";
  code: string;
  description: string;
  accent: string;
  image: string;
};

const products: Product[] = [
  { name: "Orbe 01", type: "Pendente", code: "PZ.001", description: "Luz precisa. Presença silenciosa.", accent: "#b78a59", image: "/images/orbe-01.png" },
  { name: "Traço 02", type: "Mesa", code: "PZ.014", description: "Geometria essencial para perto.", accent: "#847669", image: "/images/traco-02.png" },
  { name: "Véu 03", type: "Parede", code: "PZ.027", description: "Matéria que suaviza a atmosfera.", accent: "#d0b68e", image: "/images/veu-03.png" },
];

const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function Logo() {
  return <a href="#inicio" className="logo" aria-label="PIENZA, início">PIENZA<span>°</span></a>;
}

function Header({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#colecao">Coleção</a>
          <a href="#essencia">Essência</a>
          <a href="#configurador">Luz em cena</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={onToggleTheme} aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-button desktop-only" aria-label="Pesquisar"><Search size={17} /></button>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={19} /></button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="menu-overlay" initial={{ clipPath: "circle(0% at 95% 5%)" }} animate={{ clipPath: "circle(150% at 95% 5%)" }} exit={{ clipPath: "circle(0% at 95% 5%)" }} transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}>
            <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X /></button>
            <div className="menu-logo">PIENZA</div>
            <nav aria-label="Menu móvel">
              {["Coleção", "Essência", "Luz em cena", "Contato"].map((item, i) => (
                <a key={item} href={`#${["colecao", "essencia", "configurador", "contato"][i]}`} onClick={() => setMenuOpen(false)}>
                  <span>0{i + 1}</span>{item}<ArrowRight />
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <img src="/images/pienza-hero.png" alt="Pendente PIENZA iluminando pedestal de travertino em ambiente arquitetônico" />
      <div className="hero-shade" />
      <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } }}>
        <motion.p variants={reveal} className="eyebrow">ILUMINAÇÃO ARQUITETURAL · 2026</motion.p>
        <motion.h1 variants={reveal}>A luz em sua<br />forma mais <em>pura.</em></motion.h1>
        <motion.p variants={reveal} className="hero-sub">Desenhamos atmosferas. Criamos luminárias que unem precisão, matéria e emoção.</motion.p>
        <motion.a variants={reveal} href="#colecao" className="text-link">Descobrir a coleção <ArrowRight size={17} /></motion.a>
      </motion.div>
      <a href="#manifesto" className="scroll-cue" aria-label="Rolar para conhecer">
        <span>EXPLORE</span><ArrowDown size={15} />
      </a>
      <div className="hero-index">01 <span /> 04</div>
    </section>
  );
}

function Manifesto() {
  return (
    <motion.section className="manifesto section" id="manifesto" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
      <motion.p variants={reveal} className="section-index">01 — NOSSA ESSÊNCIA</motion.p>
      <motion.p variants={reveal} className="manifesto-text">
        Não iluminamos apenas espaços.<br />
        <span>Nós revelamos a arquitetura.</span>
      </motion.p>
      <motion.div variants={reveal} className="manifesto-footer">
        <p>PIENZA nasce do encontro entre tecnologia de alta performance e o olhar sensível sobre a matéria.</p>
        <a href="#essencia">Conheça nossa essência <ChevronRight size={15} /></a>
      </motion.div>
    </motion.section>
  );
}

function ProductVisual({ product, index }: { product: Product; index: number }) {
  return (
    <div className={`product-visual visual-${index}`} style={{ "--accent": product.accent } as React.CSSProperties}>
      <img src={product.image} alt={`${product.name}, luminária ${product.type.toLowerCase()} PIENZA`} loading="lazy" />
      <div className="product-image-shade" />
      <span className="product-code">{product.code}</span>
      <span className="product-number">0{index + 1}</span>
    </div>
  );
}

function Collection() {
  const [filter, setFilter] = useState("Todos");
  const [favorites, setFavorites] = useState<string[]>([]);
  const filtered = filter === "Todos" ? products : products.filter((p) => p.type === filter);

  return (
    <section className="collection section" id="colecao">
      <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
        <div>
          <p className="section-index">02 — COLEÇÃO</p>
          <h2>Objetos de luz.<br /><em>Esculturas de atmosfera.</em></h2>
        </div>
        <p>Formas essenciais, performance óptica e acabamentos que atravessam o tempo.</p>
      </motion.div>
      <div className="filters" role="group" aria-label="Filtrar produtos">
        {["Todos", "Pendente", "Mesa", "Parede"].map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""}>{item}</button>
        ))}
      </div>
      <motion.div layout className="product-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((product, index) => (
            <motion.article layout key={product.name} className="product-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
              <button
                className={`favorite ${favorites.includes(product.name) ? "saved" : ""}`}
                onClick={() => setFavorites((current) => current.includes(product.name) ? current.filter((n) => n !== product.name) : [...current, product.name])}
                aria-label={`${favorites.includes(product.name) ? "Remover" : "Adicionar"} ${product.name} dos favoritos`}
              >
                <Heart size={17} fill={favorites.includes(product.name) ? "currentColor" : "none"} />
              </button>
              <ProductVisual product={product} index={products.indexOf(product)} />
              <div className="product-meta">
                <div>
                  <span>{product.type}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <button aria-label={`Ver detalhes de ${product.name}`}><ArrowRight size={17} /></button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <a href="#configurador" className="outline-link">Ver coleção completa <span>18 produtos</span><ArrowRight size={17} /></a>
    </section>
  );
}

function Atmosphere() {
  return (
    <section className="atmosphere" id="essencia">
      <img loading="lazy" src="/images/pienza-collection.png" alt="Coleção PIENZA com luminárias em bronze, alabastro e preto" />
      <div className="atmosphere-overlay" />
      <motion.div className="atmosphere-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.45 }} variants={reveal}>
        <p className="section-index light">03 — MATÉRIA & LUZ</p>
        <h2>Quando a matéria<br />encontra o <em>intangível.</em></h2>
        <p>Alumínio, alabastro e latão. Superfícies que dialogam com a luz e revelam novas nuances ao longo do dia.</p>
        <a href="#configurador" className="text-link light">Explorar acabamentos <ArrowRight size={17} /></a>
      </motion.div>
    </section>
  );
}

function Configurator() {
  const [temperature, setTemperature] = useState(3000);
  const [finish, setFinish] = useState("Bronze");
  const warmth = Math.round(((temperature - 3000) / 3500) * 100);
  const temperatureName = temperature < 4000 ? "Acolhedora" : temperature < 5200 ? "Equilibrada" : "Técnica";
  const temperatureTint =
    temperature <= 3500 ? "#ffd09a"
      : temperature <= 4500 ? "#f4eee3"
        : temperature <= 5500 ? "#dcebf3"
          : "#aed8f2";
  const temperatureGlow =
    temperature <= 3500 ? "#ffc980"
      : temperature <= 5000 ? "#edf1ee"
        : "#b6def7";
  const temperatureStrength = temperature <= 3500 ? 0.28 : temperature >= 5500 ? 0.42 : 0.24;
  const finishImages: Record<string, string> = {
    Bronze: "/images/light-configurator-scene.png",
    Grafite: "/images/light-configurator-graphite.png",
    Areia: "/images/light-configurator-sand.png",
  };

  useEffect(() => {
    Object.values(finishImages).forEach((source) => {
      const image = new Image();
      image.src = source;
    });
  }, []);

  return (
    <section className="configurator section" id="configurador">
      <div className="config-copy">
        <p className="section-index">04 — LUZ EM CENA</p>
        <h2>Sinta a diferença<br />antes de <em>escolher.</em></h2>
        <p>Ajuste a temperatura e o acabamento. Descubra como cada escolha transforma a atmosfera.</p>
        <div className="control">
          <div className="control-label"><span>Temperatura de cor</span><strong>{temperature}K</strong></div>
          <input aria-label="Temperatura de cor" type="range" min="3000" max="6500" step="100" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} />
          <div className="range-labels"><span>3000K · BRANCO QUENTE</span><span>6500K · BRANCO FRIO</span></div>
        </div>
        <div className="temperature-presets" aria-label="Temperaturas sugeridas">
          {[3000, 4500, 6500].map((preset) => (
            <button key={preset} className={temperature === preset ? "active" : ""} onClick={() => setTemperature(preset)}>
              <span>{preset}K</span>
              <small>{preset === 3000 ? "Aconchego" : preset === 4500 ? "Equilíbrio" : "Foco técnico"}</small>
            </button>
          ))}
        </div>
        <p className="finish-label">Acabamento</p>
        <div className="finishes" aria-label="Acabamentos">
          {[
            ["Bronze", "#74523a"],
            ["Grafite", "#333331"],
            ["Areia", "#c5b69b"],
          ].map(([name, color]) => (
            <button key={name} className={finish === name ? "selected" : ""} onClick={() => setFinish(name)}>
              <i style={{ background: color }} />{name}{finish === name && <Check size={14} />}
            </button>
          ))}
        </div>
      </div>
      <div
        className="light-simulator"
        style={{
          "--warmth": `${warmth}%`,
          "--temperature-tint": temperatureTint,
          "--temperature-glow": temperatureGlow,
          "--temperature-strength": temperatureStrength,
        } as React.CSSProperties}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={finish}
            src={finishImages[finish]}
            alt={`Pendente Orbe em acabamento ${finish} iluminando mesa de travertino`}
            initial={{ opacity: 0.25, scale: 1.008 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="temperature-wash" />
        <div className="light-beam-overlay" />
        <div className="light-pool-overlay" />
        <div className="simulator-top">
          <span><i /> SIMULAÇÃO AO VIVO</span>
          <span>ORBE 01 · PZ.001</span>
        </div>
        <div className="simulator-readout">
          <div><small>TEMPERATURA</small><strong>{temperature}K</strong></div>
          <div><small>ATMOSFERA</small><strong>{temperatureName}</strong></div>
          <div><small>ACABAMENTO</small><strong>{finish}</strong></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato">
      <div className="footer-lead">
        <p>SEU PROJETO. NOSSA LUZ.</p>
        <h2>Vamos criar uma<br />atmosfera <em>única?</em></h2>
        <a href="mailto:projetos@pienza.com.br" className="contact-button">Fale com um especialista <ArrowRight /></a>
      </div>
      <div className="footer-grid">
        <div><Logo /><p>Iluminação arquitetural<br />por Nitrolux.</p></div>
        <div><strong>NAVEGAÇÃO</strong><a href="#colecao">Coleção</a><a href="#essencia">Essência</a><a href="#configurador">Luz em cena</a></div>
        <div><strong>CONTATO</strong><a href="mailto:projetos@pienza.com.br">projetos@pienza.com.br</a><a href="tel:+551130000000">+55 11 3000 0000</a><span>São Paulo · Brasil</span></div>
        <div><strong>ACOMPANHE</strong><a href="#instagram">Instagram</a><a href="#pinterest">Pinterest</a><a href="#linkedin">LinkedIn</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 PIENZA. Todos os direitos reservados.</span><span>Privacidade · Termos</span><span>UMA LINHA NITROLUX</span></div>
    </footer>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const loaderLetters = useMemo(() => "PIENZA".split(""), []);

  return (
    <>
      <AnimatePresence>
        {!loaded && (
          <motion.div className="loader" exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <div>{loaderLetters.map((letter, i) => <motion.span key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>{letter}</motion.span>)}</div>
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7 }} />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="progress" style={{ scaleX }} />
      <Header dark={dark} onToggleTheme={() => setDark((value) => !value)} />
      <main>
        <Hero />
        <Manifesto />
        <Collection />
        <Atmosphere />
        <Configurator />
      </main>
      <Footer />
    </>
  );
}

export default App;
