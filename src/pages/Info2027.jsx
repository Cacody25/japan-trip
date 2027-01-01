import { info2027Flights, info2027Hotels } from "@/data/info2027";
import SectionHeading from "@/components/SectionHeading";

const entryQrSrc = `${import.meta.env.BASE_URL}japan-entry-qr.png`;

function InfoCard({ label, title, lines }) {
  return (
    <section className="rounded-3xl border border-white/[0.07] bg-card/60 p-6">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{label}</p>
      <h3 className="mt-2 font-display text-[22px] leading-snug text-foreground">{title}</h3>
      <div className="mt-3 space-y-2">
        {lines.map((line) => (
          <p key={line} className="text-[13px] leading-relaxed text-muted-foreground">
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function Info2027() {
  return (
    <>
      <SectionHeading
        eyebrow="Japan 2.0"
        title="Info"
        subtitle="Flights and hotels for this trip."
      />

      <div className="space-y-10 px-5 pt-8 md:px-8">
        <section>
          <p className="text-[15px] leading-relaxed text-foreground">
            This is the QR code to enter Japan.
          </p>
          <div className="mt-4 rounded-3xl bg-white p-5">
            <img
              src={entryQrSrc}
              alt="QR code to enter Japan"
              width={493}
              height={474}
              className="mx-auto h-auto w-full max-w-[340px] [image-rendering:pixelated]"
              decoding="async"
            />
          </div>
        </section>

        <section>
          <h2 className="font-display text-[26px] leading-none text-foreground">Flights</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
            {info2027Flights.map((flight) => (
              <InfoCard
                key={flight.id}
                label={flight.label}
                title={flight.airline}
                lines={[
                  flight.referenceLabel ? `${flight.referenceLabel} ${flight.reference}` : flight.reference,
                  flight.detail,
                  flight.when,
                ]}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-[26px] leading-none text-foreground">Hotels</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
            {info2027Hotels.map((hotel) => (
              <InfoCard
                key={hotel.id}
                label={hotel.label}
                title={hotel.name}
                lines={[hotel.detail, hotel.when]}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
