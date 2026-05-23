import { MapPin, Phone, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contacto" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center uppercase text-foreground">
          <span className="text-primary">Contáctanos</span>
        </h2>
        <p className="mt-4 text-center text-muted-foreground max-w-xl mx-auto">
          Estamos listos para atenderte. ¡Comunícate con nosotros!
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold uppercase text-foreground">Ubicación</h3>
                <p className="text-muted-foreground mt-1">
                  Ctra. Panamericana Sur 446.5, Vista Alegre, Nazca, Perú
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold uppercase text-foreground">Teléfonos</h3>
                <p className="text-muted-foreground mt-1">
                  <a href="tel:+51980583293" className="hover:text-primary transition-colors">980 583 293</a>
                </p>
                <p className="text-muted-foreground">
                  <a href="tel:+51965278777" className="hover:text-primary transition-colors">965 278 777</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold uppercase text-foreground">Horario</h3>
                <p className="text-muted-foreground mt-1">Lunes a Sábado: 8:00 AM - 7:00 PM</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/51980583293"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-3 rounded-md font-heading uppercase tracking-wider text-lg hover:bg-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-lg h-80 lg:h-auto">
            <iframe
              title="Ubicación MaquiServis"
              src="https://www.google.com/maps?q=MAQUI+SERVIS+E.I.R.L+Nazca+Peru&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
