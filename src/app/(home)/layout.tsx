import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import HomeTopChrome from "@/components/home/HomeTopChrome";
// The homepage and the inner pages are two separate designs in the handover,
// with two stylesheets that give the same class names different rules: .btn1 is
// glass here and solid pine there, .knav has a different background, and the
// :root tokens differ. Loading both on one page would break it, so each design
// has its own route group and imports only its own stylesheet.
import "./home.css";
// Everything this rebuild changes about the handover's styling, in one file.
import "./home-overrides.css";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* The construction bar, compliance notice and background layer come
          before the header in the handover, and the header offsets itself
          against the bar, so the order matters. */}
      <HomeTopChrome />
      <Nav variant="home" />
      {children}
      <Footer variant="home" />
    </>
  );
}
