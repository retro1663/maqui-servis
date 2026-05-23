import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-[center_top]"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/70" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold uppercase text-primary-foreground leading-tight animate-fade-in-up">
          Maqui <span className="text-white">Servis</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto font-body animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Mantenimiento y reparación de maquinaria pesada y liviana. Venta de aceites, filtros y repuestos.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="#servicios"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-md font-heading uppercase tracking-wider text-lg hover:bg-accent transition-colors"
          >
            Nuestros Servicios
          </a>
          <a
            href="#catalogo"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-md font-heading uppercase tracking-wider text-lg hover:bg-primary-foreground/10 transition-colors"
          >
            Ver Catálogo
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
