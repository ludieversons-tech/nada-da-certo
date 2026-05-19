const featuredServices = [
  {
    agency: "Secretaria de Estado de Fazenda",
    title: "Certidao tributaria estadual - emissao",
    description: "Certidao circunstanciada de debitos estaduais.",
    icon: "CT",
  },
  {
    agency: "Secretaria de Estado de Saude",
    title: "Consultar fila ambulatorial",
    description: "Acompanhe solicitacoes e encaminhamentos de atendimento.",
    icon: "SA",
  },
  {
    agency: "Detran Mato Grosso do Sul",
    title: "Emitir documento anual do veiculo",
    description: "Acesse o CRLV-e e informacoes de licenciamento.",
    icon: "DV",
  },
  {
    agency: "Detran Mato Grosso do Sul",
    title: "Renovar Carteira Nacional de Habilitacao",
    description: "Inicie o pedido de renovacao da CNH.",
    icon: "CN",
  },
  {
    agency: "Policia Militar de Mato Grosso do Sul",
    title: "Boletim on-line de acidente de transito",
    description: "Atendimento sem vitimas para ocorrencias de transito.",
    icon: "BO",
  },
  {
    agency: "Policia Civil de Mato Grosso do Sul",
    title: "Registrar boletim de ocorrencias on-line",
    description: "Canal digital para registro de ocorrencias.",
    icon: "PC",
  },
  {
    agency: "Empresa de Saneamento de MS",
    title: "Solicitar 2 via de conta",
    description: "Consulte e emita a segunda via da sua fatura.",
    icon: "AG",
  },
  {
    agency: "Secretaria de Assistencia Social",
    title: "Solicitar inclusao no Programa Mais Social",
    description: "Veja regras e acompanhe sua solicitacao.",
    icon: "MS",
  },
];

const audienceTabs = ["Cidadao", "Servidor publico", "Empresa", "Gestao publica"];

const categories = [
  "Administracao Publica",
  "Agropecuaria e Vida Rural",
  "Arte e Cultura",
  "Assistencia Social",
  "Ciencia e Tecnologia",
  "Comunicacao e Transparencia",
  "Direitos e Cidadania",
  "Educacao e Pesquisa",
  "Empresa, Industria e Comercio",
  "Energia",
  "Esporte e Lazer",
  "Financas e Impostos",
  "Forcas Armadas e Defesa Civil",
  "Habitacao",
  "Infraestrutura",
  "Justica",
  "Meio Ambiente",
  "Saude e Cuidado",
  "Seguranca",
  "Trabalho, Emprego e Previdencia",
  "Transito e Transportes",
  "Turismo",
];

const news = [
  {
    tag: "Inclusao",
    date: "18 Maio 2026",
    title:
      "Governo de MS lanca nova etapa de obra para levar agua as aldeias de Dourados",
    image: "AG",
  },
  {
    tag: "Desenvolvimento",
    date: "18 Maio 2026",
    title:
      "Aluno formado pelo Voucher Desenvolvedor recebe reconhecimento internacional",
    image: "VD",
  },
  {
    tag: "Seguranca",
    date: "18 Maio 2026",
    title:
      "Novas viaturas reforcam atendimento da seguranca publica em regioes do Estado",
    image: "SP",
  },
];

const apps = [
  "Educa MS Estudante",
  "MS Digital",
  "Detran-MS",
  "Meu Governo",
];

function Logo() {
  return (
    <a
      aria-label="MS.GOV.BR"
      className="inline-flex h-14 min-w-[224px] items-center rounded-full bg-white/10 px-6 ring-1 ring-white/20 md:h-16 md:min-w-[270px] md:px-8"
      href="#"
    >
      <span className="text-[32px] font-black leading-none text-[#FFD500] md:text-[42px]">
        MS.
      </span>
      <span className="text-[32px] font-black leading-none text-white md:text-[42px]">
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
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#004F9F]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-3xl font-black tracking-[-0.025em] text-[#373435] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#626468]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Header() {
  return (
    <header className="bg-[#004F9F] text-white">
      <div className="hidden border-b border-white/15 text-[11px] font-extrabold uppercase tracking-[0.12em] md:block">
        <div className="mx-auto flex h-8 w-full max-w-[1440px] items-center justify-between px-6">
          <div className="flex gap-8 text-white/85">
            <a href="#conteudo">Ir para conteudo</a>
            <a href="#navegacao">Ir para navegacao</a>
            <a href="#busca">Ir para busca</a>
          </div>
          <div className="flex gap-8">
            <a href="#">Ouvidoria</a>
            <a href="#">Transparencia</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex min-h-[92px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 py-4 md:px-6">
        <Logo />
        <div className="hidden items-center gap-3 md:flex" aria-label="Redes sociais">
          {["f", "x", "ig", "yt"].map((item) => (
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
        aria-label="Navegacao principal"
        className="border-t border-white/15 bg-[#003F80]"
        id="navegacao"
      >
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 overflow-x-auto px-5 md:px-6">
          {["Governo", "Servicos", "Orgaos e Secretarias", "Comunicacao", "Fale Conosco"].map(
            (item) => (
              <a
                className="shrink-0 rounded-md px-4 py-2 text-sm font-bold text-white/90 transition hover:bg-white/10 hover:text-white"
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
    <main className="min-h-screen bg-[#F7F8FA] text-[#373435]" id="conteudo">
      <Header />

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-8 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
          <div className="relative overflow-hidden rounded-[8px] bg-[#004F9F] p-8 text-white md:p-10">
            <div className="absolute right-0 top-0 h-full w-1/3 bg-[#FFD500]" />
            <div className="absolute bottom-0 right-0 h-28 w-28 rounded-tl-full bg-[#009E3D]" />
            <div className="relative max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#FFD500]">
                Portal oficial
              </p>
              <h1 className="mt-4 text-4xl font-black leading-[1.02] tracking-[-0.035em] md:text-6xl">
                Servicos do Estado em uma busca simples.
              </h1>
              <p className="mt-5 max-w-xl text-lg font-semibold leading-8 text-white/88">
                Uma base unica para encontrar documentos, consultas, beneficios,
                canais digitais e informacoes publicas de Mato Grosso do Sul.
              </p>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-[8px] border border-[#E6E7E8] bg-[#F7F8FA] p-5 shadow-[0_20px_60px_rgba(55,52,53,0.08)] md:p-7"
            id="busca"
          >
            <div>
              <label
                className="text-xs font-black uppercase tracking-[0.16em] text-[#004F9F]"
                htmlFor="service-search"
              >
                Buscar servico
              </label>
              <div className="mt-3 flex flex-col gap-3 bg-white p-2 shadow-sm sm:flex-row">
                <input
                  className="min-h-14 flex-1 rounded-md border border-[#E6E7E8] px-4 text-base font-semibold outline-none transition placeholder:text-[#8A8D91] focus:border-[#004F9F]"
                  id="service-search"
                  placeholder="Ex: CNH, matricula escolar, IPVA..."
                  type="search"
                />
                <button className="min-h-14 rounded-md bg-[#004F9F] px-7 text-sm font-black uppercase tracking-[0.04em] text-white transition hover:bg-[#003F80]">
                  Buscar servico
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-md bg-white p-4">
                <strong className="block text-3xl font-black text-[#004F9F]">
                  1219
                </strong>
                <span className="text-sm font-bold text-[#626468]">
                  servicos no portal
                </span>
              </div>
              <div className="rounded-md bg-white p-4">
                <strong className="block text-3xl font-black text-[#004F9F]">
                  870k
                </strong>
                <span className="text-sm font-bold text-[#626468]">
                  usuarios cadastrados
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16"
        id="servicos"
      >
        <SectionTitle
          title="Servicos em destaque"
          description="Servicos recomendados por publico alvo."
        />

        <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {audienceTabs.map((tab, index) => (
            <button
              className={`h-12 rounded-md border text-sm font-black uppercase tracking-[0.04em] ${
                index === 0
                  ? "border-[#004F9F] bg-[#004F9F] text-white"
                  : "border-[#E6E7E8] bg-white text-[#004F9F]"
              }`}
              key={tab}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {featuredServices.map((service) => (
            <a
              className="group flex min-h-[116px] gap-4 rounded-[8px] border border-[#E6E7E8] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#004F9F] hover:shadow-[0_18px_42px_rgba(0,79,159,0.12)]"
              href="#"
              key={service.title}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#EAF4FF] text-sm font-black text-[#004F9F] group-hover:bg-[#004F9F] group-hover:text-white">
                {service.icon}
              </span>
              <span>
                <span className="block text-[11px] font-black uppercase tracking-[0.11em] text-[#004F9F]">
                  {service.agency}
                </span>
                <strong className="mt-1 block text-lg font-black leading-6 text-[#373435]">
                  {service.title}
                </strong>
                <span className="mt-1 block text-sm font-medium leading-6 text-[#626468]">
                  {service.description}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E6E7E8] bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16">
          <SectionTitle
            title="Categorias"
            description="Encontre o servico desejado navegando pelas categorias abaixo."
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 xl:grid-cols-6">
            {categories.map((category, index) => (
              <a
                className="group flex min-h-[132px] flex-col items-center justify-between border-b-4 border-[#004F9F] px-2 pb-4 text-center"
                href="#"
                key={category}
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#EAF4FF] text-sm font-black text-[#004F9F] transition group-hover:bg-[#FFD500] group-hover:text-[#373435]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="max-w-[150px] text-sm font-black leading-5 text-[#373435]">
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
            title="Noticias"
            description="Confira as ultimas noticias do estado."
          />
          <a
            className="mb-8 inline-flex h-11 w-fit items-center rounded-md border border-[#004F9F] px-5 text-sm font-black uppercase tracking-[0.04em] text-[#004F9F] transition hover:bg-white"
            href="#"
          >
            Ver todas
          </a>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {news.map((item) => (
            <article
              className="overflow-hidden rounded-[8px] border border-[#E6E7E8] bg-white shadow-[0_18px_50px_rgba(55,52,53,0.08)]"
              key={item.title}
            >
              <div className="grid aspect-[1.55] place-items-center bg-[#004F9F] text-5xl font-black text-[#FFD500]">
                {item.image}
              </div>
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-sm bg-[#004F9F] px-2 py-1 text-[10px] font-black uppercase text-white">
                    {item.tag}
                  </span>
                  <span className="text-xs font-bold text-[#777A7F]">
                    {item.date}
                  </span>
                </div>
                <h3 className="text-xl font-black leading-7 tracking-[-0.02em] text-[#373435]">
                  {item.title}
                </h3>
                <a
                  className="mt-7 inline-flex text-sm font-black uppercase tracking-[0.05em] text-[#004F9F]"
                  href="#"
                >
                  Continue lendo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#004F9F] text-white">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 text-center md:px-6">
          <h2 className="text-3xl font-black tracking-[-0.025em]">Indicadores</h2>
          <p className="mt-3 text-base font-semibold text-white/82">
            Acompanhe o desempenho dos servicos.
          </p>
          <div className="mx-auto mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
            {[
              ["1219", "Servicos no portal"],
              ["870888", "Usuarios cadastrados"],
            ].map(([value, label]) => (
              <div className="rounded-md bg-white p-6 text-[#004F9F]" key={label}>
                <strong className="block text-4xl font-black">{value}</strong>
                <span className="mt-2 block text-sm font-black text-[#626468]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-6 md:py-16">
        <SectionTitle
          title="Apps do governo"
          description="Conheca os aplicativos recomendados."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apps.map((app, index) => (
            <a
              className="flex aspect-square flex-col justify-between overflow-hidden rounded-[8px] bg-white p-5 shadow-[0_18px_44px_rgba(55,52,53,0.09)] ring-1 ring-[#E6E7E8]"
              href="#"
              key={app}
            >
              <span
                className={`grid h-20 w-20 place-items-center rounded-2xl text-xl font-black ${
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
              <strong className="text-2xl font-black leading-7 tracking-[-0.025em] text-[#373435]">
                {app}
              </strong>
            </a>
          ))}
        </div>
      </section>

      <footer className="bg-[#E6E7E8]" id="rodape">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-10 md:grid-cols-5 md:px-6">
          {[
            ["Sobre o MS.GOV.BR", "Saiba Mais", "Perguntas Frequentes", "Avalie o Portal"],
            ["Conheca MS", "Terra de Riquezas", "Historia", "Turismo"],
            ["Informacoes", "Agencia de Noticias", "Imprensa", "Diario Oficial"],
            ["Navegacao", "Acessibilidade", "Mapa do site", "LGPD"],
            ["Servicos", "Concursos Publicos", "Compras Publicas", "Transparencia"],
          ].map(([title, ...links]) => (
            <div key={title}>
              <h3 className="text-sm font-black uppercase tracking-[0.08em] text-[#373435]">
                {title}
              </h3>
              <div className="mt-4 grid gap-2">
                {links.map((link) => (
                  <a
                    className="text-sm font-semibold text-[#626468] hover:text-[#004F9F]"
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
            <p className="max-w-xl text-sm font-semibold leading-6 text-[#626468]">
              Governadoria do Estado de Mato Grosso do Sul - Av. do Poeta
              Manoel de Barros, Parque dos Poderes, Campo Grande - MS.
            </p>
            <div className="rounded-full bg-[#004F9F] px-5 py-3 text-xl font-black text-white">
              <span className="text-[#FFD500]">MS.</span>GOV.BR
            </div>
          </div>
        </div>

        <div className="bg-[#004F9F] px-5 py-4 text-center text-xs font-bold text-white md:px-6">
          SETDIG | Secretaria-Executiva de Transformacao Digital
        </div>
      </footer>
    </main>
  );
}
