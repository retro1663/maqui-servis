import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Logo & desc */}
          <div>
            <img src={logo} alt="MaquiServis" className="h-12 w-auto brightness-0 invert" />
            <p className="mt-4 text-primary-foreground/80 text-sm leading-relaxed">
              Mantenimiento y reparación de maquinaria pesada y liviana. Venta de aceites, filtros y repuestos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider text-primary-foreground font-semibold">
              Enlaces
            </h3>
            <ul className="mt-4 space-y-2">
              {["Inicio", "Servicios", "Catálogo", "Nosotros", "Contacto"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace("á", "a")}`}
                    className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-wider text-primary-foreground font-semibold">
              Redes Sociales
            </h3>
            <div className="mt-4 flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100063982876887&mibextid=wwXIfr&rdid=Te6qHYeZlimdwpOC&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1GHBZmyNRN%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-md bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href="https://www.tiktok.com/@maqui_servis22?_r=1&_t=ZS-96OZDiB02s9"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-md bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center">
          <p className="text-primary-foreground/60 text-xs">
            © {new Date().getFullYear()} MaquiServis. Todos los derechos reservados. Nazca, Perú.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
