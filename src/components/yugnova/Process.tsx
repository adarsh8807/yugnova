import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";

const steps = [
  { n: "01", title: "Discovery", desc: "Deep-dive into your goals, users, and constraints. We listen before we build." },
  { n: "02", title: "Design", desc: "Wireframes to high-fidelity prototypes. Every interaction is intentional." },
  { n: "03", title: "Develop", desc: "Clean, scalable code with performance and security at every layer." },
  { n: "04", title: "Launch & Scale", desc: "Deployment, monitoring, and ongoing support as your product grows." },
];

export function Process() {
  return (
    <section id="process" className="relative py-28 md:py-32 bg-[color:var(--background)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel center>How We Work</SectionLabel>
          <h2 className="font-display mt-6 text-[clamp(36px,5vw,72px)] font-extrabold leading-[1] tracking-[-0.03em]">
            Our proven <span className="gradient-text">process</span>
          </h2>
        </div>

        <div className="mt-20 relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0">
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px"
            style={{ background: "linear-gradient(90deg, transparent, var(--primary), transparent)" }} />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative text-center px-6"
            >
              <div className="relative mx-auto h-16 w-16 grid place-items-center rounded-full bg-[color:var(--surface)] border border-[color:var(--border-strong)] font-display text-2xl font-extrabold text-[color:var(--primary)] transition-all duration-500 group-hover:bg-[color:var(--primary)] group-hover:text-white group-hover:scale-110">
                <span className="absolute -inset-1 rounded-full border border-dashed border-[color:var(--border-strong)] animate-spin-slow" />
                {s.n}
              </div>
              <h4 className="font-display mt-6 text-lg font-bold">{s.title}</h4>
              <p className="mt-2.5 text-sm leading-[1.6] text-[color:var(--text-soft)] max-w-[220px] mx-auto">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
