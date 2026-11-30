"use client";

import Image from "next/image";
import Link from "next/link";
import { useSimulation } from "@/lib/simulation-context";
import { getSelected } from "@/lib/simulation";
import { SIM_COUNT } from "@/lib/constants";
import { LAST_DATA_UPDATE_LABEL } from "@/lib/seo";
import type { CandidatVariant, PartyColors } from "@/types/simulation";

/* ------------------------------------------------------------------ */
/*  Candidate photo — rectangular header for home page cards           */
/* ------------------------------------------------------------------ */
function CandidatePhoto({
  candidate,
  colors,
}: {
  candidate: CandidatVariant;
  colors: PartyColors;
}) {
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: colors.bg, height: 260 }}
    >
      {/* Initials fallback */}
      <span
        className="text-2xl font-bold select-none"
        style={{ color: colors.fg }}
      >
        {candidate.initials}
      </span>

      {/* Photo overlay */}
      {candidate.photoUrl && (
        <Image
          src={candidate.photoUrl}
          alt={candidate.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-top"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      )}

      {/* Bottom accent line */}
      <div
        className="absolute inset-x-0 bottom-0 h-0.5"
        style={{ backgroundColor: colors.accent }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Home page                                                          */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  const { parties, partyColors } = useSimulation();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      {/* ---- Hero section ---- */}
      <section className="mb-20 text-center">
        {/* Badge */}
        <span className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-primary">
          Pr&eacute;sidentielle 2027
        </span>

        {/* Title */}
        <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-primary-dark sm:text-5xl lg:text-6xl">
          Qui pour{" "}
          <span className="text-accent">l&rsquo;&Eacute;lys&eacute;e</span>&nbsp;?
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-700">
          Simulez l&rsquo;&eacute;lection pr&eacute;sidentielle gr&acirc;ce
          &agrave; notre mod&egrave;le math&eacute;matique.
        </p>

        {/* CTA Button */}
        <Link
          href="/simulation"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-lg font-bold text-white transition-colors duration-200 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Lancer une simulation
        </Link>
      </section>

      {/* ---- Party cards grid ---- */}
      <section className="mb-20" aria-labelledby="candidats-titre">
        <h2 id="candidats-titre" className="mb-2 text-2xl font-bold text-primary-dark">
          Les candidats
        </h2>
        <p className="mb-6 text-sm text-gray-600">
          Points de d&eacute;part issus de la moyenne des sondages ({LAST_DATA_UPDATE_LABEL}).
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {parties.map((party) => {
            const candidate = getSelected(party);
            const colors = partyColors[party.tag];
            return (
              <div
                key={party.tag}
                className="relative overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                {/* Candidate photo header */}
                <CandidatePhoto candidate={candidate} colors={colors} />

                {/* Card body */}
                <div className="flex flex-col items-center px-4 py-4">
                  {/* Candidate name */}
                  <h3 className="mb-1 text-center text-sm font-semibold text-primary-dark">
                    {candidate.name}
                  </h3>

                  {/* Tag badge */}
                  <span
                    className="mb-1 rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{
                      backgroundColor: `${colors.accent}18`,
                      color: colors.accent,
                    }}
                  >
                    {party.tag}
                  </span>

                  {/* Party name */}
                  <p className="text-center text-xs text-gray-600">
                    {party.party}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---- Comment ça marche ---- */}
      <section className="mb-20" aria-labelledby="fonctionnement-titre">
        <h2 id="fonctionnement-titre" className="mb-6 text-2xl font-bold text-primary-dark">
          Comment fonctionne le simulateur&nbsp;?
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <h3 className="mb-2 text-base font-semibold text-primary-dark">Les sondages comme point de d&eacute;part</h3>
            <p className="text-sm leading-relaxed text-gray-700">
              Chaque candidat part de sa moyenne dans les derniers sondages de
              l&rsquo;&eacute;lection pr&eacute;sidentielle 2027, mise &agrave; jour r&eacute;guli&egrave;rement.
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-base font-semibold text-primary-dark">{SIM_COUNT.toLocaleString("fr-FR")} campagnes simul&eacute;es</h3>
            <p className="text-sm leading-relaxed text-gray-700">
              Le mod&egrave;le fait &eacute;voluer les intentions de vote jour apr&egrave;s jour, avec des
              al&eacute;as de campagne et des transferts surtout entre candidats proches, puis
              r&eacute;p&egrave;te l&rsquo;exercice {SIM_COUNT.toLocaleString("fr-FR")} fois (m&eacute;thode de Monte-Carlo).
            </p>
          </div>
          <div>
            <h3 className="mb-2 text-base font-semibold text-primary-dark">Le second tour et le vote utile</h3>
            <p className="text-sm leading-relaxed text-gray-700">
              Le vote utile de fin de campagne et le vote barrage au second tour sont pris en
              compte pour estimer les chances de qualification et de victoire de chacun.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-gray-700">
          Vous gardez la main&nbsp;: modifiez les points de d&eacute;part, les dynamiques ou
          l&rsquo;intensit&eacute; du vote barrage, et comparez les sc&eacute;narios.{" "}
          <Link href="/methodologie" className="font-semibold text-accent hover:text-accent/80">
            D&eacute;couvrir la m&eacute;thodologie &rarr;
          </Link>
        </p>
      </section>

      {/* ---- Bottom banner ---- */}
      <section>
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-2 text-lg font-bold text-primary-dark">
            Une id&eacute;e d&rsquo;am&eacute;lioration ?
          </h2>
          <p className="mb-4 text-sm text-gray-600">
            Nous sommes toujours &agrave; l&rsquo;&eacute;coute pour
            am&eacute;liorer la plateforme.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
          >
            Nous &eacute;crire &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
