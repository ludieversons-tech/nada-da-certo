import Image from "next/image";

const logoOptions = [
  {
    title: "01. Marca intacta + dominio ao lado",
    description:
      "Opcao mais segura para header desktop: a marca permanece como bloco principal e o dominio entra como informacao de portal.",
    variant: "inline",
  },
  {
    title: "02. Dominio abaixo da marca",
    description:
      "Boa para telas institucionais, rodapes e aberturas com mais respiro visual.",
    variant: "stacked",
  },
  {
    title: "03. Assinatura de portal",
    description:
      "A marca oficial abre a hierarquia e o nome do portal aparece como texto de interface.",
    variant: "portal",
  },
  {
    title: "04. Versao compacta para mobile",
    description:
      "Pensada para cabecalho estreito, mantendo GovMS legivel e o dominio como apoio.",
    variant: "compact",
  },
] as const;

function GovMsLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Image
      src="/brand/govms-logo.webp"
      alt="Governo de Mato Grosso do Sul"
      width={416}
      height={128}
      className={[
        "h-auto object-contain",
        compact ? "w-[220px]" : "w-[416px] max-w-full",
      ].join(" ")}
      priority
    />
  );
}

function LogoPreview({
  variant,
}: {
  variant: (typeof logoOptions)[number]["variant"];
}) {
  if (variant === "inline") {
    return (
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <GovMsLogo />
        <div className="border-l-0 border-[#E6E7E8] pl-0 lg:border-l lg:pl-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#009E3D]">
            Portal oficial
          </p>
          <p className="mt-1 text-4xl font-extrabold tracking-tight text-[#004F9F]">
            ms.gov.br
          </p>
        </div>
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <div className="flex flex-col items-start">
        <GovMsLogo />
        <div className="ml-28 mt-5 border-t-4 border-[#FFD500] pt-3">
          <p className="text-4xl font-extrabold tracking-tight text-[#004F9F]">
            ms.gov.br
          </p>
          <p className="mt-1 text-base font-semibold text-[#373435]">
            Portal de servicos do Governo de Mato Grosso do Sul
          </p>
        </div>
      </div>
    );
  }

  if (variant === "portal") {
    return (
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
        <GovMsLogo />
        <div className="rounded-lg bg-[#F6F7F8] p-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#009E3D]">
            ms.gov.br
          </p>
          <h3 className="mt-2 text-5xl font-extrabold tracking-tight text-[#373435]">
            Portal de Servicos
          </h3>
          <p className="mt-3 max-w-xl text-lg font-medium leading-8 text-[#373435]">
            Assinatura para usar em hero, paginas internas e componentes do
            portal sem interferir na marca oficial.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex max-w-sm items-center justify-between rounded-full border border-[#E6E7E8] bg-white p-2 shadow-[0_12px_30px_rgba(55,52,53,0.10)]">
      <GovMsLogo compact />
      <span className="px-4 text-lg font-extrabold text-[#004F9F]">ms.gov.br</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F7F8] text-[#373435]">
      <header className="border-b border-[#E6E7E8] bg-white">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#004F9F]">
              Estudo de marca
            </p>
            <strong className="text-2xl font-extrabold text-[#373435]">
              GovMS + ms.gov.br
            </strong>
          </div>
          <p className="hidden text-sm font-semibold text-[#373435] md:block">
            Base visual: 1440px / Inter / paleta oficial
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1440px] px-5 py-10 md:px-8 md:py-14">
        <div className="max-w-4xl">
          <span className="rounded-full bg-[#FFD500] px-4 py-2 text-sm font-extrabold text-[#373435]">
            Propostas para avaliacao
          </span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-[#004F9F] md:text-7xl">
            Formas de mostrar ms.gov.br sem mexer na marca oficial.
          </h1>
          <p className="mt-6 max-w-3xl text-xl font-medium leading-8 text-[#373435]">
            As opcoes abaixo usam a imagem oficial extraida do manual para
            estudar composicao, hierarquia e uso do dominio no portal.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {logoOptions.map((option) => (
            <article
              className="rounded-lg border border-[#E6E7E8] bg-white p-5 md:p-8"
              key={option.title}
            >
              <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#E6E7E8] pb-5 md:flex-row md:items-end">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#373435]">
                    {option.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-[#373435]">
                    {option.description}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-[#E6E7E8] px-3 py-1 text-sm font-bold text-[#004F9F]">
                  estudo
                </span>
              </div>
              <LogoPreview variant={option.variant} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
