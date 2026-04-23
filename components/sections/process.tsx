import { PROCESS } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function SectionProcess() {
  return (
    <section className="sec process-sec" id="process">
      <Reveal className="sec-head center">
        <span className="mono sec-label">What to Expect</span>
        <h2>
          Simple from start <em>to finish</em>
        </h2>
        <p className="sec-sub">No stress, no surprises — just four easy steps.</p>
      </Reveal>
      <div className="process-grid">
        {PROCESS.map((s, i) => (
          <Reveal key={s.step} delay={i * 60} className="process-card">
            <div className="process-num">{s.step}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
