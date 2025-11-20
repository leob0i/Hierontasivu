// app/tuotteet/page.js  (Tuotteet-sivu)
export default function ProductsPage() {
  return (
    <>
      {/* HERO – TUOTTEET */}
      <section className="relative h-[60vh] min-h-[420px] w-full">
        <div className="absolute inset-0">
          <img
            src="/images/nainenmakaa.jpg" // ← oma tuotekuva
            alt="Rentouttava hieronta ja kivet"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-serif font-medium tracking-[0.08em] sm:text-5xl">
              Tuotteet
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-100 sm:text-base">
              Valikoituja tuotteita lihashuollon ja rentoutumisen tueksi hieronnan rinnalle.
            </p>
          </div>
        </div>
      </section>

      {/* LYHYT TEKSTI LINKILLÄ NETTIKAUPPAAN */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-3xl px-4 text-center text-sm text-slate-700">
          <p>
            Lisää tuotteita löydät sivultani{" "}
            <a
              href="https://toinennettikauppasi.fi"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-rose-400 underline-offset-2 hover:text-rose-600"
            >
              www.toinennettikauppasi.fi
            </a>
          </p>
        </div>
      </section>

      {/* TUOTELISTAUS */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-5xl space-y-16 px-4">
          {/* Tuote 1 – Hierontasauva */}
          <article className="grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)]">
            {/* Kuva – rajataan korkeus samaksi kuin alemmassa tuotteessa */}
            <div className="h-72 overflow-hidden rounded-xl bg-slate-100 sm:h-80">
              <img
                src="/images/Esimerkkituotesauva.jpg"
                alt="Hierontasauva"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                Hierontasauva – Tehokas apuväline lihashuoltoon
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-800">
                <p>
                  Hierontasauva auttaa avaamaan lihasjumit ja parantamaan
                  verenkiertoa nopeasti.
                </p>
                <p>
                  Sopii erinomaisesti niska-, hartia- ja jalkalihasten
                  käsittelyyn myös kotona. Valmistettu kestävästä
                  materiaalista ja muotoiltu siten, että yletät helposti myös
                  vaikeisiin kohtiin.
                </p>
              </div>

              <p className="mt-5 text-base font-semibold text-slate-900">
                Hinta: 29,90 €
              </p>

              <a
                href="mailto:matti@hierontapartio.fi?subject=Tilaan hierontasauvan"
                className="mt-3 inline-flex rounded-full bg-rose-500 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-600"
              >
                Tilaa tuote
              </a>
            </div>
          </article>

          {/* Tuote 2 – Hierontaöljy */}
          <article className="grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)]">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="/images/Esimerkkituote.jpg" // ← hierontaöljy-kuva
                alt="Hierontaöljy"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                Hierontaöljy – Luonnollinen ja rentouttava
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-800">
                <p>
                  Laadukas hierontaöljy, joka tekee hieronnasta miellyttävän ja
                  tehokkaan.
                </p>
                <p>
                  Sisältää luonnonmukaisia ainesosia, jotka kosteuttavat ihoa ja
                  helpottavat lihasten rentoutumista. Kevyt koostumus imeytyy
                  hyvin eikä jätä ihoa tahmeaksi.
                </p>
                <p>
                  Sopii sekä ammattilaisten käyttöön että kotihierontaan.
                </p>
              </div>

              <p className="mt-5 text-base font-semibold text-slate-900">
                Hinta: 19,90 €
              </p>

              <a
                href="mailto:matti@hierontapartio.fi?subject=Tilaan hierontaöljyn"
                className="mt-3 inline-flex rounded-full bg-rose-500 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-600"
              >
                Tilaa tuote
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
