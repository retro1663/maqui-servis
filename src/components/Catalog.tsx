import { useState } from "react";
import img1 from "@/assets/1.png";
import img2 from "@/assets/2.png";
import img3 from "@/assets/3.png";
import img4 from "@/assets/4.png";
import img5 from "@/assets/5.png";
import img6 from "@/assets/6.png";
import img7 from "@/assets/7.png";
import img8 from "@/assets/8.png";
import img9 from "@/assets/9.png";
import img10 from "@/assets/10.png";
import img11 from "@/assets/11.png";
import img12 from "@/assets/12.png";
import img13 from "@/assets/13.png";
import img14 from "@/assets/14.png";
import img15 from "@/assets/15.png";
import img16 from "@/assets/16.png";
import img17 from "@/assets/17.png";
import img18 from "@/assets/18.png";
import img19 from "@/assets/19.png";
import img20 from "@/assets/20.png";
import img21 from "@/assets/21.png";
import img22 from "@/assets/22.png";
import img23 from "@/assets/23.png";
import img24 from "@/assets/24.png";
import img25 from "@/assets/25.png";
import img26 from "@/assets/26.png";
import img27 from "@/assets/27.png";
import img28 from "@/assets/28.png";
import img29 from "@/assets/29.png";
import img30 from "@/assets/30.png";
import img31 from "@/assets/31.png";
import img32 from "@/assets/32.png";
import { Phone } from "lucide-react";

const products = [
  { id: 1, image: img1, category: "aceites" },
  { id: 2, image: img2, category: "aceites" },
  { id: 3, image: img3, category: "aceites" },
  { id: 4, image: img4, category: "aceites" },

  { id: 5, image: img5, category: "filtros" },
  { id: 6, image: img6, category: "filtros" },
  { id: 7, image: img7, category: "filtros" },
  { id: 8, image: img8, category: "filtros" },

  { id: 9, image: img9, category: "repuestos" },
  { id: 10, image: img10, category: "repuestos" },
  { id: 11, image: img11, category: "repuestos" },
  { id: 12, image: img12, category: "repuestos" },

  { id: 13, image: img13, category: "lubricantes" },
  { id: 14, image: img14, category: "lubricantes" },
  { id: 15, image: img15, category: "lubricantes" },
  { id: 16, image: img16, category: "lubricantes" },

  { id: 17, image: img17, category: "aceites" },
  { id: 18, image: img18, category: "aceites" },
  { id: 19, image: img19, category: "aceites" },
  { id: 20, image: img20, category: "filtros" },

  { id: 21, image: img21, category: "filtros" },
  { id: 22, image: img22, category: "repuestos" },
  { id: 23, image: img23, category: "repuestos" },
  { id: 24, image: img24, category: "lubricantes" },

  { id: 25, image: img25, category: "lubricantes" },
  { id: 26, image: img26, category: "aceites" },
  { id: 27, image: img27, category: "filtros" },
  { id: 28, image: img28, category: "repuestos" },

  { id: 29, image: img29, category: "lubricantes" },
  { id: 30, image: img30, category: "aceites" },
  { id: 31, image: img31, category: "filtros" },
  { id: 32, image: img32, category: "repuestos" },
];

const Catalog = () => {
  const filtered = products;

  return (
    <section id="catalogo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center uppercase text-foreground">
          Algunos de <span className="text-primary">Nuestros productos</span>
        </h2>

        <p className="mt-4 text-center text-muted-foreground max-w-xl mx-auto">
          Consulta por precios y disponibilidad. ¡Te asesoramos!
        </p>

        {/* Products grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-border"
            >
              <div className="h-48 overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <a
                  href="https://wa.me/51980583923"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-heading text-xs uppercase tracking-wider hover:bg-accent transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Consultar Precio
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
