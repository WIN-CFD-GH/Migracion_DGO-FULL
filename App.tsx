import React, { useEffect, useState } from "react";
import { X, ChevronDown, ArrowRight, MessageCircle, AlertTriangle, CheckCircle2, PhoneCall } from "lucide-react";
import infographicUrl from "container:///mnt/data/src/assets/8a82bf2fd4dbdf4a-infograf_a_2.jpg";
import logoUrl from "container:///mnt/data/src/assets/d82196717e46d517-win-logo.png";

type SectionId = 1 | 2 | 3 | 4 | 5 | 6;

const sections: { id: SectionId; kicker: string; title: string }[] = [
  { id: 1, kicker: "Primero, informa", title: "3 condiciones a informar aunque el cliente no pregunte" },
  { id: 2, kicker: "El flujo de la llamada", title: "5 pasos que lo definen todo" },
  { id: 3, kicker: "El mensaje central", title: "Lo esencial" },
  { id: 4, kicker: "Responde con seguridad", title: "Ante objeciones" },
  { id: 5, kicker: "Cuida cada palabra", title: "¡Alto! Evita decir estas frases" },
  { id: 6, kicker: "Solo si el cliente lo pide", title: "Si quiere Prime" },
];

const faqs = [
  {
    q: "¿Qué cambia en mi plan?",
    a: "Tu plan DGO Básico pasa a contar con la parrilla de canales de DGO Full: de más de 80 a más de 110 canales. Sigues pagando lo mismo que pagas hoy, sin costo adicional."
  },
  {
    q: "¿Por qué me llegó este mensaje?",
    a: "Porque el mensaje es de WIN y tu plan DGO Básico a partir de ahora contará con la parrilla de canales de DGO Full. Es una ampliación de tu parrilla, no un cambio de plan."
  },
  {
    q: "¿Tengo que hacer algún trámite?",
    a: "No. No tienes que hacer ningún trámite para recibir la ampliación de la parrilla. Solo recibe la información y confirma que todo quedó claro."
  },
  {
    q: "¿Me van a cobrar más?",
    a: "No. Seguirás pagando lo mismo que pagas hoy y la ampliación no tiene costo adicional."
  },
  {
    q: "¿Incluye Prime Video?",
    a: "No. Esta ampliación no incluye Prime Video. Si quieres, te cuento sobre el plan DGO Full con Amazon Prime."
  },
  {
    q: "¿Qué canales nuevos voy a tener?",
    a: "Tendrás acceso a la parrilla de DGO Full. No enumeres canales de memoria: usa solo la lista oficial."
  }
];

function Modal({ title, kicker, onClose, children }: { title: string; kicker: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 overflow-y-auto bg-[rgba(15,0,8,0.72)] z-50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="min-h-full flex items-center justify-center">
        <div className="modal-panel w-full max-w-[680px] max-h-none overflow-visible">
          <div className="flex items-start justify-between gap-4 p-5 sm:p-7 pb-0">
            <div>
              <p className="text-[12px] font-extrabold tracking-[0.14em] uppercase text-[#FF5A0A]">{kicker}</p>
              <h2 className="text-[26px] sm:text-[32px] leading-[1.1] font-black tracking-tight mt-2 [overflow-wrap:anywhere]">{title}</h2>
            </div>
            <button onClick={onClose} aria-label="Cerrar" className="shrink-0 w-10 h-10 rounded-full bg-[#F8F8F8] grid place-items-center hover:bg-[#FFF0E7] focus:outline-none focus:ring-2 focus:ring-[#FF5A0A]">
              <X size={20} />
            </button>
          </div>
          <div className="p-5 sm:p-7 pt-4 max-h-[72vh] overflow-y-auto">{children}</div>
          <div className="px-5 sm:px-7 pb-6"><button onClick={onClose} className="w-full sm:w-auto bg-[#0F0008] text-white font-bold rounded-full px-6 py-3">Cerrar</button></div>
        </div>
      </div>
    </div>
  );
}

function SectionContent({ id }: { id: SectionId }) {
  if (id === 1) return (
    <div className="space-y-5">
      <p className="text-[16px] leading-relaxed">Informa estas 3 condiciones en la llamada, aunque el cliente no pregunte.</p>
      <div className="grid gap-3">
        <div className="condition-card"><p className="font-black"><span className="text-[#FF5A0A]">1.</span> Mismo precio</p><p className="mt-1 text-[15px]">Seguirás pagando lo mismo que pagas hoy.</p></div>
        <div className="condition-card"><p className="font-black"><span className="text-[#FF5A0A]">2.</span> Sin costo adicional</p><p className="mt-1 text-[15px]">La ampliación no tiene costo adicional.</p></div>
        <div className="condition-card"><p className="font-black"><span className="text-[#FF5A0A]">3.</span> Sin Prime Video</p><p className="mt-1 text-[15px]">Esta ampliación no incluye Prime Video.</p></div>
      </div>
      <div><p className="text-sm font-bold uppercase tracking-wide text-[#FF5A0A] mb-2">Guion</p><p className="script-box text-[16px] leading-relaxed">“Tu plan pasa a tener la parrilla de DGO Full: de más de 80 a más de 110 canales. Sigues pagando lo mismo, sin costo adicional.”</p></div>
    </div>
  );
  if (id === 2) return (
    <div className="space-y-5">
      <p className="text-[16px] leading-relaxed">Sigue este orden. No adelantes el cierre sin confirmar que la información quedó clara.</p>
      <ol className="space-y-4">
        <li className="flex gap-3"><span className="section-num">1</span><div><p className="font-black">Saluda y escucha</p><p className="text-[15px] mt-1">Saluda y deja que el cliente cuente su duda.</p></div></li>
        <li className="flex gap-3"><span className="section-num">2</span><div><p className="font-black">Confirma</p><p className="script-box mt-2 text-[15px] leading-relaxed">“Gracias por la espera, [Nombre]. Te confirmo que el mensaje que recibiste es de WIN y tu plan DGO Básico a partir de ahora contará con la parrilla de canales de DGO Full.”</p></div></li>
        <li className="flex gap-3"><span className="section-num">3</span><div><p className="font-black">Explica lo esencial</p><p className="text-[15px] mt-1">Explica lo esencial en una sola respuesta con las 3 condiciones.</p></div></li>
        <li className="flex gap-3"><span className="section-num">4</span><div><p className="font-black">Asegura</p><p className="script-box mt-2 text-[15px] leading-relaxed">“¿Todo claro con la información, [Nombre]?”</p></div></li>
        <li className="flex gap-3"><span className="section-num">5</span><div><p className="font-black">Cierre</p><p className="script-box mt-2 text-[15px] leading-relaxed">“¿Hay algo más en lo que te pueda ayudar? Gracias por seguir confiando en WIN, [Nombre]. Que tengas un excelente día.”</p></div></li>
      </ol>
    </div>
  );
  if (id === 3) return (
    <div className="space-y-5">
      <p className="text-[18px] leading-relaxed font-bold">En una sola respuesta, comunica las 3 condiciones.</p>
      <div className="bg-[#FFF8E1] rounded-2xl p-5 sm:p-6">
        <p className="text-[17px] leading-relaxed">Tu plan pasa a tener la parrilla de DGO Full: de más de 80 a más de 110 canales. Sigues pagando lo mismo, sin costo adicional. Esta ampliación no incluye Prime Video.</p>
      </div>
      <p className="text-[15px] leading-relaxed text-[#5a4f52]">No dividas el mensaje en varias respuestas ni dejes una condición para el final. El cliente debe salir de la llamada con las tres ideas claras.</p>
    </div>
  );
  if (id === 4) return (
    <div className="space-y-5">
      <p className="text-[16px] leading-relaxed">Responde con el guion exacto. No improvises montos, beneficios ni canales.</p>
      <div className="space-y-4">
        <div><p className="font-black">¿Me van a cobrar más?</p><p className="script-box mt-2">“No. Seguirás pagando lo mismo que pagas hoy y la ampliación no tiene costo adicional.”</p></div>
        <div><p className="font-black">¿Incluye Prime Video?</p><p className="script-box mt-2">“No, [Nombre]. Esta ampliación no incluye Prime Video. Si quieres, te cuento sobre el plan DGO Full con Amazon Prime.”</p></div>
        <div><p className="font-black">¿Qué canales nuevos voy a tener?</p><p className="script-box mt-2">“Tendrás acceso a la parrilla de DGO Full, [Nombre].”</p><p className="mt-2 text-[14px] text-[#6b5f61]">No enumerar de memoria. Usa solo la lista oficial.</p></div>
      </div>
    </div>
  );
  if (id === 5) return (
    <div className="space-y-5">
      <div className="flex gap-3 bg-[#FFF0E7] rounded-xl p-4"><AlertTriangle className="shrink-0 text-[#FF5A0A]" /><p className="text-[15px] leading-relaxed font-bold">Una palabra incorrecta puede generar una expectativa que el protocolo no promete. Usa “Mejor di”.</p></div>
      <div className="overflow-x-auto"><table className="avoid-table"><thead><tr><th>Evita</th><th>Mejor di</th></tr></thead><tbody>
        <tr><td>“Es gratis.”</td><td>“La ampliación no tiene costo adicional y seguirás pagando lo mismo.”</td></tr>
        <tr><td>“Ahora tienes todo, incluido Prime Video.”</td><td>“Tu plan tendrá la parrilla de DGO Full. Prime Video no está incluido.”</td></tr>
        <tr><td>“Con la migración te damos Amazon Prime.”</td><td>“Puedes migrar al plan DGO Full con Amazon Prime, con S/69 adicionales a tu plan (Incl. IGV), por 12 meses.”</td></tr>
      </tbody></table></div>
    </div>
  );
  return (
    <div className="space-y-5">
      <div className="bg-[#0F0008] text-white rounded-2xl p-5"><p className="font-black text-[18px]">Migración con costo, nunca regalo.</p><p className="mt-2 text-[15px] leading-relaxed">S/69 incl. IGV adicionales a tu plan, por 12 meses.</p></div>
      <ul className="space-y-3 text-[15px] leading-relaxed list-disc pl-5">
        <li>Informa el monto y el periodo <strong>antes</strong> de que el cliente decida.</li>
        <li>Si acepta, repite el plan, el monto y el periodo y pide su conformidad expresa antes de registrar.</li>
        <li>Si no acepta, respeta su decisión. El plan sigue igual, con la parrilla ampliada.</li>
      </ul>
      <p className="script-box">No ofrezcas Prime como parte de la ampliación sin costo. La ampliación sin costo no incluye Prime Video.</p>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState<SectionId | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const activeSection = sections.find((s) => s.id === active);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "#F8F8F8" }}>
      <div className="top-rule" />
      <header className="bg-white">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <img src={logoUrl} alt="WIN" className="brand-logo" />
          <div className="min-w-0">
            <p className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-[#FF5A0A]">Infografía interactiva · WIN</p>
            <h1 className="text-[clamp(28px,4.5vw,48px)] leading-[1.02] font-black tracking-tight mt-1 [overflow-wrap:anywhere]">Protocolo Migración<br className="hidden sm:block" /> DGO Básico a DGO Full</h1>
          </div>
        </div>
      </header>

      <main className="max-w-[1060px] mx-auto px-4 sm:px-6 pb-16">
        <section className="pt-6 sm:pt-8">
          <div className="flex justify-center">
            <img src={infographicUrl} alt="Infografía completa del Protocolo Migración DGO Básico a DGO Full" className="infographic-img" />
          </div>
          <p className="text-center text-[14px] text-[#6b5f61] mt-4">Toca un subtítulo para abrir su guion completo.</p>
        </section>

        <section className="mt-8 sm:mt-10" aria-labelledby="sections-title">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div><p className="text-[12px] font-extrabold tracking-[0.15em] uppercase text-[#FF5A0A]">Guiones del protocolo</p><h2 id="sections-title" className="text-[26px] sm:text-[34px] font-black tracking-tight mt-1">Explora cada sección</h2></div>
            <MessageCircle className="hidden sm:block text-[#FF5A0A]" size={30} />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {sections.map((s) => (
              <button key={s.id} onClick={() => setActive(s.id)} aria-expanded={active === s.id} className={`section-button ${active === s.id ? "active" : ""}`}>
                <span className="flex items-start gap-3 min-w-0"><span className="section-num">{s.id}</span><span className="min-w-0"><span className="block text-[12px] font-bold uppercase tracking-wide opacity-70">{s.kicker}</span><strong className="block text-[17px] leading-snug mt-1 [overflow-wrap:anywhere]">{s.title}</strong></span></span>
                <ArrowRight className="shrink-0" size={19} />
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10 bg-[#FFF8E1] rounded-[22px] p-5 sm:p-7 grid md:grid-cols-[1.25fr_.75fr] gap-6 items-center">
          <div>
            <p className="flex items-center gap-2 font-black text-[19px]"><CheckCircle2 className="text-[#FF5A0A]" /> El mensaje en una sola respuesta</p>
            <p className="mt-3 text-[16px] leading-relaxed">“Tu plan pasa a tener la parrilla de DGO Full: de más de 80 a más de 110 canales. Sigues pagando lo mismo, sin costo adicional.”</p>
          </div>
          <div className="bg-white rounded-2xl p-5"><p className="font-black flex items-center gap-2"><PhoneCall size={18} className="text-[#FF5A0A]" /> Antes de cerrar</p><p className="mt-2 text-[15px] leading-relaxed">Pregunta: “¿Todo claro con la información, [Nombre]?” y espera la confirmación.</p></div>
        </section>

        <section className="mt-10 bg-white rounded-[22px] overflow-hidden" aria-labelledby="faq-title">
          <div className="p-5 sm:p-7 pb-2"><p className="text-[12px] font-extrabold tracking-[0.15em] uppercase text-[#FF5A0A]">Dudas frecuentes</p><h2 id="faq-title" className="text-[26px] sm:text-[34px] font-black tracking-tight mt-1">Preguntas Frecuentes</h2></div>
          <div className="px-3 sm:px-5 pb-5">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button className={`faq-button ${openFaq === i ? "open" : ""}`} onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                  <span className="font-bold text-[16px] [overflow-wrap:anywhere]">{f.q}</span><ChevronDown size={20} className={`shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <div className="px-2 py-4 text-[15px] leading-relaxed bg-[#F8F8F8] rounded-xl mb-2">{f.a}</div>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-[#eee]">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <img src={logoUrl} alt="WIN" className="footer-logo" />
          <p className="text-[14px] leading-relaxed text-[#4f4648]">Material de uso interno y exclusivo para fines formativos.</p>
        </div>
      </footer>

      {activeSection && <Modal title={activeSection.title} kicker={activeSection.kicker} onClose={() => setActive(null)}><SectionContent id={activeSection.id} /></Modal>}
    </div>
  );
}
