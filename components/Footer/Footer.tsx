export default function Footer() {
  return (
    <footer className="relative bg-void border-t border-chrome/10 py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-display text-xl text-chrome">LUMEN</span>
        <nav className="flex flex-wrap gap-6 hud-label text-chrome/50">
          <a href="#exterior" className="hover:text-led">Design</a>
          <a href="#interior" className="hover:text-led">Interior</a>
          <a href="#specifications" className="hover:text-led">Specs</a>
          <a href="#configurator" className="hover:text-led">Configure</a>
          <a href="#booking" className="hover:text-led">Test Drive</a>
        </nav>
        <span className="text-chrome/30 text-xs">© {new Date().getFullYear()} LUMEN Motors</span>
      </div>
    </footer>
  );
}
