// ============================================================
// ORGANISMO: SERVICIOS
// Lista editorial con los cuatro servicios de la corredora.
// Para cambiar textos o agregar servicios, edita "servicios".
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { ServicioFila } from "../moleculas/ServicioFila.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const servicios = [
  {
    numero: "01",
    icono: "casa",
    titulo: "Venta",
    descripcion:
      "Análisis de mercado, evaluación comercial, estrategias de difusión y posicionamiento, coordinación de visitas, negociación y acompañamiento durante el proceso de compraventa.",
  },
  {
    numero: "02",
    icono: "llave",
    titulo: "Arriendo",
    descripcion:
      "Difusión de propiedades, búsqueda y evaluación de potenciales arrendatarios, revisión de antecedentes, coordinación de visitas, gestión contractual y entrega de la propiedad.",
  },
  {
    numero: "03",
    icono: "manos",
    titulo: "Asesoría",
    descripcion:
      "Evaluación comercial, análisis de mercado, orientación documental y apoyo en la toma de decisiones, considerando las necesidades particulares de cada cliente.",
  },
  {
    numero: "04",
    icono: "pin",
    titulo: "Acompañamiento",
    descripcion:
      "Atención cercana, comunicación permanente, seguimiento de cada gestión y orientación durante las distintas etapas del proceso inmobiliario.",
  },
];

export function Servicios() {
  return (
    <section
      className="seccion seccion--crema servicios"
      id="servicios"
      aria-labelledby="titulo-servicios"
    >
      <div className="contenedor">
        <div className="seccion__cabecera">
          <div>
            <EtiquetaSeccion>Servicios</EtiquetaSeccion>
            <h2 className="titulo-seccion" id="titulo-servicios">
              Todo el proceso, acompañado.
            </h2>
          </div>
          <p className="texto-intro">
            Trato directo, comunicación transparente y 
            acompañamiento personalizado durante cada etapa del proceso inmobiliario.
          </p>
        </div>

        <ul className="lista-servicios">
          {servicios.map((servicio) => (
            <ServicioFila
              key={servicio.numero}
              numero={servicio.numero}
              icono={servicio.icono}
              titulo={servicio.titulo}
              descripcion={servicio.descripcion}
              href={enlaceWhatsApp(
                sitio.whatsapp,
                `Hola ${sitio.nombre}, me interesa el servicio de ${servicio.titulo.toLowerCase()}.`,
              )}
            />
          ))}
        </ul>
        <p className="texto-intro">
            Más que publicar propiedades, trabajo para generar oportunidades, buscar soluciones y 
            cuidar los intereses de quienes confían en mi gestión.
        </p>
      </div>
    </section>
  );
}
