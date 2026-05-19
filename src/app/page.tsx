import Image from "next/image";
import {
  Accessibility,
  ArrowRight,
  BadgeCheck,
  Bike,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Car,
  ChevronDown,
  CircleHelp,
  FileBadge,
  Gavel,
  GraduationCap,
  HandCoins,
  HeartPulse,
  HomeIcon,
  Landmark,
  Leaf,
  LockKeyhole,
  Menu,
  Microscope,
  Search,
  ShieldCheck,
  Siren,
  Smartphone,
  Users,
  Volume2,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

const navItems = ["Governo", "Serviços", "Órgãos e Secretarias", "Comunicação", "Fale Conosco"];

const quickLinks = ["CNH", "IPVA", "Matrícula escolar", "Diário Oficial", "Concursos", "Nota MS"];

const audienceTabs = ["Cidadão", "Servidor público", "Empresa", "Gestão pública"];

const featuredServices = [
  {
    agency: "Secretaria de Fazenda",
    title: "Certidão tributária estadual",
    description: "Emita certidões, consulte débitos e acompanhe sua situação fiscal.",
    icon: FileBadge,
    tone: "blue",
  },
  {
    agency: "Secretaria de Saúde",
    title: "Fila ambulatorial",
    description: "Veja encaminhamentos, solicitações e previsão de atendimento.",
    icon: HeartPulse,
    tone: "green",
  },
  {
    agency: "Detran-MS",
    title: "Documento anual do veículo",
    description: "Acesse CRLV-e, licenciamento e dados atualizados do veículo.",
    icon: Car,
    tone: "yellow",
  },
  {
    agency: "Detran-MS",
    title: "Renovação da CNH",
    description: "Inicie a renovação da carteira e acompanhe cada etapa do pedido.",
    icon: WalletCards,
    tone: "blue",
  },
  {
    agency: "Segurança Pública",
    title: "Boletim de ocorrência on-line",
    description: "Registre ocorrências, recupere protocolos e consulte o andamento.",
    icon: ShieldCheck,
    tone: "green",
  },
  {
    agency: "Programa Mais Social",
    title: "Inclusão no benefício",
    description: "Confira regras, documentos necessários e situação da solicitação.",
    icon: Users,
    tone: "yellow",
  },
];

const categories: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Administração Pública", icon: Landmark },
  { label: "Agropecuária e Vida Rural", icon: Leaf },
  { label: "Arte e Cultura", icon: BookOpen },
  { label: "Assistência Social", icon: HandCoins },
  { label: "Ciência e Tecnologia", icon: Microscope },
  { label: "Comunicação e Transparência", icon: Volume2 },
  { label: "Direitos e Cidadania", icon: BadgeCheck },
  { label: "Educação e Pesquisa", icon: GraduationCap },
  { label: "Empresa e Comércio", icon: Building2 },
  { label: "Esporte e Lazer", icon: Bike },
  { label: "Habitação", icon: HomeIcon },
  { label: "Justiça", icon: Gavel },
  { label: "Saúde e Cuidado", icon: HeartPulse },
  { label: "Segurança", icon: Siren },
  { label: "Trânsito e Transportes", icon: Car },
  { label: "Trabalho e Previdência", icon: BriefcaseBusiness },
];

const news = [
  {
    tag: "Inclusão",
    date: "18 Maio 2026",
    title: "Governo amplia acesso à água em comunidades de Dourados",
    summary: "Nova etapa prioriza famílias em áreas rurais e reduz deslocamentos para abastecimento.",
    accent: "var(--ms-green)",
  },
  {
    tag: "Desenvolvimento",
    date: "18 Maio 2026",
    title: "Aluno formado pelo Voucher Desenvolvedor recebe reconhecimento",
    summary: "Programa estadual conecta formação técnica, empresas locais e novas oportunidades digitais.",
    accent: "var(--ms-yellow)",
  },
  {
    tag: "Segurança",
    date: "18 Maio 2026",
    title: "Novas viaturas reforçam atendimento nas regiões do Estado",
    summary: "Entrega fortalece patrulhamento, resposta rápida e presença das equipes nos municípios.",
    accent: "var(--ms-blue)",
  },
];

const apps: Array<{ name: string; description: string; icon: LucideIcon }> = [
  { name: "Educa MS", description: "Rotina escolar e serviços para estudantes", icon: GraduationCap },
  { name: "MS Digital", description: "Sua conta para acessar canais do Governo", icon: Smartphone },
  { name: "Detran-MS", description: "Veículos, CNH e atendimento de trânsito", icon: Car },
  { name: "Meu Governo", description: "Benefícios, protocolos e notificações", icon: BadgeCheck },
];

function Header() {
  return (
    <header className="site-header">
      <div className="skip-bar">
        <div className="shell skip-bar__inner">
          <div>
            <a href="#conteudo">Ir para conteúdo</a>
            <a href="#navegacao">Ir para navegação</a>
            <a href="#busca">Ir para busca</a>
          </div>
          <div>
            <a href="#">Ouvidoria</a>
            <a href="#">Transparência</a>
          </div>
        </div>
      </div>

      <div className="shell brand-row">
        <a className="brand-lockup" href="#" aria-label="MS.GOV.BR">
          <Image
            src="/brand/brasao-ms.webp"
            alt=""
            width={46}
            height={58}
            className="brand-lockup__crest"
            priority
          />
          <span>ms.gov.br</span>
        </a>
        <div className="brand-row__actions">
          <a href="#">f</a>
          <a href="#">x</a>
          <a href="#">ig</a>
          <a href="#">yt</a>
          <button type="button" className="icon-button" aria-label="Abrir menu">
            <Menu size={20} />
          </button>
        </div>
      </div>

      <nav className="main-nav" aria-label="Navegação principal" id="navegacao">
        <div className="shell main-nav__inner">
          <a className="main-nav__home" href="#" aria-label="Página inicial">
            <HomeIcon size={20} />
          </a>
          {navItems.map((item) => (
            <a href="#servicos" key={item}>
              {item}
            </a>
          ))}
          <a className="login-button" href="#">
            Entrar
          </a>
        </div>
      </nav>
    </header>
  );
}

function SectionHeading({
  label,
  title,
  children,
}: {
  label?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      {label ? <p>{label}</p> : null}
      <h2>{title}</h2>
      {children ? <span>{children}</span> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="page" id="conteudo">
      <Header />

      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Portal oficial de serviços</p>
            <h1 id="hero-title">Resolva serviços do Estado em um só lugar.</h1>
            <p>
              Busque, acesse e acompanhe canais digitais de Mato Grosso do Sul com menos
              etapas e mais clareza.
            </p>
            <div className="hero__meta" aria-label="Indicadores do portal">
              <span>
                <strong>1.219</strong>
                serviços publicados
              </span>
              <span>
                <strong>870.888</strong>
                usuários cadastrados
              </span>
            </div>
          </div>

          <div className="search-panel" id="busca">
            <div className="search-panel__top">
              <div>
                <p>Busca de serviços</p>
                <h2>O que você precisa hoje?</h2>
              </div>
              <Accessibility size={24} aria-hidden />
            </div>

            <form className="service-search">
              <label htmlFor="service-search" className="sr-only">
                Buscar serviço
              </label>
              <Search size={22} aria-hidden />
              <input id="service-search" type="search" placeholder="Ex: CNH, matrícula escolar, IPVA..." />
              <button type="submit">Buscar serviço</button>
            </form>

            <div className="quick-links" aria-label="Buscas rápidas">
              {quickLinks.map((link) => (
                <a href="#" key={link}>
                  {link}
                </a>
              ))}
            </div>

            <div className="audience-tabs" aria-label="Público do serviço">
              {audienceTabs.map((tab, index) => (
                <button type="button" className={index === 0 ? "is-active" : ""} key={tab}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="alert-strip" aria-label="Aviso">
        <div className="shell alert-strip__inner">
          <span>IPVA 2026</span>
          <strong>Parcela com vencimento em 29/05.</strong>
          <a href="#">
            Consultar agora <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="shell services-section" id="servicos">
        <div className="services-section__intro">
          <SectionHeading label="Mais acessados" title="Serviços em destaque">
            Canais frequentes, agrupados para leitura rápida e escolha segura.
          </SectionHeading>
          <a className="text-link" href="#">
            Ver todos os serviços <ArrowRight size={16} />
          </a>
        </div>

        <div className="service-list">
          {featuredServices.map((service) => {
            const Icon = service.icon;
            return (
              <a className={`service-item service-item--${service.tone}`} href="#" key={service.title}>
                <span className="service-item__icon">
                  <Icon size={24} />
                </span>
                <span className="service-item__content">
                  <span>{service.agency}</span>
                  <strong>{service.title}</strong>
                  <small>{service.description}</small>
                </span>
                <ArrowRight size={20} className="service-item__arrow" />
              </a>
            );
          })}
        </div>
      </section>

      <section className="category-band">
        <div className="shell">
          <SectionHeading label="Navegação por assunto" title="Categorias">
            Encontre serviços pela área de interesse.
          </SectionHeading>

          <div className="category-grid">
            {categories.map(({ label, icon: Icon }) => (
              <a href="#" key={label}>
                <Icon size={22} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="shell news-section">
        <div className="news-section__top">
          <SectionHeading label="Atualizações" title="Notícias">
            Ações recentes do Governo do Estado.
          </SectionHeading>
          <a className="outline-button" href="#">
            Ver todas
          </a>
        </div>

        <div className="news-grid">
          {news.map((item) => (
            <article className="news-card" key={item.title}>
              <div className="news-card__media" style={{ "--accent": item.accent } as React.CSSProperties}>
                <Image src="/brand/govms-logo.webp" alt="" width={220} height={58} />
              </div>
              <div className="news-card__body">
                <p>
                  <strong>{item.tag}</strong>
                  <span>{item.date}</span>
                </p>
                <h3>{item.title}</h3>
                <small>{item.summary}</small>
                <a href="#">
                  Continue lendo <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="indicator-band">
        <div className="shell indicator-band__inner">
          <div>
            <p className="eyebrow">Indicadores</p>
            <h2>Serviços digitais acompanhados em tempo real.</h2>
          </div>
          <div className="indicator-band__cards">
            <span>
              <strong>1.219</strong>
              serviços no portal
            </span>
            <span>
              <strong>870.888</strong>
              usuários cadastrados
            </span>
          </div>
        </div>
      </section>

      <section className="shell apps-section">
        <SectionHeading label="Aplicativos" title="Apps do governo">
          Atalhos móveis para as rotinas mais usadas.
        </SectionHeading>

        <div className="apps-grid">
          {apps.map(({ name, description, icon: Icon }) => (
            <a href="#" key={name}>
              <span>
                <Icon size={25} />
              </span>
              <strong>{name}</strong>
              <small>{description}</small>
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell site-footer__links">
          {[
            ["Sobre o MS.GOV.BR", "Saiba Mais", "Perguntas Frequentes", "Avalie o Portal"],
            ["Conheça MS", "Terra de Riquezas", "História", "Turismo"],
            ["Informações", "Agência de Notícias", "Imprensa", "Diário Oficial"],
            ["Navegação", "Acessibilidade", "Mapa do site", "LGPD"],
            ["Serviços", "Concursos Públicos", "Compras Públicas", "Transparência"],
          ].map(([title, ...links]) => (
            <div key={title}>
              <h3>{title}</h3>
              {links.map((link) => (
                <a href="#" key={link}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="site-footer__address">
          <div className="shell site-footer__address-inner">
            <p>
              Governadoria do Estado de Mato Grosso do Sul, Av. do Poeta Manoel de Barros,
              Parque dos Poderes, Campo Grande, MS.
            </p>
            <Image src="/brand/govms-logo.webp" alt="Governo de Mato Grosso do Sul" width={220} height={58} />
          </div>
        </div>

        <div className="site-footer__bottom">
          SETDIG | Secretaria-Executiva de Transformação Digital
        </div>
      </footer>

      <div className="floating-tools" aria-label="Ferramentas rápidas">
        <a href="#conteudo" aria-label="Voltar ao topo">
          <ChevronDown size={20} />
        </a>
        <a href="#" aria-label="Ajuda">
          <CircleHelp size={20} />
        </a>
        <a href="#" aria-label="Segurança">
          <LockKeyhole size={20} />
        </a>
      </div>
    </main>
  );
}
