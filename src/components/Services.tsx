import { Wrench, Settings, ShieldCheck } from "lucide-react";
import serviceMantenimiento from "@/assets/mantenimiento.jpeg";
import serviceReparacion from "@/assets/reparacion.png";
import serviceInsumos from "@/assets/insumos.png";

const services = [
  {
    icon: Settings,
    title: "Mantenimiento Preventivo",
    description: "Programas de mantenimiento periódico para maquinaria pesada y liviana, asegurando su funcionamiento óptimo y prolongando su vida útil.",
    image: serviceMantenimiento,
  },
  {
    icon: Wrench,
    title: "Reparación Especializada",
    description: "Diagnóstico y reparación de sistemas hidráulicos, motores, transmisiones y componentes de maquinaria pesada con técnicos certificados.",
    image: serviceReparacion,
  },
  {
    icon: ShieldCheck,
    title: "Venta de Insumos",
    description: "Aceites, filtros, lubricantes y repuestos de las mejores marcas para maquinaria pesada y liviana. Calidad garantizada.",
    image: serviceInsumos,
  },
];

const Services = () => {
  return (
    <section id="servicios" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center uppercase text-foreground">
          Nuestros <span className="text-primary">Servicios</span>
        </h2>
        <p className="mt-4 text-center text-muted-foreground max-w-xl mx-auto">
          Soluciones integrales para tu maquinaria pesada y liviana
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              {s.image && (
               <div className="h-52 overflow-hidden">
                 <img
                   src={s.image}
                   alt={s.title}
                   className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                   style={{ objectPosition: "center 100%" }}
                 />
               </div>
               )}
              <div className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-semibold uppercase text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
