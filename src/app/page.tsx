const services = [
  "Carteira de identidade",
  "Consulta de processos",
  "Nota fiscal eletrônica",
  "Matrícula escolar",
  "IPVA e licenciamento",
  "Portal da transparência",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#373435]">
      <header className="border-b border-[#E6E7E8] bg-white">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#004F9F]">
              Governo de Mato Grosso do Sul
            </p>
            <strong className="text-2xl font-extrabold text-[#373435]">
              MS Serviços
            </strong>
          </div>
          <nav className="hidden items-center gap-8 text-[15px] font-semibold text-[#373435] md:flex">
            <a href="#">Serviços</a>
            <a href="#">Notícias</a>
            <a href="#">Transparência</a>
            <a href="#">Contato</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-20">
        <div className="flex flex-col justify-center">
          <span className="mb-6 w-fit rounded-full bg-[#E6E7E8] px-4 py-2 text-sm font-bold text-[#004F9F]">
            Amostra tipográfica
          </span>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.96] text-[#004F9F] md:text-7xl">
            Serviços públicos mais claros, rápidos e fáceis de acessar.
          </h1>
          <p className="mt-7 max-w-2xl text-xl font-medium leading-8 text-[#373435] md:text-2xl md:leading-9">
            Esta página usa Source Sans 3 para testar leitura, hierarquia e
            presença visual em um portal institucional.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              className="inline-flex h-13 items-center justify-center rounded-md bg-[#004F9F] px-7 text-base font-bold text-white transition hover:bg-[#003f7f]"
              href="#servicos"
            >
              Ver serviços
            </a>
            <a
              className="inline-flex h-13 items-center justify-center rounded-md border border-[#004F9F] px-7 text-base font-bold text-[#004F9F] transition hover:bg-[#E6E7E8]"
              href="#"
            >
              Conhecer a fonte
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-[#E6E7E8] bg-[#F8F9FA] p-6 md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#009E3D]">
            Escala visual
          </p>
          <div className="mt-6 space-y-5">
            <p className="text-4xl font-extrabold text-[#373435]">
              Título forte 40px
            </p>
            <p className="text-2xl font-bold text-[#004F9F]">
              Subtítulo institucional 24px
            </p>
            <p className="text-lg font-medium leading-8">
              Texto de apoio com peso 500, pensado para instruções, chamadas e
              descrições curtas de serviços.
            </p>
            <div className="flex gap-3">
              <span className="h-10 w-10 rounded bg-[#004F9F]" />
              <span className="h-10 w-10 rounded bg-[#009E3D]" />
              <span className="h-10 w-10 rounded bg-[#FFD500]" />
              <span className="h-10 w-10 rounded bg-[#373435]" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="servicos"
        className="mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-8 md:pb-24"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#009E3D]">
              Serviços
            </p>
            <h2 className="mt-2 text-4xl font-extrabold text-[#373435]">
              Acesso rápido
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[#373435]">
            Cards simples para avaliar se a fonte sustenta bem leitura em
            navegação, títulos e conteúdo de apoio.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <a
              className="group rounded-lg border border-[#E6E7E8] bg-white p-6 transition hover:border-[#004F9F] hover:shadow-[0_18px_40px_rgba(0,79,159,0.12)]"
              href="#"
              key={service}
            >
              <span className="mb-8 block h-2 w-14 rounded-full bg-[#FFD500]" />
              <h3 className="text-2xl font-bold leading-7 text-[#004F9F]">
                {service}
              </h3>
              <p className="mt-3 text-base font-medium leading-7 text-[#373435]">
                Acesse informações, documentos e canais digitais do serviço.
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
