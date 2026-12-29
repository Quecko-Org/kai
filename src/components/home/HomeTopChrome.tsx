// Rendered before the header, as in the client handover. The handover's
// design-grid overlay and its "Show grid" button (a design-review tool) are
// not part of the page any more (SEO & GEO doc, task 9); 06-main.js no longer
// looks for them.
//  - #bgfx: the background layer the scroll loop in 06-main.js moves.
//  - #ktop: the construction bar; 26-header-offset.js pushes the header
//    down under it.
//  - #kcomp: the compliance notice shown over the opening section. Its
//    wording is the client's and must not be edited.
export default function HomeTopChrome() {
  return (
    <>
<div id="bgfx" aria-hidden="true"><i className="bgl"></i></div>
<div className="ktop" id="ktop"><span>Kai is being built. Everything you see here is what we're building. <a href="/waitlist">Become the First</a></span></div>
<div className="kcomp" id="kcomp" role="note">Kai is a fintech platform powered by AI agents, not a bank. Fiat account services, where available, are provided by third-party financial partners under their applicable terms. Cryptocurrency services provided by regulated partners.</div>
    </>
  );
}
