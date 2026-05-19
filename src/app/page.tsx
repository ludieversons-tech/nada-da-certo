const quickServices = [
  "Carteira de identidade",
  "IPVA e licenciamento",
  "Matrícula escolar",
  "Nota fiscal eletrônica",
  "Consulta de processos",
  "Portal da transparência",
];

const audiences = [
  {
    title: "Cidadão",
    items: ["Documentos", "Saúde", "Educação", "Veículos"],
  },
  {
    title: "Empresa",
    items: ["Tributos", "Licenças", "Nota fiscal", "Abertura de empresa"],
  },
  {
    title: "Servidor",
    items: ["Holerite", "Recursos humanos", "Capacitação", "Protocolos"],
  },
];

const news = [
  {
    tag: "Serviços digitais",
    title: "Atendimento online concentra os principais canais do Estado",
  },
  {
    tag: "Governo",
    title: "Portal organiza acessos por público e reduz caminhos de busca",
  },
  {
    tag: "Transparência",
    title: "Dados públicos e consultas ficam em área de acesso rápido",
  },
];

function Logo() {
  return (
    <a
      aria-label="MS.GOV.BR"
      className="inline-flex h-16 items-center rounded-full bg-[#004F9F] px-7 shadow-[0_14px_34px_rgba(0,79,159,0.18)]"
      href="#"
    >
      <span className="text-[32px] font-extrabold leading-none tracking-[-0.055em] text-[#FFD500] md:text-[40px]">
        MS.
      </span>
      <span className="text-[32px] font-extrabold leading-none tracking-[-0.055em] text-white md:text-[40px]">
        GOV.BR
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F7F8] text-[#373435]">
      <header className="sticky top-0 z-30 border-b border-[#E6E7E8] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[140px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 md:px-8">
          <Logo />

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-8 text-[15px] font-bold text-[#373435] lg:flex"
          >
            <a className="transition hover:text-[#004F9F]" href="#servicos">
              Serviços
            </a>
            <a className="transition hover:text-[#004F9F]" href="#publicos">
              Públicos
            </a>
            <a className="transition hover:text-[#004F9F]" href="#noticias">
              Notícias
            </a>
            <a className="transition hover:text-[#004F9F]" href="#rodape">
              Transparência
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              className="hidden h-11 items-center rounded-md border border-[#E6E7E8] px-5 text-sm font-bold text-[#004F9F] transition hover:border-[#004F9F] md:inline-flex"
              href="#"
            >
              Acesso cidadão
            </a>
            <button className="inline-flex h-11 items-center rounded-md bg-[#004F9F] px-5 text-sm font-bold text-white transition hover:bg-[#003f7f] lg:hidden">
              Menu
            </button>
          </div>
        </div>
      </header>

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-10 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-14">
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-[#FFD500] px-4 py-2 text-sm font-extrabold text-[#373435]">
              Portal oficial de serviços
            </span>
            <h1 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[0.96] tracking-[-0.06em] text-[#004F9F] md:text-7xl">
              Encontre serviços do Estado em poucos segundos.
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-[#373435]">
              Um portal para cidadão, empresas e servidores acessarem canais,
              documentos, consultas e informações públicas em um só lugar.
            </p>
          </div>

          <div className="rounded-lg border border-[#E6E7E8] bg-[#F6F7F8] p-5 md:p-7">
            <label
              className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#004F9F]"
              htmlFor="service-search"
            >
              Buscar serviço
            </label>
            <div className="mt-4 flex flex-col gap-3 rounded-md bg-white p-3 shadow-[0_18px_50px_rgba(55,52,53,0.08)] sm:flex-row">
              <input
                className="min-h-14 flex-1 rounded border border-transparent px-4 text-lg font-semibold outline-none transition placeholder:text-[#727376] focus:border-[#004F9F]"
                id="service-search"
                placeholder="Digite o que você procura"
                type="search"
              />
              <button className="min-h-14 rounded bg-[#004F9F] px-7 text-base font-extrabold text-white transition hover:bg-[#003f7f]">
                Buscar
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {quickServices.slice(0, 4).map((service) => (
                <a
                  className="rounded-md border border-[#E6E7E8] bg-white p-4 text-base font-bold leading-6 text-[#373435] transition hover:border-[#004F9F] hover:text-[#004F9F]"
                  href="#"
                  key={service}
                >
                  {service}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16"
        id="servicos"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#009E3D]">
              Mais acessados
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-0.045em] text-[#373435] md:text-5xl">
              Serviços em destaque
            </h2>
          </div>
          <a
            className="w-fit rounded-md border border-[#004F9F] px-5 py-3 text-sm font-extrabold text-[#004F9F] transition hover:bg-white"
            href="#"
          >
            Ver todos os serviços
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {quickServices.map((service, index) => (
            <a
              className="group rounded-lg border border-[#E6E7E8] bg-white p-6 transition hover:-translate-y-1 hover:border-[#004F9F] hover:shadow-[0_20px_50px_rgba(0,79,159,0.12)]"
              href="#"
              key={service}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="text-sm font-extrabold text-[#004F9F]">
                  0{index + 1}
                </span>
                <span className="h-2 w-16 rounded-full bg-[#FFD500]" />
              </div>
              <h3 className="mt-10 text-2xl font-extrabold leading-8 tracking-[-0.035em] text-[#004F9F]">
                {service}
              </h3>
              <p className="mt-3 text-base font-medium leading-7 text-[#373435]">
                Acesse canais digitais, informações e documentos relacionados.
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-[#004F9F]" id="publicos">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#FFD500]">
              Organizado por público
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
              Escolha seu perfil de acesso
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {audiences.map((audience) => (
              <article
                className="rounded-lg bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                key={audience.title}
              >
                <h3 className="text-3xl font-extrabold tracking-[-0.04em] text-[#004F9F]">
                  {audience.title}
                </h3>
                <div className="mt-6 grid gap-3">
                  {audience.items.map((item) => (
                    <a
                      className="rounded-md border border-[#E6E7E8] px-4 py-3 text-base font-bold text-[#373435] transition hover:border-[#009E3D] hover:text-[#009E3D]"
                      href="#"
                      key={item}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16"
        id="noticias"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#009E3D]">
              Atualizações
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-0.045em] text-[#373435] md:text-5xl">
              Informações do Governo
            </h2>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {news.map((item) => (
            <article
              className="rounded-lg border border-[#E6E7E8] bg-white p-6"
              key={item.title}
            >
              <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#004F9F]">
                {item.tag}
              </span>
              <h3 className="mt-5 text-2xl font-extrabold leading-8 tracking-[-0.035em] text-[#373435]">
                {item.title}
              </h3>
              <a
                className="mt-8 inline-flex text-base font-extrabold text-[#004F9F]"
                href="#"
              >
                Ler mais
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-[#373435] text-white" id="rodape">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-10 md:grid-cols-[1fr_2fr] md:px-8">
          <Logo />
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#FFD500]">
                Portal
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-white/80">
                Serviços digitais do Governo de Mato Grosso do Sul.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#FFD500]">
                Acesso
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-white/80">
                Cidadão, empresas, servidores e transparência.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#FFD500]">
                Atendimento
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-white/80">
                Canais oficiais, protocolo e informações públicas.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
