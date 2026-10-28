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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRODSA GROUP Landing" },
      {
        name: "description",
        content:
          "PRODSA GROUP LLC connects brands, authorized distributors and global digital channels through scalable commerce and distribution solutions.",
      },
      { property: "og:title", content: "PRODSA GROUP Landing" },
      {
        property: "og:description",
        content:
          "Global distribution, digital commerce and international logistics for growing brands.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HERO_TEXT = ["Powering Brands Through", "Intelligent Distribution."];
const CHAR_DELAY = 30;

const TAGS = [
  "Online Retail",
  "Digital Distribution",
  "Ecommerce Channels",
  "Global Distribution",
  "Retail Expansion",
];

const SERVICES = [
  {
    title: "Authorized Distribution",
    body: "Structured, compliant distribution built on direct relationships with brands and authorized suppliers.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Brand Partnerships",
    body: "Long-term alliances designed around a brand's goals for reach, positioning and growth.",
    icon: (
      <>
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
      </>
    ),
  },
  {
    title: "Digital Commerce",
    body: "Scalable ecommerce channel operations that extend a brand's digital footprint.",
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
  { id: "who", label: "Who We Are" },
  { id: "what", label: "What We Do" },
  { id: "why", label: "Why Us" },
  { id: "process", label: "Process" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
}

function Index() {
  const [revealed, setRevealed] = useState(false);
  const [sub, setSub] = useState(false);
  const [cta, setCta] = useState(false);
  const [tagline, setTagline] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed inset-x-0 top-0 z-50 px-6 pt-5">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between rounded-xl border border-border bg-background/40 px-5 py-2.5 backdrop-blur-md">
          <img
            src={logoAsset.url}
            alt="PRODSA GROUP LLC"
            className="h-[46px] w-auto object-contain"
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
          <div className="flex items-center gap-4">
            <a
              href="https://prodsa-supply.square.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground transition-colors hover:text-brand md:hidden"
            >
              Catalog
            </a>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Become a Partner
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
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
              </div>
            ))}
          </h1>
          <p
            className="mx-auto mb-8 max-w-[56ch] text-lg text-muted-foreground transition-opacity duration-1000"
            style={{ opacity: sub ? 1 : 0 }}
          >
            We connect brands, authorized distributors and global digital channels through scalable
            commerce and distribution solutions.
          </p>
          <div
            className="flex flex-wrap justify-center gap-4 transition-opacity duration-1000"
            style={{ opacity: cta ? 1 : 0 }}
          >
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-[10px] bg-primary px-8 py-3.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Become a Partner
            </button>
            <button
              type="button"
              onClick={() => scrollToId("who")}
              className="rounded-[10px] border border-border bg-background/40 px-8 py-3.5 text-[15px] font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Learn More
            </button>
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
              Global Distribution. Digital Commerce. International Logistics.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Who */}
        <section id="who" className="flex flex-wrap items-center gap-14 py-[120px]">
          <div className="min-w-[320px] flex-1">
            <span className="eyebrow">Who We Are</span>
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
              PRODSA GROUP LLC builds long-term commercial relationships with brands and authorized
              distributors, expanding their presence through digital channels and international
              distribution solutions.
            </p>
            <p className="mt-3.5 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              Headquartered in the United States, we operate at the intersection of retail
              expansion, ecommerce channels and global logistics — built to scale with the partners
              we serve.
            </p>
            <p className="mt-3.5 max-w-[56ch] text-[16.5px] leading-[1.7] text-muted-foreground">
              Behind every partnership is a team that treats your brand&apos;s growth as our own.
            </p>
            <p className="mt-5 max-w-[56ch] text-[16.5px] font-medium leading-[1.7] text-brand-light">
              Trusted by [X]+ brands across [X] countries since [YEAR].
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



        {/* What */}
        <section id="what" className="pb-[120px] pt-16">
          <span className="eyebrow">What We Do</span>
          <h2 className="mt-4 max-w-[20ch] text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.15] tracking-[-0.015em]">
            End-to-end distribution, engineered for scale.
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

        {/* Trust / Social Proof */}
        <section id="trust" className="pb-[120px]">
          <div className="glass-card rounded-2xl border-brand/25 bg-navy/40 px-8 py-12">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10">
              {[
                { value: "[X]+", label: "Years in Operation" },
                { value: "[X]+", label: "Brand Partners" },
                { value: "[X]", label: "Countries Served" },
                { value: "[X]+", label: "SKUs Managed" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-[clamp(30px,3.6vw,44px)] font-medium text-brand-light">
                    {s.value}
                  </p>
                  <p className="mt-2.5 text-xs uppercase tracking-[0.08em] text-foreground/70">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-[15px] text-muted-foreground">
              Numbers behind the network we&apos;ve built.
            </p>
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
              Tell us about your brand or distribution goals — a member of our team will follow up.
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
            {submitted ? (
              <div className="glass-card rounded-2xl p-8">
                <h3 className="mb-2 font-medium">Thank you.</h3>
                <p className="text-[14.5px] text-muted-foreground">
                  Your message has been received. Our team will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <input
                  type="text"
                  placeholder="Company"
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <textarea
                  rows={4}
                  placeholder="Message"
                  className="resize-y rounded-lg border border-input bg-foreground/5 px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-primary py-3 text-[14.5px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Send Message
                </button>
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
