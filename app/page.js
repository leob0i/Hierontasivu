// app/page.js  (Etusivu)
export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[80vh] min-h-[540px] w-full">
        {/* Taustakuva */}
        <div className="absolute inset-0">
          <img
            src="/images/lootus.jpg" // ← vaihda omaan kuvaasi
            alt="Vesililja ja vihreät lehdet"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Hero-tekstit */}
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-serif font-semibold tracking-tight sm:text-5xl">
              Ammattitaitoista hierontaa
            </h1>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">
              Ammattitaitoista hierontaa sinne missä rentoudut parhaiten, kotiisi
              tai vastaanotolle.
            </p>
            <button className="mt-8 rounded-full bg-white/90 px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg hover:bg-white">
              Soita 045 123 456 78
            </button>
          </div>
        </div>
      </section>

      {/* ESITTELY – KUVA + TEKSTI */}
      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 md:flex-row md:items-start">
          <div className="md:w-1/3">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src="/images/profiilikuva.jpg" // ← oma kuva Mattista
                alt="Hieroja Matti Partio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold tracking-tight">
              Ammattihieronta kotiisi tai vastaanotolleni
            </h2>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-800">
              <p>
                Olen koulutettu hieroja, ja intohimoni on auttaa ihmisiä
                voimaan paremmin, olipa kyse lihasjännityksistä,
                urheiluvammoista tai arjen stressistä. Tarjoan sekä
                vastaanottohoitoja että käteviä kotikäyntejä, jotta voit
                rentoutua juuri siellä missä tunnet olosi mukavimmaksi.
              </p>
              <p>
                Minulle hieronta ei ole vain fyysinen hoito, vaan
                kokonaisvaltainen keino palauttaa keho ja mieli tasapainoon.
                Jokainen asiakas on erilainen, joten mukautan hoidon aina
                yksilöllisesti tarpeidesi ja toiveidesi mukaan.
              </p>
              <p>
                Oma vastaanottoni sijaitsee rauhallisessa ympäristössä, mutta
                teen myös säännöllisesti kotikäyntejä lähialueilla. Näin voit
                nauttia ammattimaisesta hieronnasta ilman kiirettä — vaikka
                suoraan omassa olohuoneessasi!
              </p>
            </div>

            <p className="mt-6 font-medium">– Matti Partio</p>
          </div>
        </div>
      </section>
      {/* TOIMINTA-ALUE & YHTEYSTIEDOT – SIRO INFO-RIVI */}
      <section className="border-y border-rose-100 bg-rose-50/70">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 text-sm text-slate-800 md:flex-row md:items-center md:justify-between">
          {/* Teksti vasemmalla */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-400">
              Toiminta-alue
            </p>
            <p className="mt-1 text-sm md:text-base">
              Toimin pääasiassa{" "}
              <span className="font-semibold">
                Helsingissä, Espoossa ja Vantaalla.
              </span>
            </p>
            <p className="text-sm md:text-base">
              Kotikäynnit onnistuvat joustavasti – kysy lisätietoja!
            </p>
          </div>

          {/* Yhteystiedot oikealla, kompaktisti */}
          <div className="flex flex-col gap-1 text-sm md:text-right">
            <div className="flex items-center gap-2 md:justify-end">
              <span className="text-rose-500 text-lg">📞</span>
              <span>040 123 4567</span>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <span className="text-rose-500 text-lg">✉️</span>
              <span>matti@hierontapartio.fi</span>
            </div>
          </div>
        </div>
      </section>


      {/* MIKSI JUURI MINÄ? -KORTIT */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight">
            Miksi juuri minä?
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Kortti 1 */}
            <div className="flex flex-col items-center rounded-2xl bg-rose-50 p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">👐</div>
              <h3 className="text-lg font-semibold">Yksilöllinen hoito</h3>
              <p className="mt-2 text-sm text-slate-700">
                Jokainen asiakas on erilainen – suunnittelen hieronnan
                tarpeesi mukaan.
              </p>
              <a
                href="/hinnat"
                className="mt-5 inline-flex rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600"
              >
                Lue lisää hieronnoista
              </a>
            </div>

            {/* Kortti 2 */}
            <div className="flex flex-col items-center rounded-2xl bg-rose-50 p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">🚗</div>
              <h3 className="text-lg font-semibold">Kotikäynnit</h3>
              <p className="mt-2 text-sm text-slate-700">
                Tulen myös kotiisi tai työpaikalle sovitusti.
              </p>
              <a
                href="/hinnat"
                className="mt-5 inline-flex rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600"
              >
                Lue lisää
              </a>
            </div>

            {/* Kortti 3 */}
            <div className="flex flex-col items-center rounded-2xl bg-rose-50 p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl">🎓</div>
              <h3 className="text-lg font-semibold">Koulutettu hieroja</h3>
              <p className="mt-2 text-sm text-slate-700">
                Olen koulutettu hieroja ja noudatan alan eettisiä periaatteita.
              </p>
              <a
                href="#yhteys"
                className="mt-5 inline-flex rounded-full bg-rose-500 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600"
              >
                Ota yhteyttä
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
