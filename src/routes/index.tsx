import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import logoAsset from "@/assets/logo.png.asset.json";
import networkMapAsset from "@/assets/us-sa-network.png.asset.json";
import teamAsset from "@/assets/warehouse-team.png.asset.json";
import warehouseAisleAsset from "@/assets/warehouse-aisle.png.asset.json";
import portTerminalAsset from "@/assets/port-terminal.png.asset.json";
import inventoryScanAsset from "@/assets/inventory-scan.png.asset.json";
import fulfillmentAsset from "@/assets/order-fulfillment.png.asset.json";

import partnershipAsset from "@/assets/partnership-realistic.png.asset.json";
import portAsset from "@/assets/port-sunset.png.asset.json";
import highwayAsset from "@/assets/highway.webp.asset.json";
import heroVideoAsset from "@/assets/hero.mp4.asset.json";

// Set this to your Formspree (or similar) form endpoint, e.g. "https://formspree.io/f/xxxxxxxx".
// Leave empty and both forms below will tell visitors honestly that the form isn't connected yet,
// instead of showing a fake "message sent" confirmation.
const FORM_ENDPOINT = "";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRODSA GROUP LLC | Wholesale Distribution & Supply" },
      {
        name: "description",
        content:
          "PRODSA GROUP LLC is a U.S.-based wholesale distribution and supply company connecting manufacturers, brands and authorized distributors with commercial buyers.",
      },
      { property: "og:title", content: "PRODSA GROUP LLC | Wholesale Distribution & Supply" },
      {
        property: "og:description",
        content:
          "Wholesale purchasing, product sourcing and commercial distribution for manufacturers, suppliers and business buyers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HERO_TEXT = ["Wholesale Distribution", "& Supply."];
const CHAR_DELAY = 30;

const TAGS = [
  "Wholesale Purchasing",
  "Product Sourcing",
  "Supplier Partnerships",
  "Commercial Distribution",
  "Market Expansion",
];

const SERVICES = [
  {
    title: "Wholesale Purchasing",
    body: "Commercial purchasing of products from manufacturers, brands and wholesale distributors.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Supplier Partnerships",
    body: "Building professional and sustainable business relationships with manufacturers and suppliers.",
    icon: (
      <>
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
      </>
    ),
  },
  {
    title: "Product Sourcing",
    body: "Identifying quality products and developing reliable sourcing relationships across multiple product categories.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.5 2.2 2.5 13.8 0 16M12 4c-2.5 2.2-2.5 13.8 0 16" />
      </>
    ),
  },
  {
    title: "Import & Export",
    body: "Cross-border trade managed end to end, from origin to destination market.",
    icon: (
      <>
        <path d="M4 8h11M15 8l-3-3M15 8l-3 3" />
        <path d="M20 16H9M9 16l3-3M9 16l3 3" />
      </>
    ),
  },
  {
    title: "Inventory Management",
    body: "Precision inventory planning that keeps supply aligned with demand across channels.",
    icon: (
      <>
        <rect x="5" y="6" width="14" height="4" rx="1" />
        <rect x="5" y="14" width="14" height="4" rx="1" />
      </>
    ),
  },
  {
    title: "International Logistics",
    body: "Global freight and delivery orchestration built for reliability at scale.",
    icon: (
      <>
        <rect x="3" y="9" width="11" height="7" rx="1" />
        <path d="M14 12h4l3 3v1h-7z" />
        <circle cx="7.5" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </>
    ),
  },
  {
    title: "Market Expansion",
    body: "A measured path into new regions and channels, grounded in operational readiness.",
    icon: (
      <>
        <path d="M4 16l6-6 4 4 6-7" />
        <path d="M15 7h5v5" />
      </>
    ),
  },
  {
    title: "Wholesale Solutions",
    body: "Volume-based commercial terms structured for durable, mutual growth.",
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1" />
        <rect x="13" y="4" width="7" height="7" rx="1" />
        <rect x="4" y="13" width="7" height="7" rx="1" />
        <rect x="13" y="13" width="7" height="7" rx="1" />
      </>
    ),
  },
];

const PRODUCT_CATEGORIES = [
  {
    title: "Construction & Industrial Supplies",
    body: "Materials and equipment sourced for construction and industrial commercial buyers.",
    icon: (
      <>
        <path d="M4 21V9l8-5 8 5v12" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  {
    title: "Safety & Personal Protective Equipment",
    body: "PPE and safety products sourced from qualified manufacturers and suppliers.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6l7-3z" />
      </>
    ),
  },
  {
    title: "Tools & Hardware",
    body: "Commercial and industrial tools and hardware for wholesale distribution.",
    icon: (
      <>
        <path d="M14.7 6.3a4 4 0 0 1-5.3 5.3L4 17l3 3 5.4-5.4a4 4 0 0 1 5.3-5.3l-2.3 2.3-2-2z" />
      </>
    ),
  },
  {
    title: "Home Improvement",
    body: "Home improvement products sourced for commercial and retail distribution channels.",
    icon: (
      <>
        <path d="M4 11.5L12 5l8 6.5" />
        <path d="M6 10v9h12v-9" />
      </>
    ),
  },
  {
    title: "Electronics & Accessories",
    body: "Consumer and commercial electronics accessories sourced for wholesale supply.",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path d="M9 18h6" />
      </>
    ),
  },
  {
    title: "General Merchandise",
    body: "A broad range of general merchandise categories, based on supplier availability.",
    icon: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="1" />
        <path d="M4 11h16M9 7V5a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
];

const REASONS = [
  { title: "Trusted Partnerships", body: "Relationships built on reliability, not transactions." },
  { title: "Scalable Distribution", body: "Infrastructure that grows with demand." },
  { title: "Operational Excellence", body: "Disciplined execution across every stage." },
  { title: "Transparent Processes", body: "Clear terms and visibility at every step." },
  { title: "Long-Term Relationships", body: "We plan for years, not quarters." },
  { title: "Global Reach", body: "Channels spanning multiple regions." },
  { title: "Fast Execution", body: "Momentum from agreement to shelf." },
];

const STATS = [
  { value: "Expanding", label: "Growing Network" },
  { value: "Trusted", label: "Strategic Partnerships" },
  { value: "Coast to Coast", label: "Nationwide Distribution" },
  { value: "Multi-Region", label: "International Operations" },
];

const PROCESS = [
  { n: "01", title: "Discovery", body: "Understanding your brand, products and growth goals." },
  {
    n: "02",
    title: "Supplier Qualification",
    body: "Verifying authorization, terms and operational fit.",
  },
  {
    n: "03",
    title: "Commercial Agreement",
    body: "Structuring terms built for a lasting relationship.",
  },
  {
    n: "04",
    title: "Distribution Strategy",
    body: "Mapping channels, logistics and market entry.",
  },
  {
    n: "05",
    title: "Long-Term Partnership",
    body: "Scaling together with ongoing support and visibility.",
  },
];

const NAV = [
  { id: "about", label: "About Us" },
  { id: "business", label: "Our Business" },
  { id: "products", label: "Product Categories" },
  { id: "partners", label: "Supplier Partnerships" },
  { id: "contact", label: "Contact" },
];

type SubmitStatus = "idle" | "sending" | "success" | "error" | "not_configured";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - 76,
    behavior: "smooth",
  });
}

async function submitToFormEndpoint(form: HTMLFormElement): Promise<SubmitStatus> {
  if (!FORM_ENDPOINT) return "not_configured";
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    return res.ok ? "success" : "error";
  } catch {
    return "error";
  }
}

function FormStatusNote({ status }: { status: SubmitStatus }) {
  if (status === "not_configured") {
    return (
      <p className="mt-3 text-[13px] text-muted-foreground">
        This form isn&apos;t connected yet — please email{" "}
        <a href="mailto:info@prodsagroup.com" className="text-brand-light hover:underline">
          info@prodsagroup.com
        </a>{" "}
        directly in the meantime.
      </p>
    );
  }
  if (status === "error") {
    return (
      <p className="mt-3 text-[13px] text-muted-foreground">
        Something went wrong sending your message. Please try again or email{" "}
        <a href="mailto:info@prodsagroup.com" className="text-brand-light hover:underline">
          info@prodsagroup.com
        </a>
        .
      </p>
    );
  }
  return null;
}

function Index() {
  const [revealed, setRevealed] = useState(false);
  const [sub, setSub] = useState(false);
  const [cta, setCta] = useState(false);
  const [tagline, setTagline] = useState(false);
  const [contactStatus, setContactStatus] = useState<SubmitStatus>("idle");
  const [partnerStatus, setPartnerStatus] = useState<SubmitStatus>("idle");

  useEffect(() => {
    const timers = [
      setTimeout(() => setRevealed(true), 200),
      setTimeout(() => setSub(true), 800),
      setTimeout(() => setCta(true), 1200),
      setTimeout(() => setTagline(true), 1400),
    ];

    const onScroll = () => {
      const y = window.scrollY;
      const video = document.getElementById("hero-video");
      if (video) video.style.transform = `translateY(${y * 0.3}px)`;
      document.querySelectorAll<HTMLElement>(".parallax-media").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = `translateY(${center * -0.12}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus("sending");
    setContactStatus(await submitToFormEndpoint(e.currentTarget));
  };

  const handlePartnerSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPartnerStatus("sending");
    setPartnerStatus(await submitToFormEndpoint(e.currentTarget));
  };

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-xl border border-border bg-background/40 px-3 py-2 backdrop-blur-md sm:px-5 sm:py-2.5">
          <img
            src={logoAsset.url}
            alt="PRODSA GROUP LLC"
            className="h-[32px] w-auto shrink-0 object-contain sm:h-[46px]"
          />
          <div className="hidden gap-7 text-sm md:flex">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(item.id);
                }}
                className="text-foreground transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://prodsa-supply.square.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-brand"
            >
              Catalog
            </a>
          </div>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => scrollToId("partners")}
              className="hidden rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-primary-foreground transition-colors hover:bg-primary/90 sm:px-5 sm:py-2 sm:text-sm md:inline-block"
            >
              Partner With Us
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
        <video
          id="hero-video"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-[120%] w-full object-cover opacity-50 will-change-transform"
        >
          <source src={heroVideoAsset.url} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1100px 700px at 85% -10%, color-mix(in oklab, var(--color-brand) 35%, transparent), transparent 60%), radial-gradient(900px 600px at -10% 100%, color-mix(in oklab, var(--color-navy) 90%, transparent), transparent 55%), color-mix(in oklab, var(--color-background) 55%, transparent)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-32 text-center">
          <h1 className="mb-5 text-[clamp(34px,6vw,68px)] font-normal leading-[1.08] tracking-[-0.03em]">
            {HERO_TEXT.map((line, lineIndex) => (
              <div key={line} className="flex flex-wrap justify-center">
                {line.split("").map((ch, charIndex) => (
                  <span
                    key={`${lineIndex}-${charIndex}`}
                    className="inline-block transition-all duration-500"
                    style={{
                      opacity: revealed ? 1 : 0,
                      transform: revealed ? "translateX(0)" : "translateX(-18px)",
                      transitionDelay: `${lineIndex * line.length * CHAR_DELAY + charIndex * CHAR_DELAY}ms`,
                    }}
                  >
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </div>
            ))}
          </h1>
          <p
            className="mx-auto mb-8 max-w-[56ch] text-lg text-muted-foreground transition-opacity duration-1000"
            style={{ opacity: sub ? 1 : 0 }}
          >
            PRODSA GROUP LLC focuses on wholesale purchasing, product sourcing and building reliable
            commercial relationships with manufacturers, brands and suppliers.
          </p>
          <div
            className="flex flex-wrap justify-center gap-4 transition-opacity duration-1000"
            style={{ opacity: cta ? 1 : 0 }}
          >
            <button
              type="button"
              onClick={() => scrollToId("partners")}
              className="rounded-[10px] bg-primary px-8 py-3.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Partner With Us
            </button>
            <button
              type="button"
              onClick={() => scrollToId("business")}
              className="rounded-[10px] border border-border bg-background/40 px-8 py-3.5 text-[15px] font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Explore Our Business
            </button>
            <a
              href="https://prodsa-supply.square.site"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[10px] border border-border bg-background/40 px-8 py-3.5 text-[15px] font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground md:hidden"
            >
              Catalog
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
              className="rounded-[10px] px-8 py-3.5 text-[15px] font-semibold text-brand-light underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Book a 15-Min Call
            </a>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-9 z-10 flex justify-center">
          <div
            className="rounded-xl border border-border bg-background/40 px-6 py-3 backdrop-blur-sm transition-opacity duration-1000"
            style={{ opacity: tagline ? 1 : 0 }}
          >
            <p className="text-base font-light tracking-[0.02em]">
              Wholesale Purchasing. Product Sourcing. Commercial Distribution.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6">
        {/* About */}
        <section id="about" className="flex flex-wrap items-center gap-14 py-[120px]">
          <div className="min-w-[320px] flex-1">
            <span className="eyebrow">About Us</span>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
              A trusted partner behind growing brands.
            </h2>
            <figure className="m-0 mt-5 overflow-hidden rounded-2xl">
              <img
                src={partnershipAsset.url}
                alt="Business partnership meeting"
                className="parallax-media aspect-[16/9] w-full rounded-2xl object-cover will-change-transform"
                loading="lazy"
              />
            </figure>
            <p className="mt-6 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              PRODSA GROUP LLC is a U.S.-based wholesale purchasing and distribution company focused
              on sourcing quality products, developing supplier relationships and serving commercial
              customers.
            </p>
            <p className="mt-3.5 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              We build long-term commercial relationships with manufacturers, brands and authorized
              distributors, expanding their reach through structured wholesale distribution and
              reliable commercial supply.
            </p>
            <p className="mt-3.5 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              Headquartered in the United States, we operate at the intersection of wholesale
              purchasing, supplier partnerships and commercial distribution — built to scale with
              the partners we serve.
            </p>
            <p className="mt-3.5 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              Behind every partnership is a team that treats your brand&apos;s growth as our own.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-brand/50 px-3 py-1 text-[11px] text-brand-light"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="pb-[120px]">
          <span className="eyebrow">Our Team</span>
          <h2 className="mt-4 max-w-[20ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            The People Behind the Network
          </h2>
          <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
            Real operations, real people, moving your brand forward.
          </p>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {[
              { caption: "Warehouse operations", src: warehouseAisleAsset.url },
              { caption: "Team at work", src: teamAsset.url },
              { caption: "Inbound logistics", src: portTerminalAsset.url },
              { caption: "Order fulfillment", src: fulfillmentAsset.url },
            ].map(({ caption, src }) => (
              <figure
                key={caption}
                className="glass-card m-0 overflow-hidden rounded-2xl bg-muted/40"
              >
                <img
                  src={src}
                  alt={caption}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-[13px] text-muted-foreground">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Our Business */}
        <section id="business" className="pb-[120px] pt-16">
          <span className="eyebrow">Our Business Solutions</span>
          <h2 className="mt-4 max-w-[20ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            End-to-end wholesale distribution, engineered for scale.
          </h2>
          <div className="mt-13 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className={`glass-card rounded-2xl p-7 ${i % 2 === 1 ? "lg:mt-7" : ""}`}
              >
                <div className="flex size-11 items-center justify-center rounded-[10px] bg-brand/15 text-brand-light">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.icon}
                  </svg>
                </div>
                <h3 className="mb-2 mt-4 text-[17px] font-medium">{s.title}</h3>
                <p className="text-[13.5px] text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Product Categories */}
        <section id="products" className="pb-[120px] pt-10">
          <span className="eyebrow">Product Categories</span>
          <h2 className="mt-4 max-w-[22ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            Categories we source and distribute.
          </h2>
          <p className="mt-4 max-w-[60ch] text-[16.5px] leading-[1.7] text-muted-foreground">
            Product categories reflect our sourcing and distribution interests. Availability varies.
          </p>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
            {PRODUCT_CATEGORIES.map((c) => (
              <div key={c.title} className="glass-card rounded-2xl p-7">
                <div className="flex size-11 items-center justify-center rounded-[10px] bg-brand/15 text-brand-light">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {c.icon}
                  </svg>
                </div>
                <h3 className="mb-2 mt-4 text-[17px] font-medium">{c.title}</h3>
                <p className="text-[13.5px] text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why */}
        <section id="why" className="pb-[120px] pt-10">
          <span className="eyebrow">Why Work With Us</span>
          <h2 className="mb-13 mt-4 max-w-[20ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            Built on trust, engineered for scale.
          </h2>
          <div className="relative">
            <div className="absolute inset-x-0 top-[9px] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="grid grid-cols-[repeat(7,minmax(150px,1fr))] gap-4 overflow-x-auto pb-2">
              {REASONS.map((r, i) => (
                <div key={r.title} className={i % 2 === 1 ? "mt-9" : ""}>
                  <div className="size-[18px] rounded-full bg-brand" />
                  <h4 className="mb-1.5 mt-4 text-[15px] font-medium">{r.title}</h4>
                  <p className="text-[13px] text-muted-foreground">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Freight banner */}
      <section className="relative h-[420px] overflow-hidden">
        <img
          src={highwayAsset.url}
          alt="Highway freight logistics network"
          className="parallax-media absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-background/20 to-background/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1200px] items-end px-6 pb-10">
          <p className="text-base font-light tracking-[0.02em] text-muted-foreground">
            Nationwide freight corridors connecting distribution centers coast to coast.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-navy to-brand py-[72px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-10 px-6">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-[clamp(24px,3vw,34px)] font-medium">{s.value}</p>
              <p className="mt-2.5 text-xs uppercase tracking-[0.08em] text-foreground/70">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Map */}
        <section id="map" className="py-[120px]">
          <span className="eyebrow">Global Reach</span>
          <h2 className="mb-2 mt-4 max-w-[22ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            Where distribution meets the world.
          </h2>
          <p className="mb-10 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
            Operating from the United States, our network connects with partners across South
            America, Europe and Asia.
          </p>
          <div className="glass-card overflow-hidden rounded-[20px] p-2">
            <img
              src={networkMapAsset.url}
              alt="Distribution network connecting the United States and South America"
              className="mx-auto block w-full max-w-[900px] rounded-[16px] object-cover"
              width={1344}
              height={1008}
              loading="lazy"
            />
          </div>
        </section>

        {/* Process */}
        <section id="process" className="pb-[120px] pt-5">
          <span className="eyebrow">Our Process</span>
          <h2 className="mb-13 mt-4 max-w-[18ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            A clear path to partnership.
          </h2>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative overflow-hidden rounded-[20px]">
              <img
                src={portAsset.url}
                alt="Container terminal at sunset with freight being loaded"
                loading="lazy"
                className="h-full min-h-[360px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-6 text-[13.5px] leading-[1.6] text-muted-foreground">
                From port to shelf — cargo moving through our partner terminals every day.
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
              {PROCESS.map((p) => (
                <div key={p.n} className="glass-card rounded-2xl p-6">
                  <p className="text-[15px] font-semibold text-gold">{p.n}</p>
                  <h4 className="mb-2 mt-3 text-[17px] font-medium">{p.title}</h4>
                  <p className="text-[13.5px] text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supplier Partnerships */}
        <section id="partners" className="pb-[120px] pt-5">
          <div className="flex flex-wrap gap-14">
            <div className="min-w-[300px] flex-1">
              <span className="eyebrow">Become a Supplier Partner</span>
              <h2 className="mt-4 max-w-[18ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
                Let&apos;s Build a Strong Business Relationship.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[16.5px] leading-[1.7] text-muted-foreground">
                PRODSA GROUP welcomes opportunities to establish commercial relationships with
                manufacturers, brands and wholesale distributors. If you represent a brand or supply
                business looking to grow through a reliable distribution partner, we&apos;d like to
                hear from you.
              </p>
            </div>
            <div className="min-w-[320px] flex-1">
              {partnerStatus === "success" ? (
                <div className="glass-card rounded-2xl p-8">
                  <h3 className="mb-2 font-medium">Thank you.</h3>
                  <p className="text-[14.5px] text-muted-foreground">
                    Your message has been received. Our team will be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePartnerSubmit} className="flex flex-col gap-3.5">
                  <input type="hidden" name="_subject" value="New Supplier Partnership Inquiry" />
                  <input
                    type="text"
                    name="company_name"
                    placeholder="Company Name"
                    required
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <input
                    type="text"
                    name="contact_person"
                    placeholder="Contact Person"
                    required
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <input
                    type="email"
                    name="business_email"
                    placeholder="Business Email"
                    required
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <input
                    type="tel"
                    name="phone_number"
                    placeholder="Phone Number"
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <input
                    type="text"
                    name="company_website"
                    placeholder="Company Website"
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <input
                    type="text"
                    name="product_categories"
                    placeholder="Product Categories"
                    className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Message"
                    className="resize-y rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                  />
                  <button
                    type="submit"
                    disabled={partnerStatus === "sending"}
                    className="rounded-lg bg-primary py-3 text-[14.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                  >
                    {partnerStatus === "sending" ? "Sending…" : "Become a Supplier"}
                  </button>
                  <FormStatusNote status={partnerStatus} />
                </form>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <section
        className="relative px-6 py-[140px] text-center"
        style={{
          background:
            "radial-gradient(900px 500px at 50% 0%, color-mix(in oklab, var(--color-brand) 35%, transparent), transparent 65%), var(--color-background)",
        }}
      >
        <h2 className="mx-auto max-w-[16ch] text-[clamp(28px,4vw,48px)] font-medium leading-[1.15] tracking-[-0.015em]">
          Let's Build Stronger Distribution Together
        </h2>
        <div className="mt-9">
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-[10px] bg-primary px-[46px] py-[18px] text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-[1200px] px-6 py-[100px]">
        <div className="flex flex-wrap gap-14">
          <div className="min-w-[300px] flex-1">
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 max-w-[14ch] text-[clamp(24px,3vw,34px)] font-medium">
              Start a conversation.
            </h2>
            <p className="mt-4.5 max-w-[44ch] text-[15.5px] leading-[1.7] text-muted-foreground">
              Tell us about your brand, products or distribution goals — a member of our team will
              follow up.
            </p>
            <div className="mt-7 flex flex-col gap-3.5">
              <div className="flex items-center gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
                </svg>
                <span className="text-[14.5px]">Sterling, VA</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <a
                  href="mailto:info@prodsagroup.com"
                  className="text-[14.5px] text-foreground no-underline hover:text-brand"
                >
                  info@prodsagroup.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-brand)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="text-[14.5px] text-muted-foreground">Sterling, VA</span>
              </div>
            </div>
          </div>
          <div className="min-w-[320px] flex-1">
            {contactStatus === "success" ? (
              <div className="glass-card rounded-2xl p-8">
                <h3 className="mb-2 font-medium">Thank you.</h3>
                <p className="text-[14.5px] text-muted-foreground">
                  Your message has been received. Our team will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-3.5">
                <input type="hidden" name="_subject" value="New General Inquiry" />
                <input
                  type="text"
                  name="full_name"
                  placeholder="Full Name"
                  required
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Message"
                  className="resize-y rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="rounded-lg bg-primary py-3 text-[14.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  {contactStatus === "sending" ? "Sending…" : "Send Message"}
                </button>
                <FormStatusNote status={contactStatus} />
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 border-t border-border px-6 py-8">
        <span className="text-[13px] text-muted-foreground">
          © 2026 PRODSA GROUP LLC. All rights reserved.
        </span>
        <span className="text-[13px] text-muted-foreground">Sterling, VA</span>
      </footer>
    </div>
  );
}
