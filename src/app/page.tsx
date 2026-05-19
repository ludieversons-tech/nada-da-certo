const logoOptions = [
  {
    name: "01. Institucional Azul",
    note: "A opcao mais direta: forte, legivel e com cara de portal oficial.",
    preview: (
      <div className="flex h-[140px] items-center rounded-lg bg-white px-10">
        <div className="text-[64px] font-extrabold leading-none tracking-[-0.06em] text-[#004F9F]">
          MS<span className="text-[#FFD500]">.</span>GOV
          <span className="text-[#009E3D]">.</span>BR
        </div>
      </div>
    ),
  },
  {
    name: "02. Faixa Oficial",
    note: "Escolhida: fundo azul principal, MS em amarelo e GOV.BR em branco.",
    selected: true,
    preview: (
      <div className="flex h-[140px] items-center rounded-[70px] bg-[#004F9F] px-12 shadow-[0_18px_44px_rgba(0,79,159,0.18)]">
        <div className="text-[58px] font-extrabold leading-none tracking-[-0.055em]">
          <span className="text-[#FFD500]">MS.</span>
          <span className="text-white">GOV.BR</span>
        </div>
      </div>
    ),
  },
  {
    name: "03. Marca Compacta",
    note: "Funciona bem quando o menu do header precisa de mais espaco.",
    preview: (
      <div className="flex h-[140px] items-center rounded-lg bg-white px-10">
        <div>
          <div className="text-[54px] font-black leading-none tracking-[-0.05em] text-[#373435]">
            MS.GOV.BR
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-[#004F9F]">
            <div className="h-2 w-2/5 rounded-full bg-[#FFD500]" />
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "04. Portal Moderno",
    note: "Mais digital, com separacao clara entre MS e GOV.BR.",
    preview: (
      <div className="flex h-[140px] items-center rounded-lg bg-[#F6F7F8] px-10">
        <div className="flex items-center gap-5">
          <span className="rounded-md bg-[#004F9F] px-5 py-3 text-[42px] font-black leading-none tracking-[-0.05em] text-white">
            MS
          </span>
          <span className="text-[56px] font-extrabold leading-none tracking-[-0.055em] text-[#004F9F]">
            GOV.BR
          </span>
        </div>
      </div>
    ),
  },
  {
    name: "05. Alto Contraste",
    note: "Mais serio e robusto, pensando em acessibilidade e leitura rapida.",
    preview: (
      <div className="flex h-[140px] items-center rounded-lg bg-[#373435] px-10">
        <div className="text-[58px] font-black leading-none tracking-[-0.04em] text-white">
          MS<span className="text-[#FFD500]">.</span>GOV
          <span className="text-[#009E3D]">.</span>BR
        </div>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F7F8] text-[#373435]">
      <header className="border-b border-[#E6E7E8] bg-white">
        <div className="mx-auto flex h-[140px] w-full max-w-[1440px] items-center justify-between px-5 md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#004F9F]">
              Estudo de logo tipografica
            </p>
            <strong className="text-3xl font-extrabold tracking-[-0.04em] text-[#373435]">
              MS.GOV.BR
            </strong>
          </div>
          <p className="hidden max-w-md text-right text-sm font-semibold leading-6 text-[#373435] md:block">
            5 propostas somente com letras, pensadas para top header de 140px.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-10 md:px-8 md:py-14">
        <div className="max-w-5xl">
          <span className="rounded-full bg-[#FFD500] px-4 py-2 text-sm font-extrabold text-[#373435]">
            Sem brasao, sem simbolo
          </span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-[-0.055em] text-[#004F9F] md:text-7xl">
            Cinco caminhos para uma logo apenas com MS.GOV.BR.
          </h1>
          <p className="mt-6 max-w-3xl text-xl font-medium leading-8 text-[#373435]">
            A ideia aqui e testar presenca, legibilidade e autoridade dentro de
            uma altura real de header. Todas usam a paleta oficial e Inter.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {logoOptions.map((option) => (
            <article
              className="rounded-lg border border-[#E6E7E8] bg-white p-5 md:p-8"
              key={option.name}
            >
              <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#E6E7E8] pb-5 md:flex-row md:items-end">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-[#373435]">
                    {option.name}
                  </h2>
                  <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-[#373435]">
                    {option.note}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-[#E6E7E8] px-3 py-1 text-sm font-bold text-[#004F9F]">
                  {"selected" in option ? "escolhida" : "140px"}
                </span>
              </div>

              <div className="overflow-hidden rounded-lg border border-[#E6E7E8]">
                {option.preview}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
