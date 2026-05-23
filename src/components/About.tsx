const About = () => {
  return (
    <section id="nosotros" className="py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase text-primary-foreground">
          Sobre Nosotros
        </h2>
        <p className="mt-6 text-primary-foreground/90 text-lg max-w-3xl mx-auto leading-relaxed">
          Somos una empresa dedicada al mantenimiento y reparación de maquinaria pesada y liviana. 
          También te ofrecemos venta de aceites, filtros y repuestos de las mejores marcas del mercado.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { number: "10+", label: "Años de Experiencia" },
            { number: "500+", label: "Clientes Satisfechos" },
            { number: "24/7", label: "Soporte Técnico" },
          ].map((s) => (
            <div key={s.label} className="bg-primary-foreground/10 rounded-lg p-8">
              <span className="font-heading text-5xl font-bold text-primary-foreground">
                {s.number}
              </span>
              <p className="mt-2 font-heading text-sm uppercase tracking-wider text-primary-foreground/80">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
