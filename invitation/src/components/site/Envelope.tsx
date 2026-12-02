import { useState } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import invitationCard from "@/assets/invitationCard"
import { eventTitle } from "@/lib/event"
import { musicBox } from "@/lib/music"
import { cn } from "@/lib/utils"
import { Cross, Sparkle, SparkleBurst } from "./Decor"

/** A dusty-rose envelope with a gold seal that opens to reveal the printed invitation. */
function PrintedInvitation({ className = "" }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <img
        src={invitationCard}
        alt={`Invitation: ${eventTitle}`}
        className="block h-full w-full rounded-[2px] object-cover shadow-[0_10px_30px_-10px_rgb(var(--c-ink)/0.5)] ring-1 ring-white"
      />
      {/* Keep the printed card's time in sync with the live event details. */}
      <span
        className="absolute left-[43%] top-[64.5%] flex h-[5.2%] w-[39%] items-center justify-center whitespace-nowrap font-serif font-medium tracking-[0.22em] text-[#493326]"
        style={{ backgroundColor: "#fbf7f0", fontSize: "clamp(6px, 1.8vw, 11px)" }}
      >
        2:00 PM
      </span>
    </div>
  )
}

export function Envelope() {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(false)

  return (
    <div className="relative mx-auto w-[300px] sm:w-[340px]">
      <button
        type="button"
        onClick={() => {
          if (open) return setZoom(true)
          setOpen(true)
          if (!musicBox.mutedByVisitor) void musicBox.play()
        }}
        className={cn(
          "group relative block h-[210px] w-full transition-[margin] duration-700 focus-visible:outline-none sm:h-[236px]",
          open ? "mt-[230px] sm:mt-[250px]" : "mt-6 md:mt-[120px]",
        )}
        aria-label={open ? "View the full invitation" : "Open the envelope"}
      >
        <span className="absolute inset-0 rounded-[3px] bg-[var(--env-back)] shadow-[0_18px_40px_-18px_rgb(var(--c-ink)/0.55)]" />
        <span
          className={cn(
            "absolute left-1/2 bottom-3 w-[200px] sm:w-[226px] aspect-[2/3] origin-bottom transition-transform duration-700 ease-out",
            open
              ? "-translate-x-1/2 -translate-y-[120px] rotate-[-2deg] delay-300 group-hover:-translate-y-[130px] group-hover:rotate-0"
              : "-translate-x-1/2 translate-y-0 scale-[0.62]",
          )}
        >
          <PrintedInvitation className="h-full w-full" />
        </span>
        <span
          className="absolute inset-0 rounded-[3px] bg-[var(--env-pocket)]"
          style={{ clipPath: "polygon(0 34%, 50% 66%, 100% 34%, 100% 100%, 0 100%)" }}
        />
        <span className="absolute inset-0 bg-[var(--env-sides)]" style={{ clipPath: "polygon(0 34%, 50% 66%, 0 100%)" }} />
        <span className="absolute inset-0 bg-[var(--env-sides)]" style={{ clipPath: "polygon(100% 34%, 50% 66%, 100% 100%)" }} />
        <span
          className={cn(
            "absolute inset-x-0 top-0 h-[62%] origin-top bg-[var(--env-flap)] transition-transform duration-500 [backface-visibility:hidden]",
            open ? "[transform:rotateX(180deg)] -z-0 opacity-0 delay-150" : "z-10",
          )}
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
        <span
          className={cn(
            "gold-seal absolute left-1/2 top-[54%] z-20 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white ring-2 ring-[#f3dc9a]/70 transition-all duration-300",
            open ? "scale-0 opacity-0" : "group-hover:scale-110",
          )}
        >
          <Cross className="h-7 w-5 text-white" />
          <Sparkle className="absolute -right-2 -top-2 h-4 w-4 animate-twinkle text-gold" />
        </span>
        <span
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 z-10 h-[62%] transition-opacity duration-300",
            open && "opacity-0",
          )}
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%, 50% 97%, 97% 1.5%, 3% 1.5%, 50% 97%, 50% 100%)",
            background: "linear-gradient(90deg, #c9a24a, #f3dc9a, #b8862f, #f3dc9a, #c9a24a)",
          }}
        />
        {open && <SparkleBurst className="z-30" />}
      </button>

      <p className="mt-4 text-center font-serif italic text-brand">
        {open ? "Tap the card to see it up close" : "Tap the seal to open your invitation"}
      </p>

      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-[min(92vw,560px)] border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Invitation</DialogTitle>
          <PrintedInvitation className="mx-auto max-h-[88vh] w-full aspect-[2/3]" />
        </DialogContent>
      </Dialog>
    </div>
  )
}
