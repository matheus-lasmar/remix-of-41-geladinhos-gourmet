import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import mainImage from "../assets/salgados-da-folia-principal.webp.asset.json";
import styles from "../geladinhos.css?url";
import themeStyles from "../styles.css?url";

const title = "50 Salgados da Folia para fazer em casa ou vender no Carnaval 2027";
const description =
  "50 receitas ilustradas de salgados para preparar em casa ou organizar porções, combos e encomendas no Carnaval 2027.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: themeStyles },
      { rel: "stylesheet", href: styles },
    ],
  }),
  component: Index,
});

type Preview = {
  number: string;
  name: string;
  module: "Fritos" | "Assados" | "Especiais";
  file: string;
  supplied?: boolean;
  src?: string;
};

const previews: Preview[] = [
  { number: "01", name: "Coxinha de frango", module: "Fritos", file: "preview-01-coxinha-de-frango.webp", supplied: true },
  { number: "02", name: "Coxinha de frango com requeijão", module: "Fritos", file: "preview-02-coxinha-de-frango-com-requeijao.webp", src: "/images/previews-numbered/preview-02-coxinha-de-frango-com-requeijao.webp", supplied: true },
  { number: "03", name: "Bolinha de queijo", module: "Fritos", file: "preview-03-bolinha-de-queijo.webp", src: "/images/previews-numbered/preview-03-bolinha-de-queijo.webp", supplied: true },
  { number: "04", name: "Risole de carne", module: "Fritos", file: "preview-04-risole-de-carne.webp", src: "/images/previews-numbered/preview-04-risole-de-carne.webp", supplied: true },
  { number: "05", name: "Quibe tradicional", module: "Fritos", file: "preview-05-quibe-tradicional.webp", src: "/images/previews-numbered/preview-05-quibe-tradicional.webp", supplied: true },
  { number: "06", name: "Croquete de carne", module: "Fritos", file: "preview-06-croquete-de-carne.webp", src: "/images/previews-numbered/preview-06-croquete-de-carne.webp", supplied: true },
  { number: "07", name: "Bolinho de mandioca com carne-seca", module: "Fritos", file: "preview-07-bolinho-de-mandioca-com-carne-seca.webp", src: "/images/previews-numbered/preview-07-bolinho-de-mandioca-com-carne-seca.webp", supplied: true },
  { number: "08", name: "Mini pastel de carne", module: "Fritos", file: "preview-08-mini-pastel-de-carne.webp", src: "/images/previews-numbered/preview-08-mini-pastel-de-carne.webp" },
  { number: "09", name: "Mini pastel de queijo", module: "Fritos", file: "preview-09-mini-pastel-de-queijo.webp", src: "/images/previews-numbered/preview-09-mini-pastel-de-queijo.webp", supplied: true },
  { number: "10", name: "Mini pastel de frango", module: "Fritos", file: "preview-10-mini-pastel-de-frango.webp", src: "/images/previews-numbered/preview-10-mini-pastel-de-frango.webp", supplied: true },
  { number: "11", name: "Enroladinho de salsicha frito", module: "Fritos", file: "preview-11-enroladinho-de-salsicha-frito.webp", src: "/images/previews-numbered/preview-11-enroladinho-de-salsicha-frito.webp", supplied: true },
  { number: "12", name: "Dadinho de tapioca", module: "Fritos", file: "preview-12-dadinho-de-tapioca.webp", src: "/images/previews-numbered/preview-12-dadinho-de-tapioca.webp" },
  { number: "13", name: "Mini esfiha de carne", module: "Assados", file: "preview-13-mini-esfiha-de-carne.webp", src: "/images/previews-numbered/preview-13-mini-esfiha-de-carne.webp" },
  { number: "14", name: "Mini esfiha de queijo", module: "Assados", file: "preview-14-mini-esfiha-de-queijo.webp", src: "/images/previews-numbered/preview-14-mini-esfiha-de-queijo.webp" },
  { number: "15", name: "Mini empada de frango", module: "Assados", file: "preview-15-mini-empada-de-frango.webp", src: "/images/previews-numbered/preview-15-mini-empada-de-frango.webp" },
  { number: "16", name: "Mini pizza de calabresa", module: "Assados", file: "preview-16-mini-pizza-de-calabresa.webp", src: "/images/previews-numbered/preview-16-mini-pizza-de-calabresa.webp" },
  { number: "17", name: "Pão", module: "Assados", file: "preview-17-pao.webp", src: "/images/previews-numbered/preview-17-pao.webp" },
  { number: "18", name: "Mini empada de palmito", module: "Assados", file: "preview-18-mini-empada-de-palmito.webp", src: "/images/previews-numbered/preview-18-mini-empada-de-palmito.webp" },
  { number: "19", name: "Coxinha de cogumelos", module: "Especiais", file: "preview-19-coxinha-de-cogumelos.webp", src: "/images/previews-numbered/preview-19-coxinha-de-cogumelos.webp" },
  { number: "20", name: "Bolinho de abóbora com carne-seca", module: "Especiais", file: "preview-20-bolinho-de-abobora-com-carne-seca.webp", src: "/images/previews-numbered/preview-20-bolinho-de-abobora-com-carne-seca.webp" },
];

const modules = [
  { name: "Fritos" as const, description: "Clássicos crocantes para porções, festas e encomendas.", count: "12 amostras" },
  { name: "Assados" as const, description: "Opções de forno para variar o cardápio da folia.", count: "6 amostras" },
  { name: "Especiais" as const, description: "Combinações diferentes para ampliar as escolhas.", count: "2 amostras" },
];

const bonuses = [
  { number: "01", title: "Massas e recheios coringa", description: "6 massas e 10 recheios para variar o cardápio." },
  { number: "02", title: "Produção em escala", description: "Organize lotes de 50, 100 e 200 unidades." },
  { number: "03", title: "Do freezer à entrega", description: "Organize, conserve e transporte com boas práticas." },
  { number: "04", title: "Combos da Folia", description: "10 ideias de porções e caixas para vender." },
  { number: "05", title: "Planilha de precificação", description: "Calcule custos e organize o seu preço." },
  { number: "06", title: "Cardápios editáveis", description: "12 modelos para mostrar seus sabores e porções." },
];

function CoxinhaMark() {
  return (
    <svg className="coxinha-mark" aria-hidden="true" viewBox="0 0 48 48" fill="none">
      <path d="M24 4C20 12 9 19 8 30c-1 9 6 14 16 14s17-5 16-14C39 19 28 12 24 4Z" fill="currentColor" fillOpacity=".32" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M15 32c0-4 2-8 5-11m-2 15h.1m9-15h.1m4 7h.1m-6 7h.1m-1-9h.1m9 9h.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function Section({
  id,
  label,
  heading,
  children,
  tone = "",
}: {
  id: string;
  label: string;
  heading: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <section className={"block " + tone} id={id} aria-labelledby={id + "-title"}>
      <div className="wrap">
        <div className="section-head">
          <p className={"tag" + (["amostras", "bonus", "planos"].includes(id) ? " tag-folia" : "")}>
            {["amostras", "bonus", "planos"].includes(id) && <CoxinhaMark />}
            {label}
            {["amostras", "bonus", "planos"].includes(id) && <CoxinhaMark />}
          </p>
          <h2 id={id + "-title"}>{heading}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function PreviewCard({
  preview,
  onOpen,
  duplicate = false,
}: {
  preview: Preview;
  onOpen: (src: string, alt: string, number: string) => void;
  duplicate?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const src = preview.src ?? "/images/previews/" + preview.file;
  return (
    <article className="preview-card" aria-hidden={duplicate || undefined}>
      {preview.module === "Especiais" && <span className="special-ingredient" aria-hidden="true">{preview.number === "19" ? <svg viewBox="0 0 40 36" fill="none"><path d="M16 18h8l3 12c.5 3-14.5 3-14 0z" fill="#f5dfb7" stroke="#bd8f5c" strokeWidth="1.5"/><path d="M3 19C3 8 11 3 20 3s17 5 17 16c0 4-34 4-34 0Z" fill="#c88b55" stroke="#f4cf94" strokeWidth="1.5"/><path d="M10 13c2-4 5-6 9-7" stroke="#ffe3bb" strokeWidth="2" strokeLinecap="round"/><path d="M6 20c9 2 19 2 28 0" stroke="#87532e" strokeWidth="1.2"/></svg> : <svg viewBox="0 0 40 36" fill="none"><path d="M20 8c0-4 2-6 5-6" stroke="#82a968" strokeWidth="3" strokeLinecap="round"/><ellipse cx="20" cy="21" rx="17" ry="12" fill="#ed872a" stroke="#ffce87" strokeWidth="1.5"/><ellipse cx="20" cy="21" rx="10" ry="12" fill="#f79f32" stroke="#c96618" strokeWidth="1.2"/><ellipse cx="20" cy="21" rx="5" ry="12" fill="#ffb64a" stroke="#e78b2a" strokeWidth="1.2"/></svg>}</span>}
      <button
        className="preview-image-button"
        type="button"
        tabIndex={duplicate ? -1 : undefined}
        onClick={() => !failed && onOpen(src, preview.name, preview.number)}
        aria-label={failed ? "Imagem ainda não adicionada: " + preview.name : "Ampliar ficha: " + preview.name}
        disabled={failed}
      >
        {failed ? (
          <span className="preview-missing">
            <strong>{preview.name}</strong>
            <small>Imagem a inserir manualmente</small>
          </span>
        ) : (
          <span className="preview-art" data-sheet={preview.number}>
            <img
              src={src}
              alt={preview.name}
              width="600"
              height="800"
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setFailed(true)}
            />
            <span className="preview-unnumbered-badge" aria-hidden="true" />
          </span>
        )}
      </button>
    </article>
  );
}

function PreviewRail({
  module,
  onOpen,
}: {
  module: (typeof modules)[number];
  onOpen: (src: string, alt: string, number: string) => void;
}) {
  const autoPlay = module.name !== "Especiais";
  const direction = module.name === "Fritos" ? 1 : -1;
  const cards = previews.filter((preview) => preview.module === module.name);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickUntil = useRef(0);

  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!autoPlay || !rail || !track) return;

    const speed = 30; // pixels per second, including fractional pixels
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | null = null;
    let period = 0;
    let duration = 0;
    let held: { id: number; started: number; x: number; y: number; offset: number; moved: boolean } | null = null;
    let resumeTimer: number | undefined;
    let wheelPaused = false;
    let keyboardFocused = false;
    let visible = true;

    const wrap = (n: number, size: number) => ((n % size) + size) % size;
    function offset() {
      if (!animation || !duration) return 0;
      const progress = wrap(Number(animation.currentTime ?? 0), duration) / duration;
      return direction === 1 ? progress * period : (1 - progress) * period;
    }
    function seek(x: number) {
      if (!animation || !period) return;
      const progress = wrap(x, period) / period;
      animation.currentTime = (direction === 1 ? progress : 1 - progress) * duration;
    }
    function updatePlayback() {
      if (!animation) return;
      if (held || wheelPaused || keyboardFocused || !visible || reducedMotion.matches || document.hidden) {
        animation.pause();
      } else {
        animation.play();
      }
    }
    function measure() {
      const first = track.children[0];
      const middle = track.children[cards.length];
      if (!first || !middle) return;
      const next = middle.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (next <= 0 || Math.abs(next - period) < .1) return;
      const relative = period ? offset() / period : 0;
      animation?.cancel();
      period = next;
      duration = period / speed * 1000;
      // The browser compositor interpolates subpixels at the display refresh
      // rate. No main-thread scrollLeft writes or rounded-pixel stepping.
      animation = track.animate(
        [
          { transform: `translate3d(-${period}px, 0, 0)` },
          { transform: `translate3d(-${2 * period}px, 0, 0)` },
        ],
        { duration, iterations: Infinity, easing: "linear", direction: direction === 1 ? "normal" : "reverse" },
      );
      seek(relative * period);
      updatePlayback();
    }
    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClickUntil.current = 0;
      held = { id: event.pointerId, started: Date.now(), x: event.clientX, y: event.clientY, offset: offset(), moved: false };
      updatePlayback();
    }
    function move(event: PointerEvent) {
      if (!held || held.id !== event.pointerId) return;
      const dx = event.clientX - held.x;
      const dy = event.clientY - held.y;
      if (!held.moved && Math.hypot(dx, dy) > 8) held.moved = true;
      if (held.moved && Math.abs(dx) > Math.abs(dy)) {
        seek(held.offset - dx);
        if (event.cancelable) event.preventDefault();
      }
    }
    function release(event?: PointerEvent) {
      if (!held || (event && held.id !== event.pointerId)) return;
      if (!event || event.type === "pointercancel" || held.moved || Date.now() - held.started >= 250) {
        suppressClickUntil.current = Date.now() + 500;
      }
      held = null;
      updatePlayback();
    }
    function wheel(event: WheelEvent) {
      const delta = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
      if (!delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
      if (event.cancelable) event.preventDefault();
      wheelPaused = true;
      updatePlayback();
      seek(offset() + delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1));
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => { wheelPaused = false; updatePlayback(); }, 650);
    }
    function focusIn(event: FocusEvent) {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
      const card = target.closest(".preview-card");
      if (!card) return;
      keyboardFocused = true;
      updatePlayback();
      const first = track.children[0];
      if (first) seek(card.getBoundingClientRect().left - first.getBoundingClientRect().left - period);
    }
    function focusOut(event: FocusEvent) {
      if (event.relatedTarget instanceof Node && rail.contains(event.relatedTarget)) return;
      keyboardFocused = false;
      updatePlayback();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(rail);
    measure();
    rail.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    const blur = () => release();
    window.addEventListener("blur", blur);
    rail.addEventListener("wheel", wheel, { passive: false });
    rail.addEventListener("focusin", focusIn);
    rail.addEventListener("focusout", focusOut);
    document.addEventListener("visibilitychange", updatePlayback);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      animation?.cancel();
      resize.disconnect();
      observer.disconnect();
      window.clearTimeout(resumeTimer);
      rail.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", blur);
      rail.removeEventListener("wheel", wheel);
      rail.removeEventListener("focusin", focusIn);
      rail.removeEventListener("focusout", focusOut);
      document.removeEventListener("visibilitychange", updatePlayback);
      reducedMotion.removeEventListener("change", updatePlayback);
    };
  }, [autoPlay, direction, cards.length]);

  const renderCards = (copies: number[]) => copies.flatMap((copy) =>
    cards.map((preview) => (
      <PreviewCard
        key={copy + "-" + preview.number}
        preview={preview}
        onOpen={onOpen}
        duplicate={copy !== 1}
      />
    )),
  );

  return (
    <section className="preview-module" data-module={module.name} aria-label={module.name}>
      <div className="preview-module-head">
        <h3>{module.name}</h3>
      </div>
      <div className={"preview-rail" + (autoPlay ? " preview-rail-loop" : "")} ref={railRef}
        onClickCapture={(event) => {
          if (event.detail > 0 && Date.now() < suppressClickUntil.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickUntil.current = 0;
          }
        }}
        onContextMenu={(event) => {
          if (autoPlay) event.preventDefault();
        }}>
        {autoPlay
          ? <div className="preview-track" ref={trackRef}>{renderCards([0, 1, 2])}</div>
          : renderCards([1])}
      </div>
    </section>
  );
}

function PlanTrust() {
  return (
    <div className="plan-trust" aria-label="Compra segura, acesso imediato e material digital">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 3.5 5.5v6.3c0 4.7 3.5 8 8.5 10.2 5-2.2 8.5-5.5 8.5-10.2V5.5L12 2Z"/>
        <path d="m8 12 2.8 2.8L16 9.6"/>
      </svg>
      <span>Compra segura <i aria-hidden="true">·</i> Acesso imediato <i aria-hidden="true">·</i> Material digital</span>
    </div>
  );
}

function PaymentTrust() {
  return (
    <div className="payment-trust" aria-label="Informações de segurança do pagamento">
      <div className="satisfaction-trust">
        <div className="guarantee-medal" aria-hidden="true">
          <div className="guarantee-medal-face"><span>GARANTIA</span><strong>7</strong><span>DIAS</span><span className="medal-stars">✦ ✦ ✦</span></div>
        </div>
        <div className="guarantee-copy">
          <span className="guarantee-eyebrow">SUA COMPRA PROTEGIDA</span>
          <strong>Compre com segurança.<br/><em>7 dias de garantia.</em></strong>
          <p>Se o material não for para você, <b>solicite o reembolso integral em até 7 dias após a compra.</b></p>
        </div>
      </div>
      <div className="payment-trust-badges">
        <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 3.5 5.5v6.3c0 4.7 3.5 8 8.5 10.2 5-2.2 8.5-5.5 8.5-10.2V5.5L12 2Z"/><path d="m8 12 2.8 2.8L16 9.6"/></svg>Pagamento seguro</span>
        <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="7"/><path d="m9 10 2 2 4-4m-7 8-1 6 5-3 5 3-1-6"/></svg>Garantia de 7 dias</span>
        <span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>Privacidade</span>
        {/* Símbolo vetorial do Manual de Uso da Marca Pix (BCB, v1.6, pp. 6 e 10). */}
        <span><svg aria-hidden="true" className="official-pix-mark" viewBox="0 0 76.5080 76.5084" fill="#77B6A8"><path d="M17.4587 57.9444 C20.3737 57.9444 23.1157 56.8094 25.1777 54.7484 L36.3228 43.6044 C37.1047 42.8194 38.4688 42.8214 39.2507 43.6044 L50.4368 54.7894 C52.4977 56.8504 55.2397 57.9854 58.1547 57.9854 L60.3507 57.9854 L46.2357 72.1004 C41.8278 76.5084 34.6807 76.5084 30.2717 72.1004 L16.1157 57.9444 L17.4587 57.9444 Z"/><path d="M58.1550 18.5230 C55.2400 18.5230 52.4980 19.6580 50.4360 21.7180 L39.2510 32.9060 C38.4449 33.7120 37.1299 33.7150 36.3220 32.9050 L25.1769 21.7590 C23.1160 19.6990 20.3740 18.5640 17.4590 18.5640 L16.1169 18.5640 L30.2720 4.4080 C34.6810 0.0000 41.8279 0.0000 46.2360 4.4080 L60.3510 18.5230 L58.1550 18.5230 Z"/><path d="M4.4080 30.2721 L12.8400 21.8401 L17.4590 21.8401 C19.4700 21.8401 21.4380 22.6561 22.8590 24.0781 L34.0040 35.2231 C35.0460 36.2651 36.4170 36.7881 37.7860 36.7881 C39.1560 36.7881 40.5250 36.2651 41.5680 35.2241 L52.7550 24.0371 C54.1760 22.6151 56.1440 21.8001 58.1550 21.8001 L63.6270 21.8001 L72.1000 30.2721 C76.5080 34.6801 76.5080 41.8281 72.1000 46.2361 L63.6281 54.7081 L58.1550 54.7081 C56.1440 54.7081 54.1760 53.8931 52.7550 52.4711 L41.5690 41.2851 C39.5470 39.2661 36.0230 39.2641 34.0040 41.2861 L22.8590 52.4301 C21.4380 53.8521 19.4700 54.6681 17.4590 54.6681 L12.8390 54.6671 L4.4080 46.2361 C0.0000 41.8281 0.0000 34.6801 4.4080 30.2721 Z"/></svg>Pix</span>
      </div>

    </div>
  );
}

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const finalCtaRef = useRef<HTMLAnchorElement>(null);
  const [showFloatingCta, setShowFloatingCta] = useState(false);
  const [zoomed, setZoomed] = useState<{ src: string; alt: string; number: string } | null>(null);

  useEffect(() => {
    // Hide the floating CTA throughout the entire hero and pricing section,
    // as well as whenever the standalone final CTA is visible.
    const targets = [heroRef.current, document.getElementById("planos"), finalCtaRef.current].filter(
      (target): target is HTMLElement => target !== null,
    );
    if (!targets.length) return;
    const visible = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
        }
        setShowFloatingCta(visible.size === targets.length && ![...visible.values()].some(Boolean));
      },
      { threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  return (
    <div className="g-page" id="topo">
      <header ref={heroRef} className="hero hero-showcase">
        <div className="wrap">
          <a href="#topo" className="wordmark" aria-label="Salgados da Folia, início">
            <span aria-hidden="true">✦</span> SALGADOS DA FOLIA
          </a>
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="hero-tag">RECEITAS PARA A FOLIA 2027</span>
              <h1>
                50 Salgados da Folia para fazer em casa ou vender no <em>Carnaval 2027</em>
              </h1>
              <p className="lead">
                Prepare coxinhas crocantes, esfihas, empadas e muito mais com receitas ilustradas, e monte seu cardápio para a folia.
              </p>
            </div>
            <div className="showcase-layout">
              <div className="showcase-image-frame">
                <img
                  className="showcase-image"
                  src={mainImage.url}
                  width="1122"
                  height="1402"
                  fetchPriority="high"
                  decoding="async"
                  alt="Imagem principal original do produto 50 Salgados da Folia"
                />
              </div>
              <div className="actions showcase-actions">
                <a className="btn primary cta-shine" href="#plano-completo">Ver Plano Completo</a>
                <a className="btn secondary" href="#amostras">Conhecer as receitas</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="benefits" aria-label="Benefícios do material">
          <div className="wrap benefits-inner">
            <span><b aria-hidden="true">✓</b> 50 receitas ilustradas</span>
            <span><b aria-hidden="true">✓</b> Preparo em etapas</span>
            <span><b aria-hidden="true">✓</b> 6 bônus no Completo</span>
            <span><b aria-hidden="true">✓</b> Material digital</span>
          </div>
        </section>

        <Section id="amostras" label="AMOSTRAS DO MATERIAL" heading="Veja o que você vai preparar.">
          <p className="section-intro">
            20 amostras ilustradas no total: 12 de fritos, 6 de assados e 2 especiais. As fichas são amostras piloto, com rendimento estimado, e devem passar por validação antes de serem comercializadas.
          </p>
          <div className="preview-modules">
            {modules.map((module) => (
              <PreviewRail key={module.name} module={module} onOpen={(src, alt, number) => setZoomed({ src, alt, number })} />
            ))}
          </div>
        </Section>

        <Section id="conteudo" label="CONTEÚDO DA COLEÇÃO" heading="50 receitas divididas em três módulos.">
          <div className="module-summary">
            <article className="module-summary-card">
              <span className="module-number">01</span><p className="tag">MÓDULO 01</p><h3>30 fritos</h3><p>Opções clássicas e variadas para montar porções e mesas de festa.</p>
            </article>
            <article className="module-summary-card">
              <span className="module-number">02</span><p className="tag">MÓDULO 02</p><h3>12 assados</h3><p>Receitas de forno para diversificar o cardápio e o formato de serviço.</p>
            </article>
            <article className="module-summary-card">
              <span className="module-number">03</span><p className="tag">MÓDULO 03</p><h3>8 especiais</h3><p>Alternativas para quem deseja oferecer combinações diferentes.</p>
            </article>
          </div>
        </Section>

        <Section id="bonus" label="EXCLUSIVO DO COMPLETO" heading="Seis bônus para complementar sua coleção.">
          <p className="section-intro">
            Além das 50 receitas, o Plano Completo reúne materiais digitais para organizar o cardápio, a produção e as encomendas.
          </p>
          <div className="bonus-grid">
            {bonuses.map((bonus) => (
              <article className="bonus-card" key={bonus.number}>
                <img
                  className="bonus-image"
                  src={"/images/bonus/bonus-" + bonus.number + ".webp"}
                  alt=""
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
                <div className="bonus-copy">
                  <h3>{bonus.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Espaço reservado para feedbacks reais e autorizados. */}
        <Section id="depoimentos" label="DEPOIMENTOS" heading="Feedbacks" tone="tint" children={null} />

        <Section id="planos" label="ESCOLHA SEU PLANO" heading="Escolha a versão que combina com seu objetivo.">
          <div className="plans">
            <article className="plan plan-featured" id="plano-completo">
              <p className="plan-title">PLANO COMPLETO</p>
              <h3>50 Salgados da Folia</h3>
              <p className="plan-description">A coleção completa para preparar em casa ou organizar um cardápio para vender.</p>
              <img
                className="plan-product-image"
                src={mainImage.url}
                width="1122"
                height="1402"
                loading="lazy"
                decoding="async"
                alt="50 Salgados da Folia, coleção completa"
              />
              <ul>
                <li>50 receitas ilustradas</li>
                <li>30 fritos, 12 assados e 8 especiais</li>
                <li>6 bônus exclusivos do plano Completo</li>
                <li>Material digital para consulta</li>
              </ul>
              <div className="plan-bonuses">
                <p>Seus 6 bônus exclusivos:</p>
                <ul>
                  {bonuses.map((bonus) => (
                    <li key={bonus.number}><span aria-hidden="true">✓</span>{bonus.title}</li>
                  ))}
                </ul>
              </div>
              <div className="price">R$ 19,90 <small>pagamento único</small></div>
              <button type="button" className="btn primary" disabled>Pagamento indisponível nesta prévia</button>
              <PlanTrust />
            </article>
            <article className="plan">
              <p className="plan-title">PLANO BÁSICO</p>
              <h3>15 receitas clássicas</h3>
              <p className="plan-description">Uma seleção enxuta para começar com receitas tradicionais.</p>
              <div className="price">R$ 9,90 <small>pagamento único</small></div>
              <ul>
                <li>15 receitas clássicas</li>
                <li>Fichas com ingredientes e preparo</li>
                <li>Sem os bônus do plano Completo</li>
                <li>Material digital para consulta</li>
              </ul>
              <button type="button" className="btn secondary" disabled>Pagamento indisponível nesta prévia</button>
              <PlanTrust />
            </article>
          </div>
          <PaymentTrust />
          <p className="sample-note">Esta é uma prévia de apresentação. Nenhum pagamento ou checkout está ativo nesta página.</p>
        </Section>

        <Section id="faq" label="DÚVIDAS FREQUENTES" heading="Perguntas frequentes.">
          <div className="faq">
            {[
              ["Que tipos de salgados aparecem na coleção?", "A coleção está organizada em 30 fritos, 12 assados e 8 especiais."],
              ["As fichas têm medidas e modo de preparo?", "A proposta das fichas é reunir ingredientes, medidas, rendimento estimado, etapas ilustradas e dicas de produção."],
              ["É adequado para quem está começando?", "O material foi estruturado para consulta por iniciantes, mas cada receita exige atenção às etapas, aos equipamentos e aos cuidados de segurança alimentar."],
              ["Posso usar para preparar em casa ou vender?", "Sim. A proposta contempla preparo em casa e organização de lotes, porções, combos e encomendas. Não há garantia de resultados comerciais."],
              ["Qual é a diferença entre os planos?", "O Básico inclui 15 receitas clássicas e não inclui bônus. O Completo inclui 50 receitas e seis bônus exclusivos."],
              ["Como recebo o material?", "O produto é digital. O formato, o prazo e o fluxo de acesso devem ser os efetivamente informados pela plataforma no momento da compra."],
              ["Preciso de equipamentos específicos?", "Isso varia conforme a receita. Consulte os ingredientes e as etapas de cada ficha e utilize equipamentos adequados ao preparo."],
              ["As receitas já foram testadas e têm validade definida?", "As prévias visuais são materiais piloto e não devem ser tratadas como receitas validadas. Ingredientes, medidas, temperaturas, alergênicos, conservação e validade precisam ser conferidos antes da comercialização."]
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section id="oferta-final" label="SALGADOS DA FOLIA · CARNAVAL 2027" heading="Prepare suas receitas e organize o cardápio da folia." tone="tint">
          <div className="final-offer">
            <p>Conheça a coleção completa com 50 receitas ilustradas e seis bônus exclusivos.</p>
            <div className="actions final-actions">
              <a ref={finalCtaRef} className="btn primary cta-shine" href="#plano-completo">Ver Plano Completo <span aria-hidden="true">↑</span></a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="g-footer">
        <div className="wrap">
          <strong className="footer-brand"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m7.8 12 2.8 2.8 5.6-5.6"/></svg>50 Salgados da Folia · Carnaval 2027</strong>
          <span>Material digital de apoio. Receitas piloto sujeitas à validação.</span>
          <a href="#topo">Voltar ao topo ↑</a>
        </div>
      </footer>

      <a
        href="#plano-completo"
        className={"g-fixed" + (showFloatingCta ? "" : " is-hidden")}
        aria-hidden={!showFloatingCta}
        tabIndex={showFloatingCta ? 0 : -1}
      >
        Ver Plano Completo
      </a>

      {zoomed && (
        <div className="preview-lightbox" role="dialog" aria-modal="true" aria-label={zoomed.alt} onClick={() => setZoomed(null)}>
          <button className="lightbox-close" type="button" onClick={() => setZoomed(null)} aria-label="Fechar imagem">×</button>
          <div className="preview-art preview-art-zoom" data-sheet={zoomed.number} onClick={(event) => event.stopPropagation()}>
            <img src={zoomed.src} alt={zoomed.alt} />
            <span className="preview-unnumbered-badge" aria-hidden="true" />
          </div>
        </div>
      )}
    </div>
  );
}
