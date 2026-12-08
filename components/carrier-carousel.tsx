import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { CARRIERS, type Carrier } from "@/lib/carriers";

const LOGO_DIR = path.join(process.cwd(), "public", "images", "carriers");
const LOGO_EXTENSIONS = ["svg", "png", "webp", "jpg", "jpeg"];

/** Finds a logo file for the carrier in public/images/carriers/, if one exists. */
function findLogo(slug: string): string | null {
  for (const ext of LOGO_EXTENSIONS) {
    if (fs.existsSync(path.join(LOGO_DIR, `${slug}.${ext}`))) {
      return `/images/carriers/${slug}.${ext}`;
    }
  }
  return null;
}

function CarrierTile({
  carrier,
  logo,
  hidden,
}: {
  carrier: Carrier;
  logo: string | null;
  hidden?: boolean;
}) {
  return (
    <li
      className={`shrink-0 ${hidden ? "motion-reduce:hidden" : ""}`}
      aria-hidden={hidden || undefined}
    >
      <a
        href={carrier.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        title={`Visit ${carrier.name} (opens in a new tab)`}
        className="flex h-20 w-44 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 transition hover:border-brand-blue hover:shadow-sm"
      >
        {logo ? (
          <Image
            src={logo}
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
      </a>
    </li>
  );
}

export function CarrierCarousel() {
  const carriers = CARRIERS.map((carrier) => ({
    carrier,
    logo: findLogo(carrier.slug),
  }));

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
          WE WORK WITH {CARRIERS.length} TRUSTED INSURANCE CARRIERS
        </h2>
      </div>

      <div className="carousel-mask group mt-8 overflow-hidden motion-reduce:overflow-x-auto">
        {/* The list is rendered twice so the scroll loops seamlessly. */}
        <ul className="flex w-max gap-4 pr-4 animate-carousel group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {carriers.map(({ carrier, logo }) => (
            <CarrierTile key={carrier.slug} carrier={carrier} logo={logo} />
          ))}
          {carriers.map(({ carrier, logo }) => (
            <CarrierTile
              key={`${carrier.slug}-copy`}
              carrier={carrier}
              logo={logo}
              hidden
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
