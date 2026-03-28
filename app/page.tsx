import { CarouselStudio } from "@/components/carousel-studio";
import { defaultOpenAIModel } from "@/lib/openai";

export default function Home() {
  const isConfigured = Boolean(process.env.OPENAI_API_KEY);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1920px] flex-col px-3 py-3 sm:px-4 lg:px-5 lg:py-4">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#040404] px-4 py-4 shadow-[0_32px_120px_rgba(0,0,0,0.62)] sm:px-6 sm:py-5 lg:min-h-[calc(100svh-2rem)] lg:px-8 lg:py-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(33,163,74,0.08),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(23,115,53,0.07),_transparent_24%)]" />
        <div className="relative flex h-full flex-col">
          <div className="grid gap-4 pb-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-end lg:pb-5">
            <div className="flex flex-col gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#79d98c]">
              Publication Studio
              </p>
              <h1 className="max-w-5xl font-sans text-3xl leading-[0.92] font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
                Carruseles con IA.
                <span className="block text-[#79d98c]">Negro primero, verde solo para accionar.</span>
              </h1>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-[#a8b7aa] sm:text-[15px] sm:leading-7 lg:justify-self-end lg:text-right">
              Escribe el prompt, revisa cada slide en una preview clara y exporta
              el lote final sin bajar de mas.
            </p>
          </div>

          <div className="flex-1">
            <CarouselStudio
              isConfigured={isConfigured}
              modelLabel={defaultOpenAIModel}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
