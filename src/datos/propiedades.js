// ============================================================
// PROPIEDADES
// Cada objeto de esta lista es una tarjeta de la sección
// "Propiedades". Para agregar una propiedad, copia un objeto
// completo y cámbiale los datos.
//
// DATOS: los del departamento de Independencia están
// confirmados. Los de la casa en San Joaquín siguen siendo
// referenciales: revísalos antes de publicar.
//
// PRECIOS: cada propiedad usa la lista "precios". Puede tener
// una sola entrada (ej. solo venta) o varias (ej. arriendo y venta).
// "notaPrecio" es el texto pequeño bajo los precios (opcional).
//
// CARACTERÍSTICAS: "caracteristicas" son las etiquetas que
// aparecen bajo los datos (cocina integrada, estacionamiento, etc.).
// Si no quieres mostrarlas, deja la lista vacía: [].
//
// SUPERFICIE: usa "superficie: 52" para un solo dato (se muestra
// como "52 m²"). Si necesitas varios (casa y terreno), usa
// "superficies: ["Casa 52 m²", "Terreno 97 m²"]".
//
// FOTOS: los archivos van en public/fotos/<carpeta>/ y aquí se
// referencian como "fotos/<carpeta>/01.jpg" (sin barra inicial).
// La tarjeta usa "portada" y el carrusel muestra todas las "fotos".
// ============================================================

export const propiedades = [
  {
    id: "departamento-independencia",
    operacion: "Arriendo y venta", // "Arriendo", "Venta" o "Arriendo y venta"
    tipo: "Departamento",
    comuna: "Independencia",
    titulo: "Departamento en Independencia",
    descripcion:
      "Departamento con excelente conectividad, cercano a Metro Plaza Chacabuco y Estadio Santa Laura. Cuenta con vista despejada hacia el poniente y estacionamiento incluido, atributos que lo convierten en una interesante alternativa habitacional o de inversión.",
    precios: [
      { etiqueta: "Arriendo", valor: "$280.000", detalle: "/ mes" },
      { etiqueta: "Venta", valor: "UF 1.500", detalle: "" },
    ],
    notaPrecio: "Gastos comunes $45.000 · 1 mes de garantía",
    dormitorios: 1,
    banos: 1,
    superficie: "32",
    caracteristicas: [
      "Cocina integrada",
      "Living comedor",
      "Estacionamiento incluido",
      "Sin bodega",
    ],
    portada: "fotos/departamento-independencia/02.jpg",
    fotoAlt:
      "Departamento en arriendo y venta en Independencia, Santiago de Chile",
    fotos: [
      "fotos/departamento-independencia/01.jpg",
      "fotos/departamento-independencia/02.jpg",
      "fotos/departamento-independencia/03.jpg",
      "fotos/departamento-independencia/04.jpg",
      "fotos/departamento-independencia/05.jpg",
      "fotos/departamento-independencia/06.jpg",
      "fotos/departamento-independencia/07.jpg",
      "fotos/departamento-independencia/08.jpg",
      "fotos/departamento-independencia/09.jpg",
      "fotos/departamento-independencia/10.jpg",
    ],
  },
  {
    id: "casa-san-joaquin",
    operacion: "Venta",
    tipo: "Casa",
    comuna: "San Joaquín",
    titulo: "Casa en San Joaquín",
    descripcion:
      "Casa ubicada en población El Pinar, en un sector residencial y pasaje cerrado. Cuenta con 97 m² de terreno, patio y espacios que ofrecen posibilidades de renovación y personalización. Una alternativa para quienes buscan establecerse en un barrio consolidado de Santiago.",
    precios: [
      { etiqueta: "Venta", valor: "$95.000.000", detalle: "" },
    ],
    dormitorios: 2,
    banos: 1,
    superficies: ["Casa 52 m²", "Terreno 97 m²"],
    caracteristicas: [
      "Cocina",
      "Living comedor",
      "Patio",
    ],
    portada: "fotos/casa-san-joaquin/01.jpg",
    fotoAlt: "Fachada de la casa en venta en San Joaquín, Santiago de Chile",
    fotos: [
      "fotos/casa-san-joaquin/01.jpg",
      "fotos/casa-san-joaquin/02.jpg",
      "fotos/casa-san-joaquin/03.jpg",
      "fotos/casa-san-joaquin/04.jpg",
      "fotos/casa-san-joaquin/05.jpg",
      "fotos/casa-san-joaquin/06.jpg",
      "fotos/casa-san-joaquin/07.jpg",
      "fotos/casa-san-joaquin/08.jpg",
      "fotos/casa-san-joaquin/09.jpg",
      "fotos/casa-san-joaquin/10.jpg",
    ],
  },
];
