import { motion } from "framer-motion";

type Service = {
  num: string;
  title: string;
  desc: string;
  features: string[];
  price: string;
  oldPrice: string;
  save: string;
};

const services: Service[] = [
  {
    num: "01",
    title: "Web Development",
    desc: "Modern, high-performance websites and applications engineered for speed, scalability, and conversion.",
    features: [
      "Business Websites & Landing Pages",
      "Custom Web Applications",
      "E-Commerce Solutions",
      "Progressive Web Apps",
      "CMS Integration",
    ],
    price: "₹49,999",
    oldPrice: "₹79,999",
    save: "SAVE 37%",
  },
  {
    num: "02",
    title: "Mobile Applications",
    desc: "Native and cross-platform mobile experiences that users love — from iOS and Android to Flutter and React Native.",
    features: [
      "iOS & Android Native Apps",
      "Cross-Platform Development",
      "App Store Deployment",
      "Push Notifications & Analytics",
      "Offline-First Architecture",
    ],
    price: "₹89,999",
    oldPrice: "₹1,49,999",
    save: "SAVE 40%",
  },
  {
    num: "03",
    title: "UI / UX Design",
    desc: "User-centered design that balances aesthetics with functionality for exceptional digital experiences.",
    features: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Visual Design Systems",
      "Interaction Design",
      "Usability Testing",
    ],
    price: "₹39,999",
    oldPrice: "₹64,999",
    save: "SAVE 37%",
  },
  {
    num: "04",
    title: "Maintenance & Support",
    desc: "Ongoing technical care to keep your digital presence secure, fast, and current.",
    features: [
      "Security Updates & Patches",
      "Performance Monitoring",
      "Content Updates",
      "Feature Enhancements",
      "Monthly Reporting",
    ],
    price: "₹14,999",
    oldPrice: "₹24,999",
    save: "SAVE 37%",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-[color:var(--surface)] pt-28 md:pt-32 pb-12"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-[color:var(--text-dim)]">
            01 / 04 · Services
          </div>
          <h2 className="font-display mt-5 text-[clamp(40px,6vw,84px)] font-extrabold leading-[1] tracking-[-0.035em]">
            Comprehensive <span className="gradient-text">Digital</span> Solutions
          </h2>
          <p className="mt-6 text-[15px] md:text-base text-[color:var(--text-soft)] max-w-xl mx-auto leading-[1.6]">
            From elegant web experiences to rigorous security assessments — every
            service delivered with precision.
          </p>
        </div>

        {/* Sticky stacked cards */}
        <div className="mt-20 relative">
          {services.map((s, i) => (
            <div
              key={s.num}
              className="sticky"
              style={{
                top: `${100 + i * 28}px`,
                marginBottom: `28px`,
                zIndex: 10 + i,
              }}
            >
              <ServiceCard data={s} index={i} />
            </div>
          ))}
        </div>
      </div>
      {/* Spacer to allow last card to fully reveal before next section */}
      <div className="h-[20vh]" />
    </section>
  );
}

function ServiceCard({ data, index }: { data: Service; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className="relative overflow-hidden rounded-[28px] border border-[color:var(--border-strong)] bg-[color:var(--background)] backdrop-blur-xl"
      style={{
        boxShadow:
          "0 30px 60px -30px rgba(0,0,0,0.45), 0 0 0 1px var(--border-soft) inset",
      }}
    >
      {/* Subtle gradient wash */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(1200px 400px at 90% -10%, rgba(0,71,171,0.10), transparent 60%)",
        }}
      />

      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 p-8 md:p-14 min-h-[360px] md:min-h-[420px] items-start">
        {/* Left — number + title + desc */}
        <div className="md:col-span-5">
          <span className="inline-block font-mono text-[11px] tracking-[0.15em] font-bold bg-[color:var(--foreground)] text-[color:var(--background)] px-2 py-1 rounded">
            {data.num}
          </span>
          <h3 className="font-display mt-5 text-[34px] md:text-[44px] leading-[1.05] font-extrabold tracking-[-0.025em]">
            {data.title}
          </h3>
          <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-[color:var(--text-soft)]">
            {data.desc}
          </p>
        </div>

        {/* Middle — feature list */}
        <ul className="md:col-span-4 space-y-3 md:pt-2">
          {data.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 text-[14px] md:text-[15px] text-[color:var(--foreground)]/85 border-b border-dashed border-[color:var(--border-soft)] pb-2"
            >
              <span className="text-[color:var(--primary)]">→</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Right — price */}
        <div className="md:col-span-3 md:text-right md:pt-2">
          <div className="font-mono text-[13px] line-through text-[color:var(--text-dim)]">
            {data.oldPrice}
          </div>
          <div className="font-display mt-1 text-[36px] md:text-[40px] font-extrabold tracking-[-0.02em]">
            {data.price}
          </div>
          <span className="inline-block mt-2 text-[10px] font-bold tracking-[0.15em] bg-red-600 text-white px-2 py-1 rounded">
            {data.save}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
