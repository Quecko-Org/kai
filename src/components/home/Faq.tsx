import { FAQ } from "@/content/faq";

// Frequently asked questions.
// Markup converted from the client handover; do not reword or restyle it.
// The questions and answers are in content/faq.ts, which also feeds the
// FAQPage structured data. Each question stays an <h3>; the first is open.
export default function Faq() {
  return (
    <>
<section className="sec faq" id="faq" data-name="/ 11 · faq">
 <div className="faq__head"><h2 className="h2">Questions about Kai platform<span className="dot">.</span></h2></div>
 <ul className="faq__list" data-faq="">
  {FAQ.map((item, i) => (
  <li key={item.question} className={i === 0 ? "faq__item is-open" : "faq__item"}><h3 className="faq__h"><button className="faq__q" type="button" aria-expanded={i === 0 ? "true" : "false"}>{item.question}<span className="faq__icon" aria-hidden="true"></span></button></h3><div className="faq__a"><div className="faq__a-inner"><p>{item.answer}</p></div></div></li>
  ))}
 </ul>
</section>
    </>
  );
}
