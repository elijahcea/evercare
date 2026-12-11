import Image from "next/image";
import { CARRIERS, type Carrier } from "@/lib/carriers";

function CarrierTile({
  carrier,
  hidden,
}: {
  carrier: Carrier;
  hidden?: boolean;
}) {
  return (
    <li
      className={`shrink-0 ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden || undefined}
    >
      <span
        tabIndex={hidden ? -1 : undefined}
        title={carrier.name}
        className="flex h-20 w-44 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 transition hover:border-brand-blue hover:shadow-sm"
      >
        {carrier.logo ? (
          <Image
            src={carrier.logo}
            alt={carrier.name}
            width={144}
            height={48}
            className="h-12 w-auto max-w-full object-contain"
          />
        ) : (
          <span className="text-center text-sm font-semibold text-slate-600">
            {carrier.name}
          </span>
        )}
      </span>
    </li>
  );
}

export function CarrierCarousel() {
  return (
    <section
      aria-labelledby="carriers-heading"
      className="border-y border-slate-100 bg-slate-50 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="carriers-heading"
          className="text-center text-sm font-semibold tracking-wide text-brand-blue-dark"
        >
          WE WORK WITH TRUSTED INSURANCE CARRIERS
        </h2>
      </div>

      <div className="carousel-mask group mt-8 overflow-hidden motion-reduce:overflow-x-auto">
        {/* The list is rendered twice so the scroll loops seamlessly. */}
        <ul className="flex w-max gap-4 pr-4 animate-carousel group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {CARRIERS.map((carrier) => (
            <CarrierTile key={carrier.slug} carrier={carrier} />
          ))}
          {CARRIERS.map((carrier) => (
            <CarrierTile
              key={`${carrier.slug}-copy`}
              carrier={carrier}
              hidden
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
