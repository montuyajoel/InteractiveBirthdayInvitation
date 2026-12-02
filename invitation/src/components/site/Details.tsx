import { useState } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { ATTIRE, EVENT, GIFTS, PAYMENTS } from "@/config"
import { COPY, fill } from "@/lib/copy"
import { cn } from "@/lib/utils"
import attireGuests from "@/assets/attire-guests.jpg"
import attireGodparents from "@/assets/attire-godparents.jpg"
import giftClothes from "@/assets/gift-clothes.jpg"
import giftCetaphil from "@/assets/gift-cetaphil.jpg"
import giftEqDiapers from "@/assets/gift-eq-diapers.jpg"
import qrGotyme from "@/assets/qr-gotyme.jpg"
import qrBdo from "@/assets/qr-bdo.jpg"
import qrGcash from "@/assets/qr-gcash.jpg"
import giftS26 from "@/assets/gift-s26.jpg"
import { Butterfly, FloralSpray, HeartRule, SectionTitle } from "./Decor"

// "Details": what to wear (colour swatches + outfit ideas) and a gift guide.
// Wording lives in COPY, colours in ATTIRE and the gift list in GIFTS
// (src/config.ts).

type Look = { key: string; title: string; note: string; colors: string[]; image: string; alt: string }

const GIFT_PICTURES = {
  "eq-diapers": giftEqDiapers,
  cetaphil: giftCetaphil,
  clothes: giftClothes,
  s26: giftS26,
} as const
const QR_PICTURES = { gotyme: qrGotyme, bdo: qrBdo, gcash: qrGcash } as const

const LOOKS: Look[] = [
  {
    key: "guests",
    title: COPY.attireGuests,
    note: COPY.attireGuestsNote,
    colors: ATTIRE.guests,
    image: attireGuests,
    alt: "Outfit ideas for guests: soft pastel tops, dresses and trousers",
  },
  {
    key: "godparents",
    title: COPY.attireGodparents,
    note: COPY.attireGodparentsNote,
    colors: ATTIRE.godparents,
    image: attireGodparents,
    alt: "Outfit ideas for godparents: white tops with light trousers or denim",
  },
]

export function Details() {
  const [zoom, setZoom] = useState<Look | null>(null)

  return (
    <section id="details" className="relative scroll-mt-16 overflow-hidden py-20 sm:py-24">
      <FloralSpray className="pointer-events-none absolute -right-6 top-10 hidden w-40 -scale-x-100 md:block" />
      <Butterfly className="absolute left-[8%] top-24 hidden h-10 w-12 animate-drift sm:block" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <SectionTitle eyebrow={fill(COPY.detailsEyebrow)} title={fill(COPY.detailsTitle)} />
          <HeartRule className="mt-5 justify-center" />
        </div>

        {/* Attire */}
        <div className="paper mt-12 border border-brand/25 px-5 py-10 shadow-[0_30px_60px_-40px_rgb(var(--c-ink)/0.6)] sm:px-10">
          <h3 className="script foil text-center text-5xl sm:text-6xl">{fill(COPY.attireTitle)}</h3>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg italic leading-relaxed text-ink/90">
            {fill(COPY.attireIntro)}
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {LOOKS.map((look) => (
              <figure key={look.key} className="flex flex-col items-center">
                <ul className="flex flex-wrap justify-center gap-1.5" aria-label={`${look.title} colours`}>
                  {look.colors.map((c) => (
                    <li
                      key={c}
                      className="h-7 w-7 rounded-full shadow-[inset_0_-2px_4px_rgb(0_0_0/0.06)] ring-1 ring-ink/20 sm:h-8 sm:w-8"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </ul>
                <figcaption className="mt-3 text-center">
                  <span className="block font-serif text-2xl text-ink">{look.title}</span>
                  <span className="block italic text-brand">({look.note})</span>
                </figcaption>
                <button
                  type="button"
                  onClick={() => setZoom(look)}
                  className="group mt-5 block w-full overflow-hidden rounded-2xl bg-white ring-1 ring-gold/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${look.title} outfit ideas: view larger`}
                >
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
              </figure>
            ))}
          </div>
        </div>

        {/* Gift guide */}
        <div className="paper mx-auto mt-8 max-w-5xl px-3 py-7 text-center sm:mt-10 sm:px-8 sm:py-10">
          <h3 className="script foil text-5xl sm:text-7xl">{fill(COPY.giftTitle)}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink/90 sm:mt-5 sm:text-xl">{fill(COPY.giftIntro)}</p>
          <ul className="mx-auto mt-5 grid max-w-4xl grid-cols-2 gap-3 text-left sm:mt-8 sm:gap-5 md:grid-cols-6">
            {GIFTS.map((g, i) => {
              const picture = g.picture && GIFT_PICTURES[g.picture]
              const loneRowStart = i === 3 ? "md:col-start-2" : i === 4 ? "md:col-start-4" : ""
              return (
                <li
                  key={g.name}
                  className={cn(
                    "flex min-w-0 flex-col border border-ink bg-transparent md:col-span-2",
                    i === 4 && "col-span-2 md:col-span-2",
                    loneRowStart,
                  )}
                >
                  <div className="min-h-0 px-2 pb-1 pt-2 font-mono text-[10px] font-semibold uppercase leading-snug tracking-wide text-ink sm:min-h-16 sm:px-4 sm:pb-2 sm:pt-4 sm:text-sm">
                    ({String(i + 1).padStart(2, "0")}) {g.name}
                    {g.note && <span className="ml-1 italic">({fill(g.note)})</span>}
                  </div>
                  {picture ? (
                    <button
                      type="button"
                      onClick={() => setZoom({ key: g.name, title: g.name, note: "", colors: [], image: picture, alt: g.name })}
                      className="group block w-full overflow-hidden px-2 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-3 sm:pb-4"
                      aria-label={`${g.name}: view larger`}
                    >
                      <img
                        src={picture}
                        alt={g.name}
                        loading="lazy"
                        className="aspect-[5/4] max-h-32 w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:aspect-[4/3] sm:max-h-none"
                      />
                    </button>
                  ) : (
                    <div className="px-2 pb-2 sm:px-3 sm:pb-3">
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                        {PAYMENTS.map((pay) => {
                          const qr = QR_PICTURES[pay.qr]
                          return (
                            <div key={pay.qr} className="flex min-w-0 flex-col items-center">
                              <button
                                type="button"
                                onClick={() => setZoom({ key: pay.qr, title: pay.bank, note: "", colors: [], image: qr, alt: `${pay.bank} QR code` })}
                                className="block w-full bg-white p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-1"
                                aria-label={`${pay.bank} QR code: view larger`}
                              >
                                <img src={qr} alt={`${pay.bank} QR code`} loading="lazy" className="aspect-square w-full object-contain" />
                              </button>
                              <span className="mt-1 text-center text-[10px] font-semibold leading-tight text-ink">{pay.bank}</span>
                              <span className="text-center text-[9px] leading-tight text-ink/70">{pay.detail}</span>
                              <a
                                href={qr}
                                download={`${EVENT.id}-${pay.qr}-qr.jpg`}
                                className="mt-1 text-center text-[9px] uppercase tracking-wide text-brand underline underline-offset-2 hover:text-ink"
                              >
                                Save QR
                              </a>
                            </div>
                          )
                        })}
                      </div>
                      <p className="mt-2 text-center text-[10px] italic text-ink/70">Transfer fees may apply.</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-ink/90 sm:mt-10 sm:text-xl">{fill(COPY.giftOutro)}</p>
        </div>
      </div>

      <Dialog open={zoom !== null} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-w-[min(94vw,980px)] border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{zoom ? `${zoom.title} outfit ideas` : ""}</DialogTitle>
          {zoom && <img src={zoom.image} alt={zoom.alt} className="max-h-[86vh] w-full rounded-2xl bg-white object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  )
}

