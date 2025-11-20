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
            <h1 className="text-4xl font-serif font-medium tracking-[0.08em] sm:text-5xl">
  Rauhoittava hieronta keholle ja mielelle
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

      {/* ESITTELY – KUVA + TEKSTI + “Miksi juuri minä” pienesti */}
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
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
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

            {/* Miksi juuri minä – tiivistettynä */}
            <div className="mt-8 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-400">
                Miksi juuri minä
              </h3>
              <div className="space-y-3 text-sm text-slate-800">
                <div className="flex gap-3">
                  <div className="mt-0.5 text-lg">👐</div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Yksilöllinen hoito
                    </p>
                    <p className="text-slate-700">
                      Suunnittelen jokaisen hoidon kehosi ja arjen kuormituksen
                      mukaan – ei valmiita kaavoja, vaan juuri sinulle sopiva
                      kokonaisuus.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="mt-0.5 text-lg">🚗</div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Kotikäynnit ja joustava aikataulu
                    </p>
                    <p className="text-slate-700">
                      Tulen tarvittaessa kotiisi tai työpaikallesi, jotta
                      hieronta onnistuu mahdollisimman helposti ilman
                      turhaa säätöä.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="mt-0.5 text-lg">🎓</div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Koulutettu hieroja
                    </p>
                    <p className="text-slate-700">
                      Noudatan alan eettisiä periaatteita ja pidän osaamiseni
                      ajantasaisena, jotta saat turvallisen ja laadukkaan
                      hoidon.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 font-medium">– Matti Partio</p>
          </div>
        </div>
      </section>

      {/* TOIMINTA-ALUE & AJANVARAUS – selkeä osio */}
      <section className="border-y border-rose-100 bg-rose-50/70 py-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 text-sm text-slate-800 md:flex-row md:items-start md:justify-between">
          {/* Toiminta-alue */}
          <div className="md:w-1/2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-400">
              Toiminta-alue
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              Helsingissä, Espoossa ja Vantaalla
            </h3>
            <p className="mt-2 text-sm md:text-base">
              Toimin pääasiassa{" "}
              <span className="font-semibold">
                Helsingin, Espoon ja Vantaan
              </span>{" "}
              alueella. Kotikäynnit onnistuvat joustavasti – sovimme tarkemman
              ajankohdan ja osoitteen yhdessä.
            </p>
            <p className="mt-2 text-sm md:text-base">
              Kysy tarvittaessa myös muista lähialueista, niin katsotaan
              yhdessä sopiva ratkaisu.
            </p>
          </div>

          {/* Ajanvaraus – puhelin ja sähköposti */}
          <div className="md:w-1/2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rose-400">
              Näin varaat ajan
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              Varaa hieronta puhelimitse tai sähköpostitse
            </h3>
            <p className="mt-2 text-sm md:text-base">
              Voit varata ajan helposti joko soittamalla tai lähettämällä
              viestin. Vastaan mahdollisimman pian, jos olen varauksen aikana
              varattu enkä pysty vastaamaan heti.
            </p>

            <div className="mt-4 space-y-2 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span className="text-rose-500 text-lg">📞</span>
                <a
                  href="tel:+358401234567"
                  className="font-semibold text-slate-900 hover:text-rose-600"
                >
                  040 123 4567
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-500 text-lg">✉️</span>
                <a
                  href="mailto:matti@hierontapartio.fi"
                  className="font-semibold text-slate-900 hover:text-rose-600"
                >
                  matti@hierontapartio.fi
                </a>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Voit kertoa lyhyesti, mistä vaivoista kärsit (esimerkiksi niska–,
              hartia- tai alaselkäkivut), niin osaan varata hoitoon riittävästi
              aikaa.
            </p>
          </div>
        </div>
      </section>

      {/* PALVELUT LYHYESTI – 3 KORTTIA */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-rose-400">
            Palvelut lyhyesti
          </p>
          <h2 className="mt-3 text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Mihin vaivoihin hieronnasta on apua?
          </h2>
          <p className="mt-3 mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-700 sm:text-base">
            Hoidan sekä pitkäaikaisia jumeja että arjen kiireen tuomaa
            kuormitusta. Alla kolme yleisintä kokonaisuutta – tarkemmat hoidot
            ja hinnat löydät omalta sivultaan.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Kortti 1 – Niska, hartiat ja selkä */}
            <div className="flex flex-col rounded-2xl border border-rose-100 bg-white p-5 text-center shadow-sm">
              <div className="mb-3 text-3xl">💼</div>
              <h3 className="text-lg font-semibold text-slate-900">
                Niska, hartiat & selkä
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                Päätetyö, etäpalaverit ja huono työasento näkyvät usein
                niska–hartiajumina, päänsärkynä ja yläselän kireytenä.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                Esimerkkihoidot
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Niska–hartiahieronta, selän tehohoito, toimistotyöläisen
                palauttava hieronta.
              </p>
            </div>

            {/* Kortti 2 – Lihashuolto & urheilu */}
            <div className="flex flex-col rounded-2xl border border-rose-100 bg-white p-5 text-center shadow-sm">
              <div className="mb-3 text-3xl">🏃</div>
              <h3 className="text-lg font-semibold text-slate-900">
                Lihashuolto & urheilu
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                Säännöllinen lihashuolto auttaa palautumaan harjoittelusta,
                ehkäisee vammoja ja pitää kehon toimintakykyisenä.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                Esimerkkihoidot
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Urheiluhieronta, jalkapohja- ja säärien hieronta, syvempi
                selkähoito.
              </p>
            </div>

            {/* Kortti 3 – Rentoutuminen & uni */}
            <div className="flex flex-col rounded-2xl border border-rose-100 bg-white p-5 text-center shadow-sm">
              <div className="mb-3 text-3xl">🌙</div>
              <h3 className="text-lg font-semibold text-slate-900">
                Rentoutuminen & parempi uni
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                Stressi, kiire ja levoton uni näkyvät kehossa jännityksinä.
                Lempeä hieronta rauhoittaa hermostoa.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                Esimerkkihoidot
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Rentouttava aromahieronta, päähieronta ja kasvojen rentoutus,
                raskausajan lempeä hieronta.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href="/hinnat"
              className="inline-flex rounded-full bg-rose-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-rose-600"
            >
              Tutustu hierontoihin ja hintoihin
            </a>
          </div>
        </div>
      </section>

      {/* YHTEYDENOTTOLOMAKE – sivun loppu */}
      <section
        id="yhteys"
        className="bg-white py-16"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 md:flex-row md:items-start">
          {/* Esittelyteksti lomakkeen vieressä */}
          <div className="md:w-1/2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-400">
              Ota yhteyttä
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              Haluatko kysyä hieronnoista tai varata ajan?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-800">
              Voit lähettää minulle viestin tällä lomakkeella. Kertomalla lyhyesti
              tilanteestasi ja toiveistasi, pystyn ehdottamaan sinulle sopivaa
              hoitoa ja ajankohtaa.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-800">
              Vastaan viesteihin mahdollisimman pian arkipäivisin. Voit myös
              aina soittaa tai lähettää suoraan sähköpostia, jos se tuntuu
              sinulle luontevammalta.
            </p>

            <div className="mt-4 space-y-1 text-sm text-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-rose-500 text-lg">📞</span>
                <span>040 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-500 text-lg">✉️</span>
                <span>matti@hierontapartio.fi</span>
              </div>
            </div>
          </div>

          {/* Lomake */}
          <div className="md:w-1/2">
            {/* Huom: mailto-lomake avaa käyttäjän sähköpostiohjelman.
                Myöhemmin voit vaihtaa action-arvon omaan API-reittiin. */}
            <form
              action="mailto:matti@hierontapartio.fi"
              method="POST"
              encType="text/plain"
              className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-900"
                >
                  Nimi
                </label>
                <input
                  id="name"
                  name="Nimi"
                  type="text"
                  required
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-900"
                >
                  Sähköposti
                </label>
                <input
                  id="email"
                  name="Sähköposti"
                  type="email"
                  required
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-slate-900"
                >
                  Puhelin (valinnainen)
                </label>
                <input
                  id="phone"
                  name="Puhelin"
                  type="tel"
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-900"
                >
                  Viesti
                </label>
                <textarea
                  id="message"
                  name="Viesti"
                  rows={4}
                  required
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
                  placeholder="Kerro lyhyesti vaivoistasi ja milloin toivoisit aikaa."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-rose-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-rose-600"
              >
                Lähetä viesti
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
