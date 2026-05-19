const featuredServices = [
  {
    agency: "Secretaria de Fazenda",
    title: "Certidão tributária estadual",
    description: "Emissão de certidões e consulta de débitos estaduais.",
    icon: "CT",
  },
  {
    agency: "Secretaria de Saúde",
    title: "Fila ambulatorial",
    description: "Acompanhe solicitações, encaminhamentos e atendimento.",
    icon: "SA",
  },
  {
    agency: "Detran-MS",
    title: "Documento anual do veículo",
    description: "Acesse CRLV-e, licenciamento e dados do veículo.",
    icon: "DV",
  },
  {
    agency: "Detran-MS",
    title: "Renovação da CNH",
    description: "Inicie o pedido de renovação da carteira de habilitação.",
    icon: "CN",
  },
  {
    agency: "Segurança Pública",
    title: "Boletim de ocorrência on-line",
    description: "Registre ocorrências e acompanhe protocolos digitais.",
    icon: "BO",
  },
  {
    agency: "Programa Mais Social",
    title: "Inclusão no benefício",
    description: "Consulte regras, documentos e situação da solicitação.",
    icon: "MS",
  },
];

const audienceTabs = ["Cidadão", "Servidor", "Empresa", "Gestão"];

const quickLinks = [
  "CNH",
  "IPVA",
  "Matrícula escolar",
  "Transparência",
  "Diário Oficial",
  "Concursos",
];

const categories = [
  "Administração Pública",
  "Agropecuária e Vida Rural",
  "Arte e Cultura",
  "Assistência Social",
  "Ciência e Tecnologia",
  "Comunicação e Transparência",
  "Direitos e Cidadania",
  "Educação e Pesquisa",
  "Empresa e Comércio",
  "Energia",
  "Esporte e Lazer",
  "Finanças e Impostos",
  "Habitação",
  "Infraestrutura",
  "Meio Ambiente",
  "Saúde e Cuidado",
  "Segurança",
  "Trânsito e Transportes",
];

const news = [
  {
    tag: "Inclusão",
    date: "18 Maio 2026",
    title: "Obra amplia o acesso à água em comunidades de Dourados",
  },
  {
    tag: "Desenvolvimento",
    date: "18 Maio 2026",
    title: "Formação tecnológica de MS ganha reconhecimento internacional",
  },
  {
    tag: "Segurança",
    date: "18 Maio 2026",
    title: "Novas viaturas reforçam o atendimento em regiões do Estado",
  },
];

const apps = ["Educa MS", "MS Digital", "Detran-MS", "Meu Governo"];

function Logo() {
  return (
    <a
      aria-label="MS.GOV.BR"
      className="inline-flex h-14 items-center rounded-full px-1 text-white md:h-16"
      href="#"
    >
      <span className="rounded-l-full bg-[#FFD500] px-5 py-3 text-[28px] font-black leading-none text-[#004F9F] md:text-[38px]">
        MS.
      </span>
      <span className="rounded-r-full bg-white px-5 py-3 text-[28px] font-black leading-none text-[#004F9F] md:text-[38px]">
        GOV.BR
      </span>
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      {eyebrow ? (
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#009E3D]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-3xl font-black tracking-[-0.02em] text-[#373435] md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#686A6E]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Header() {
  return (
    <header className="bg-[#004F9F] text-white">
      <div className="hidden border-b border-white/15 text-[11px] font-black uppercase tracking-[0.12em] md:block">
        <div className="mx-auto flex h-8 w-full max-w-[1440px] items-center justify-between px-6">
          <div className="flex gap-8 text-white/85">
            <a href="#conteudo">Ir para conteúdo</a>
            <a href="#navegacao">Ir para navegação</a>
            <a href="#busca">Ir para busca</a>
          </div>
          <div className="flex gap-8">
            <a href="#">Ouvidoria</a>
            <a href="#">Transparência</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[92px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 py-4 md:px-6">
        <Logo />
        <div className="hidden items-center gap-2 md:flex">
          {["f", "x", "in", "yt"].map((item) => (
            <a
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-black ring-1 ring-white/15 transition hover:bg-white hover:text-[#004F9F]"
              href="#"
              key={item}
            >
              {item}
            </a>
          ))}
        </div>
        <button className="inline-flex h-11 items-center rounded-md bg-white px-5 text-sm font-black text-[#004F9F] md:hidden">
          Menu
        </button>
      </div>

      <nav
        aria-label="Navegação principal"
        className="border-t border-white/15 bg-[#003F80]"
        id="navegacao"
      >
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 overflow-x-auto px-5 md:px-6">
          {["Governo", "Serviços", "Órgãos", "Notícias", "Fale Conosco"].map(
            (item) => (
              <a
                className="shrink-0 rounded-md px-4 py-2 text-sm font-bold text-white/90 transition hover:bg-white/10"
                href="#servicos"
                key={item}
              >
                {item}
              </a>
            ),
          )}
          <a
            className="ml-auto hidden h-9 shrink-0 items-center rounded-md bg-white px-5 text-sm font-black text-[#004F9F] md:inline-flex"
            href="#"
          >
            Entrar
          </a>
        </div>
      </nav>
    </header>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F6F8] text-[#373435]" id="conteudo">
      <Header />

      <section className="border-b border-[#E6E7E8] bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-8 md:px-6 lg:py-10">
          <div className="grid gap-6 lg:grid-cols-[0.76fr_1.24fr]">
            <aside className="rounded-[8px] border border-[#E6E7E8] bg-[#F8FAFC] p-6 md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#009E3D]">
                Portal oficial
              </p>
              <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-[-0.025em] text-[#004F9F] md:text-5xl">
                Encontre, solicite e acompanhe serviços do Estado.
              </h1>
              <p className="mt-5 text-lg font-medium leading-8 text-[#56585C]">
                Uma porta de entrada clara para cidadãos, empresas e servidores
                acessarem canais digitais de Mato Grosso do Sul.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="border-l-4 border-[#FFD500] bg-white p-4">
                  <strong className="block text-3xl font-black text-[#004F9F]">
                    1219
                  </strong>
                  <span className="text-sm font-bold text-[#686A6E]">
                    serviços publicados
                  </span>
                </div>
                <div className="border-l-4 border-[#009E3D] bg-white p-4">
                  <strong className="block text-3xl font-black text-[#004F9F]">
                    870k
                  </strong>
                  <span className="text-sm font-bold text-[#686A6E]">
                    usuários cadastrados
                  </span>
                </div>
              </div>
            </aside>

            <div
              className="rounded-[8px] border border-[#DDE3EA] bg-white p-5 shadow-[0_22px_70px_rgba(0,79,159,0.1)] md:p-8"
              id="busca"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#004F9F]">
                    Busca inteligente
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-[-0.015em] md:text-3xl">
                    Qual serviço você precisa acessar hoje?
                  </h2>
                </div>
                <a
                  className="inline-flex h-11 w-fit items-center rounded-md border border-[#004F9F] px-4 text-sm font-black text-[#004F9F]"
                  href="#servicos"
                >
                  Ver destaques
                </a>
              </div>

              <div className="mt-6 grid gap-3 rounded-[8px] bg-[#EEF4FB] p-3 md:grid-cols-[1fr_auto]">
                <input
                  className="h-16 rounded-md border border-white bg-white px-5 text-lg font-semibold outline-none transition placeholder:text-[#7A8088] focus:border-[#004F9F]"
                  id="service-search"
                  placeholder="Ex: CNH, matrícula escolar, IPVA..."
                  type="search"
                />
                <button className="h-16 rounded-md bg-[#004F9F] px-8 text-sm font-black uppercase tracking-[0.05em] text-white transition hover:bg-[#003F80]">
                  Buscar serviço
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {quickLinks.map((link) => (
                  <a
                    className="rounded-full border border-[#DDE3EA] px-4 py-2 text-sm font-bold text-[#004F9F] transition hover:border-[#004F9F] hover:bg-[#EEF4FB]"
                    href="#"
                    key={link}
                  >
                    {link}
                  </a>
                ))}
              </div>

              <div className="mt-8 grid gap-3 md:grid-cols-4">
                {audienceTabs.map((tab, index) => (
                  <button
                    className={`min-h-20 rounded-[8px] border px-4 text-left text-sm font-black uppercase tracking-[0.04em] ${
                      index === 0
                        ? "border-[#004F9F] bg-[#004F9F] text-white"
                        : "border-[#E6E7E8] bg-white text-[#373435]"
                    }`}
                    key={tab}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-12 md:px-6 md:py-16 lg:grid-cols-[0.32fr_0.68fr]"
        id="servicos"
      >
        <SectionTitle
          eyebrow="Mais acessados"
          title="Serviços em destaque"
          description="Os serviços continuam organizados pela mesma lógica do portal atual, mas com leitura mais direta e menos ruído visual."
        />

        <div className="grid gap-3">
          {featuredServices.map((service) => (
            <a
              className="group grid gap-4 rounded-[8px] border border-[#E1E6EC] bg-white p-5 transition hover:border-[#004F9F] hover:shadow-[0_16px_42px_rgba(0,79,159,0.12)] md:grid-cols-[72px_1fr_auto] md:items-center"
              href="#"
              key={service.title}
            >
              <span className="grid h-14 w-14 place-items-center rounded-md bg-[#EEF4FB] text-sm font-black text-[#004F9F] group-hover:bg-[#FFD500] group-hover:text-[#373435]">
                {service.icon}
              </span>
              <span>
                <span className="block text-xs font-black uppercase tracking-[0.1em] text-[#004F9F]">
                  {service.agency}
                </span>
                <strong className="mt-1 block text-xl font-black leading-7 text-[#373435]">
                  {service.title}
                </strong>
                <span className="mt-1 block text-sm font-medium leading-6 text-[#686A6E]">
                  {service.description}
                </span>
              </span>
              <span className="hidden rounded-full bg-[#F4F6F8] px-4 py-2 text-sm font-black text-[#004F9F] md:inline-flex">
                Acessar
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16">
          <SectionTitle
            eyebrow="Navegação por assunto"
            title="Categorias"
            description="Uma área mais compacta para encontrar o assunto sem transformar a página em uma grade pesada."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category, index) => (
              <a
                className="group flex min-h-16 items-center gap-4 rounded-[8px] border border-[#E1E6EC] bg-[#FBFCFD] p-4 transition hover:border-[#004F9F] hover:bg-white"
                href="#"
                key={category}
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    index % 3 === 0
                      ? "bg-[#004F9F]"
                      : index % 3 === 1
                        ? "bg-[#009E3D]"
                        : "bg-[#FFD500]"
                  }`}
                />
                <strong className="text-sm font-black leading-5 text-[#373435]">
                  {category}
                </strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Atualizações"
            title="Notícias do Governo"
            description="Espaço editorial para destacar ações recentes com leitura rápida."
          />
          <a
            className="mb-8 inline-flex h-11 w-fit items-center rounded-md bg-[#004F9F] px-5 text-sm font-black uppercase tracking-[0.04em] text-white"
            href="#"
          >
            Ver todas
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {news.map((item, index) => (
            <article
              className="rounded-[8px] border border-[#E1E6EC] bg-white p-5 shadow-[0_16px_42px_rgba(55,52,53,0.07)]"
              key={item.title}
            >
              <div
                className={`mb-5 h-2 w-24 rounded-full ${
                  index === 0
                    ? "bg-[#009E3D]"
                    : index === 1
                      ? "bg-[#FFD500]"
                      : "bg-[#004F9F]"
                }`}
              />
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-sm bg-[#EEF4FB] px-2 py-1 text-[10px] font-black uppercase text-[#004F9F]">
                  {item.tag}
                </span>
                <span className="text-xs font-bold text-[#777A7F]">
                  {item.date}
                </span>
              </div>
              <h3 className="text-xl font-black leading-7 tracking-[-0.01em] text-[#373435]">
                {item.title}
              </h3>
              <a
                className="mt-7 inline-flex text-sm font-black uppercase tracking-[0.05em] text-[#004F9F]"
                href="#"
              >
                Continue lendo
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#004F9F] text-white">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-12 md:grid-cols-[1fr_auto] md:items-center md:px-6">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.02em]">
              Indicadores do portal
            </h2>
            <p className="mt-3 text-base font-semibold text-white/82">
              Acompanhe a evolução dos canais digitais do Estado.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["1219", "Serviços"],
              ["870888", "Usuários"],
            ].map(([value, label]) => (
              <div className="min-w-52 rounded-[8px] bg-white p-5 text-[#004F9F]" key={label}>
                <strong className="block text-4xl font-black">{value}</strong>
                <span className="mt-2 block text-sm font-black text-[#686A6E]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16">
        <SectionTitle
          eyebrow="Aplicativos"
          title="Apps do governo"
          description="Atalhos para serviços móveis recomendados."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apps.map((app, index) => (
            <a
              className="flex min-h-36 items-end justify-between rounded-[8px] border border-[#E1E6EC] bg-white p-5 shadow-[0_16px_42px_rgba(55,52,53,0.07)]"
              href="#"
              key={app}
            >
              <strong className="max-w-36 text-2xl font-black leading-7 tracking-[-0.02em] text-[#373435]">
                {app}
              </strong>
              <span
                className={`grid h-14 w-14 place-items-center rounded-md text-base font-black ${
                  index % 2 === 0
                    ? "bg-[#009E3D] text-white"
                    : "bg-[#004F9F] text-[#FFD500]"
                }`}
              >
                {app
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 3)}
              </span>
            </a>
          ))}
        </div>
      </section>

      <footer className="bg-[#E6E7E8]" id="rodape">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-10 md:grid-cols-5 md:px-6">
          {[
            ["Sobre o MS.GOV.BR", "Saiba Mais", "Perguntas Frequentes", "Avalie o Portal"],
            ["Conheça MS", "Terra de Riquezas", "História", "Turismo"],
            ["Informações", "Agência de Notícias", "Imprensa", "Diário Oficial"],
            ["Navegação", "Acessibilidade", "Mapa do site", "LGPD"],
            ["Serviços", "Concursos Públicos", "Compras Públicas", "Transparência"],
          ].map(([title, ...links]) => (
            <div key={title}>
              <h3 className="text-sm font-black uppercase tracking-[0.08em] text-[#373435]">
                {title}
              </h3>
              <div className="mt-4 grid gap-2">
                {links.map((link) => (
                  <a
                    className="text-sm font-semibold text-[#686A6E] hover:text-[#004F9F]"
                    href="#"
                    key={link}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#D3D5D7] bg-white">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-6">
            <p className="max-w-xl text-sm font-semibold leading-6 text-[#686A6E]">
              Governadoria do Estado de Mato Grosso do Sul - Av. do Poeta
              Manoel de Barros, Parque dos Poderes, Campo Grande - MS.
            </p>
            <div className="rounded-full bg-[#004F9F] px-5 py-3 text-xl font-black text-white">
              <span className="text-[#FFD500]">MS.</span>GOV.BR
            </div>
          </div>
        </div>

        <div className="bg-[#004F9F] px-5 py-4 text-center text-xs font-bold text-white md:px-6">
          SETDIG | Secretaria-Executiva de Transformação Digital
        </div>
      </footer>
    </main>
  );
}
