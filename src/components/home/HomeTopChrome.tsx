// Rendered before the header, exactly as in the client handover:
//  - #gridov / #gridbtn: the design-grid overlay. 06-main.js looks both up
//    without a null check, so they must exist. The button is hidden by the
//    stylesheet and its keyboard shortcut was removed, so it never shows.
//  - #bgfx: the background layer the scroll loop in 06-main.js moves.
//  - #ktop: the construction bar; 26-header-offset.js pushes the header
//    down under it.
//  - #kcomp: the compliance notice shown over the opening section. Its
//    wording is the client's and must not be edited.
export default function HomeTopChrome() {
  return (
    <>
<div id="gridov" aria-hidden="true"><div className="gcols"></div></div>
<button id="gridbtn" type="button" aria-pressed="false">Show grid</button>


















<div id="bgfx" aria-hidden="true"><i className="bgl"></i></div>
<div className="ktop" id="ktop"><span>Kai platform is in build. Everything you see here is what we're building. <a href="/waitlist">Become the First</a></span></div>
<div className="kcomp" id="kcomp" role="note">Kai is a fintech platform powered by AI agents, not a bank. Fiat account services, where available, are provided by third-party financial partners under their applicable terms. Cryptocurrency services provided by regulated partners.</div>
    </>
  );
}
