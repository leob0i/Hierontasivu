// app/hinnat/page.js

export default function HieronnatPage() {
  return (
    <>
      {/* HERO – sama leveys ja tyyli kuin Tuotteet-sivulla */}
      <section className="relative h-[60vh] min-h-[420px] w-full">
        <div className="absolute inset-0">
          <img
            src="/images/nainenmakaa.jpg" // ← vaihda omaan hero-kuvaan
            alt="Rauhallinen hierontatilanne"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl font-serif font-medium tracking-[0.08em] sm:text-5xl">
              Hieronnat ja hinnat
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">
              Valitse kehollesi sopiva hieronta – rauhalliseen rentoutumiseen,
              palautumiseen tai pitkäaikaisten jumien hoitoon.
            </p>
          </div>
        </div>
      </section>

      {/* JOHDANTO / INFO */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-400">
            Hieronnat
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Valitse juuri sinulle sopiva hoito
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-800 sm:text-base">
            Jokainen hoito suunnitellaan yksilöllisesti sen mukaan, missä
            kireydet tuntuvat ja miten kehosi kuormittuu arjessa. Alta löydät
            yhdeksän erilaista hoitoa selkeästi esitettynä – keston, hinnan ja
            käyttötarkoituksen mukaan.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-base">
            Hoidot ovat saatavilla sekä vastaanotolla että kotikäynteinä
            sopimuksen mukaan. Kaikista hoidoista saat pyydettäessä kuitin
            vakuutus- tai työnantajakorvauksia varten.
          </p>
        </div>
      </section>

      {/* HIERONTALISTAUS – 9 hoitoa */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* 1. Klassinen kokovartalohieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Klassinen kokovartalohieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  75 min · 75 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Rauhallinen, koko kehon läpi käyvä hieronta, joka vapauttaa
                yleisiä jännityksiä ja parantaa verenkiertoa päästä varpaisiin.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                teet fyysistä työtä tai kaipaat kokonaisvaltaista, kiireetöntä
                rentoutumista koko keholle.
              </p>
            </article>

            {/* 2. Niska–hartiahieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Niska–hartiahieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  45 min · 55 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Kohdennettu hoito niskan, hartioiden ja yläselän alueelle.
                Vapauttaa toimistotyöstä ja staattisista asennoista tutut
                jännitykset.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                teet päätetyötä, kärsit päänsärystä tai tunnet hartiat jatkuvasti
                jumissa – hoito helpottaa usein myös pään ja käsien puutumisia.
              </p>
            </article>

            {/* 3. Selän tehohoito */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Selän tehohoito
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  60 min · 65 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Syvempi hieronta, jossa käsitellään lapojen ja alaselän
                lihasketjut mobilisoivia ja avaavia otteita hyödyntäen.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                alaselkä tai lapojen väli tuntuu jäykältä esimerkiksi
                autoilun, hoitotyön tai muun fyysisen työn vuoksi.
              </p>
            </article>

            {/* 4. Urheiluhieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Urheiluhieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  60 min · 70 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Tehokas hieronta, jossa yhdistyy klassinen hieronta,
                lihasten venytykset ja palauttavat tekniikat harjoittelua
                tukemaan.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                liikut säännöllisesti ja haluat nopeuttaa palautumista,
                ehkäistä rasitusvammoja ja pitää lihaksiston hyvässä kunnossa.
              </p>
            </article>

            {/* 5. Rentouttava aromahieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Rentouttava aromahieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  75 min · 79 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Lempeä koko kehon hieronta, jossa käytetään kevyttä painetta ja
                mietoja, luonnollisia öljyjä kokonaisvaltaisen rauhoittumisen
                tukena.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                koet stressiä, univaikeuksia tai tarvitset hengähdyshetken
                arjen keskelle – hoito auttaa usein myös unen laadun
                paranemisessa.
              </p>
            </article>

            {/* 6. Päähieronta ja kasvojen rentoutus */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Päähieronta ja kasvojen rentoutus
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  30 min · 40 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Kevyt, mutta tehokas hoito pään, niskan, kasvojen ja
                purentalihasten alueelle – usein miellyttävä myös
                migreeniherkille.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                kärsit päänsärystä, purentalihasjännityksistä, hampaiden
                narskuttelusta tai paljon henkistä kuormitusta aiheuttavasta
                arjesta.
              </p>
            </article>

            {/* 7. Jalkapohja- ja säärien hieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Jalkapohja- ja säärien hieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  45 min · 50 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Virkistävä hoito, joka keskittyy jalkapohjiin, nilkkoihin ja
                pohkeisiin. Parantaa verenkiertoa ja keventää jalkojen tunnetta.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                teet seisomatyötä, kävelet paljon tai juokset – hoito
                helpottaa väsyneitä ja turvonneita jalkoja.
              </p>
            </article>

            {/* 8. Raskausajan lempeä hieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Raskausajan lempeä hieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  60 min · 72 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Turvallinen, odottavalle äidille suunnattu hieronta, jossa
                huomioidaan raskauden eri vaiheet ja kehon muuttuvat tarpeet.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                kärsit selkä- ja lonkkakivuista, jalkojen turvotuksesta tai
                yleisestä kuormituksesta raskauden aikana.
              </p>
            </article>

            {/* 9. Toimistotyöläisen palauttava hieronta */}
            <article className="flex flex-col rounded-2xl border border-rose-50 bg-rose-50/60 p-5 shadow-sm">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Toimistotyöläisen palauttava hieronta
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700">
                  60 min · 65 €
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-800">
                Räätälöity hoito niska–hartia–selkä–kyynärvarsi -alueelle.
                Keskitytään erityisesti hiirikäden ja istumatyön aiheuttamiin
                jännityksiin.
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Sopii sinulle, jos
              </p>
              <p className="mt-1 text-sm text-slate-800">
                teet pitkiä päiviä koneella ja haluat helpottaa
                työergonomian aiheuttamia kireyksiä ja parantaa jaksamista
                arjessa.
              </p>
            </article>
          </div>

          {/* Lisätiedot / kotikäynti-info */}
          <div className="mt-10 rounded-2xl border border-rose-100 bg-rose-50/60 px-5 py-4 text-sm text-slate-800">
            <p className="font-semibold">Kotikäyntilisä ja ajanvaraus</p>
            <p className="mt-2">
              Kotikäynteihin lisätään matkakustannukset etäisyyden mukaan
              (alk. 10 € Helsingin, Espoon ja Vantaan alueella). Teen mielelläni
              myös yrityksille ja tiimeille räätälöityjä hierontapäiviä – kysy
              tarjous sähköpostitse.
            </p>
            <p className="mt-2">
              Ajan voit varata soittamalla numeroon{" "}
              <span className="font-semibold">045 123 456 79</span> tai
              sähköpostilla osoitteeseen{" "}
              <span className="font-semibold">MattiPartio@gmail.com</span>.
            </p>
          </div>

          {/* CTA – Kysyttävää? */}
          <div className="mt-8 flex justify-center">
            <a
              href="/#yhteys"
              className="inline-flex rounded-full bg-rose-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-rose-600"
            >
              Kysyttävää? – Ota yhteyttä
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
