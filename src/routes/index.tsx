import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import styles from "../geladinhos.css?url";

const title =
  "Kit de Salgados de Carnaval | Receitas, custos e combos";
const description =
  "Receitas organizadas por lote para fazer em família ou montar um cardápio para vender no Carnaval, com método de produção por lote e precificação.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "stylesheet", href: styles }],
  }),
  component: Index,
});

const contents = [
  [
    "01",
    "Receitas organizadas por lote",
    "Fichas com ingredientes, preparo e rendimento para adaptar à sua produção.",
  ],
  [
    "02",
    "Planilha de custo",
    "Registre ingredientes, embalagens, rendimento e perdas para visualizar o custo por porção.",
  ],
  [
    "03",
    "Sugestões de embalagem",
    "Referências para organizar porções, combos e transporte conforme o produto.",
  ],
  [
    "04",
    "Cardápio com três combos",
    "Uma base de cardápio para apresentar opções e ajustar composição e preço aos seus custos.",
  ],
];
const faq = [
  [
    "Serve para quem já recebe encomendas?",
    "Sim. A proposta é ajudar quem já produz ou vende a organizar receitas por lote, custos, embalagens e combos.",
  ],
  [
    "Como funciona o cálculo de custo?",
    "Informe custos de ingredientes e embalagens, rendimento e perdas. A simulação mostra o custo do lote e por porção. Considere também mão de obra, energia, transporte e taxas.",
  ],
  [
    "Preciso de equipamentos específicos?",
    "Isso depende dos salgados escolhidos, do volume de produção e da estrutura que você já utiliza. A prévia não define uma lista universal.",
  ],
  [
    "O material ensina conservação?",
    "Orientações de conservação devem seguir referências técnicas e sanitárias validadas. Esta prévia não estabelece prazos de validade.",
  ],
  [
    "Como organizar a entrega?",
    "Planeje embalagem, quantidade, identificação do pedido e transporte de acordo com o produto e as condições adequadas de conservação.",
  ],
  [
    "O material é físico ou digital?",
    "A proposta é um material digital para consulta em celular ou computador, com fichas por lote, planilha de custos, sugestões de embalagem e cardápio com três combos.",
  ],
  [
    "Os números apresentados são reais?",
    "Não. Os valores são exemplos ilustrativos. Substitua-os pelos custos e rendimentos da sua produção.",
  ],
  [
    "Já posso comprar?",
    "Ainda não. Esta é uma prévia para revisão e não recebe pagamentos.",
  ],
];
const brl = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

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
    <section
      className={`block ${tone}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <div className="section-head">
          <p className="tag">{label}</p>
          <h2 id={`${id}-title`}>{heading}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Sample() {
  const [produced, setProduced] = useState("30");
  const [loss, setLoss] = useState("2");
  const [ingredients, setIngredients] = useState("31.5");
  const [packing, setPacking] = useState("7");
  const valid =
    [produced, loss, ingredients, packing].every(
      (v) => v.trim() !== "" && Number.isFinite(Number(v)) && Number(v) >= 0,
    ) &&
    Number.isInteger(Number(produced)) &&
    Number.isInteger(Number(loss)) &&
    Number(produced) > Number(loss);
  const units = Number(produced) - Number(loss);
  const cost = Number(ingredients) + Number(packing);
  return (
    <div className="sample">
      <div className="sample-copy">
        <p className="tag">EXEMPLO ILUSTRATIVO</p>
        <h3>Quanto custa cada porção?</h3>
        <p>
          Altere os números e veja o custo por porção vendável. Neste exemplo,
          contamos todo o custo do lote, inclusive das unidades que não serão
          vendidas.
        </p>
        <small>Não inclui energia, mão de obra, taxas ou transporte.</small>
      </div>
      <div className="calc">
        <div className="fields">
          <label>
            Porções produzidas
            <input
              type="number"
              min={1}
              step={1}
              value={produced}
              onChange={(e) => setProduced(e.target.value)}
            />
          </label>
          <label>
            Perdas (porções)
            <input
              type="number"
              min={0}
              step={1}
              value={loss}
              onChange={(e) => setLoss(e.target.value)}
            />
          </label>
          <label>
            Ingredientes (R$)
            <input
              type="number"
              min={0}
              step="0.01"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </label>
          <label>
            Embalagens (R$)
            <input
              type="number"
              min={0}
              step="0.01"
              value={packing}
              onChange={(e) => setPacking(e.target.value)}
            />
          </label>
        </div>
        <output aria-live="polite">
          {valid ? (
            <>
              <span>
                {units} porções aproveitáveis · lote de {brl(cost)}
              </span>
              <strong>
                {brl(cost / units)} <small>por porção</small>
              </strong>
            </>
          ) : (
            <span>
              Informe custos não negativos e uma quantidade produzida maior que
              as perdas, em unidades inteiras.
            </span>
          )}
        </output>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="g-page" id="topo">
      <header className="hero">
        <div className="wrap">
          <a href="#topo" className="wordmark">
            <span aria-hidden="true">✦</span> 41 GELADINHOS{" "}
            <strong>GOURMET</strong>
          </a>
          <div className="hero-inner">
            <p className="tag hero-tag">PRÉVIA DE PRODUTO DIGITAL · CARNAVAL</p>
            <h1>
              Kit de Salgados para Carnaval{" "}
              <em>e calcule o custo por porção.</em>
            </h1>
            <p className="lead">
              Escolha os sabores com a família ou use o mesmo guia para fazer
              renda extra: monte seu cardápio, prepare por lote e calcule quanto
              cobrar.
            </p>
            <div className="snack-mockup" role="img" aria-label="Mockup ilustrativo do Kit de Salgados com fichas de lote, custos e combos"><div className="mock-paper mock-back"><small>FICHA DE PRODUÇÃO</small><b>Rendimento por lote</b><span>Ingredientes · preparo · porções</span><i/><i/><i/></div><div className="mock-phone"><div className="mock-phone-top">KIT DE SALGADOS <span>● ● ●</span></div><div className="mock-cover"><small>GUIA DIGITAL</small><strong>Combos de<br/>Carnaval</strong><span>RECEITAS · CUSTOS · PRODUÇÃO</span><div className="snack-shapes"><b>✦</b><b>◒</b><b>✦</b></div></div><div className="mock-phone-bottom"><b>Ficha de lote</b><span>Rendimento e custo por porção</span><i/></div></div><div className="mock-paper mock-front"><small>EXEMPLO ILUSTRATIVO</small><b>Combo Folia</b><strong>25 porções</strong><span>Composição e custo editáveis</span><div className="mock-dots"><i/><i/><i/></div></div></div>
            <div className="actions">
              <a className="btn primary" href="#plano-completo">
                Ver Plano Completo <span aria-hidden="true">↓</span>
              </a>
              <a className="btn secondary" href="#amostras">
                Ver ficha e combos
              </a>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="benefits" aria-label="Benefícios">
          <div className="wrap benefits-inner">
            <span>✓ Receitas por lote</span>
            <span>✓ Cálculo de custos</span>
            <span>✓ Embalagens e três combos</span>
          </div>
        </section>
        <Section
          id="amostras"
          label="AMOSTRAS DO MATERIAL"
          heading="Veja como organizar um lote e um combo."
        >
          <div className="cards" style={{ marginBottom: 20 }}>
            <article className="card">
              <p className="tag">FICHA DE LOTE · EXEMPLO</p>
              <h3>Produção organizada</h3>
              <p>Quantidade prevista, ingredientes, rendimento aproveitável e custo de embalagem reunidos em uma ficha.</p>
            </article>
            <article className="card">
              <p className="tag">COMBO · EXEMPLO</p>
              <h3>Combo Folia</h3>
              <p>Composição demonstrativa para apresentar variedade, quantidade e preço calculado.</p>
            </article>
            <article className="card">
              <p className="tag">EXEMPLO ILUSTRATIVO</p>
              <h3>Ficha de lote</h3>
              <p>Valores fictícios, apenas para demonstrar a organização.</p>
            </article>
          </div>
          <Sample />
        </Section>
        <Section
          id="metodo"
          label="MÉTODO"
          heading="Organize a produção antes de aceitar o próximo pedido."
          tone="teal"
        >
          <div className="compare">
            <article className="card">
              <h3>Quando cada pedido é anotado de um jeito</h3>
              <p>
                Escolha os sabores com a família, use o rendimento da ficha para
                ajustar a quantidade e prepare o lote para compartilhar.
              </p>
            </article>
            <article className="card">
              <h3>Com fichas e planejamento</h3>
              <p>
                Comece com três a cinco sabores, faça um lote piloto, anote
                custos e perdas, defina preços e combos e reponha conforme a
                procura.
              </p>
            </article>
          </div>
        </Section>
        <Section
          id="conteudo"
          label="POR DENTRO DO KIT"
          heading="O que está previsto no Kit de Salgados."
        >
          <div className="cards">
            {contents.map(([no, name, body]) => (
              <article className="card" key={no}>
                <p className="tag">{no}</p>
                <h3>{name}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section
          id="comparacao"
          label="COMPARAÇÃO DE PROCESSO"
          heading="Do controle disperso para uma rotina documentada."
          tone="tint"
        >
          <div className="compare">
            <article className="card">
              <h3>Processo sem ficha</h3>
              <ul>
                <li>Custos anotados em lugares diferentes.</li>
                <li>Rendimento nem sempre registrado.</li>
                <li>Embalagem pode ficar fora da conta.</li>
              </ul>
            </article>
            <article className="card highlight">
              <h3>Processo com o material</h3>
              <ul>
                <li>Ingredientes e embalagens na mesma ficha.</li>
                <li>Rendimento e perdas registrados.</li>
                <li>Base organizada para avaliar combos.</li>
              </ul>
            </article>
          </div>
        </Section>
        <Section
          id="material"
          label="MATERIAL DIGITAL"
          heading="Consulte as fichas durante o planejamento."
          tone="teal"
        >
          <div className="material">
            <div className="material-icon" aria-hidden="true">
              ▤
            </div>
            <p>
              Ficha para consultar durante o preparo, calculadora para atualizar
              os custos e um cardápio para mostrar os sabores. Tudo pensado para
              trabalhar com seus próprios números.
            </p>
          </div>
        </Section>
        {/* Bônus e depoimentos ficam ocultos até haver material aprovado; preservar estes pontos de inserção. */}
        <Section id="bonus" label="BÔNUS" heading="Materiais extras, se aprovados para esta versão."><div className="pending-note"><strong>Conteúdo pendente de confirmação.</strong><p>Nenhum bônus foi anunciado nesta prévia. O espaço será preenchido somente após aprovação do conteúdo e dos arquivos correspondentes.</p></div></Section>
        <Section
          id="passo-a-passo"
          label="COMO USAR"
          heading="Da receita ao combo planejado."
        >
          <ol className="cards steps">
            {[
              "Escolha as receitas e defina o lote",
              "Registre ingredientes, rendimento e perdas",
              "Some embalagem e calcule o custo por porção",
              "Monte e revise os três combos do cardápio",
            ].map((step, i) => (
              <li className="card" key={step}>
                <span className="step-no">{i + 1}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
        </Section>
        <Section id="depoimentos" label="DEPOIMENTOS" heading="Relatos de clientes, quando houver autorização."><div className="pending-note"><strong>Depoimentos não inseridos.</strong><p>Esta seção permanece reservada. Só serão publicados relatos reais, verificáveis e autorizados.</p></div></Section>
        <Section
          id="planos"
          label="PLANO COMPLETO"
          heading="Conheça a proposta do material completo."
          tone="tint"
        >
          <article id="plano-completo" className="plan">
            <p className="tag">PLANO COMPLETO · PRÉVIA</p>
            <h3>Kit de Salgados para Carnaval</h3>
            <ul>
              {contents.map(([, name]) => (
                <li key={name}>✓ {name}</li>
              ))}
            </ul>
            <button type="button" className="btn primary" disabled>
              Pagamento indisponível nesta prévia
            </button>
          </article>
        </Section>
        <Section
          id="informacoes"
          label="INFORMAÇÕES IMPORTANTES"
          heading="Use os seus próprios dados para planejar."
        >
          <p className="section-text">
            Custos variam conforme região, porção e fornecedor. A simulação é
            ilustrativa, sem garantia de renda ou margem. Esta página não recebe
            pagamentos.
          </p>
        </Section>
        <Section
          id="faq"
          label="PERGUNTAS FREQUENTES"
          heading="Tire suas dúvidas."
          tone="tint"
        >
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Section>
        <Section
          id="oferta-final"
          label="KIT DE SALGADOS PARA CARNAVAL"
          heading="Organize receitas, custos e combos antes do próximo evento."
          tone="teal"
        >
          <div className="actions">
            <a className="btn primary" href="#plano-completo">
              Ver Plano Completo <span aria-hidden="true">↓</span>
            </a>
          </div>
        </Section>
      </main>
      <footer className="g-footer">
        <div className="wrap">
          <strong>Kit de Salgados para Carnaval</strong>
          <a href="#topo">Voltar ao topo ↑</a>
        </div>
      </footer>
      <a href="#plano-completo" className="g-fixed">
        Ver Plano Completo <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
