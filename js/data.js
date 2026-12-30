// Versión del contenido: súbela (ej. "2") cada vez que reemplaces imágenes con el mismo nombre, para que los navegadores no muestren copias antiguas.
window.SITE_VERSION = "34";
// Contenido del portafolio. Para agregar un proyecto, copia un bloque y sube sus imágenes a /img/<slug>/.
// "wide": imágenes (1, 2, ...) que ocupan todo el ancho en la galería. "n" es la cantidad de imágenes (01.jpg, 02.jpg, ...). Las descripciones son opcionales.
window.PROJECTS = [
  {
    slug: "haras-huilquilemu", title: "Vivienda Haras de Huilquilemu", type: "Habitacional · Vivienda", place: "Haras de Huilquilemu, Talca", year: "2026", n: 13,
    // rows: filas de la galería (números de imagen). ar: proporción ancho/alto de cada imagen, para alinear las alturas de cada fila.
    rows: [[1], [2, 3], [4, 5], [6, 7], [8, 9], [10], [11], [12], [13]],
    ar: {1: 1.339, 2: 1.339, 3: 1.25, 4: 1.25, 5: 1.25, 6: 1.339, 7: 1.25, 8: 1.339, 9: 0.8, 10: 1.412, 11: 1.412, 12: 1.412, 13: 1.412},
    ficha: {"struct": "Acero y panel SIP", "sup": "173 m² útiles", "arq": "Matías Álvarez Cifuentes y Natalia Herrera"},
    // bloques: formato editorial (título del bloque, imágenes y párrafo). Si existe, reemplaza a "rows" y "text".
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "La casa se organiza en tres cuerpos de cubierta inclinada que se articulan en ángulo. Los paños vidriados abren los recintos hacia el jardín, y el piso elevado sobre el terreno natural deja la vivienda apoyada con suavidad en el paisaje."
      },
      {
        "t": "Piscina y terrazas.",
        "imgs": [
          2,
          3
        ],
        "p": "Los cuerpos se articulan en torno a las terrazas y la piscina, que hacen de patio común de la vivienda. Un volumen reúne el estacionamiento cubierto y los recintos de servicio."
      },
      {
        "t": "Materialidad.",
        "imgs": [
          4,
          5
        ],
        "p": "Estructura de acero y panel SIP, con revestimiento vertical de WPC color negro. La cubierta y el revestimiento oscuros contrastan con las superficies vidriadas y con la madera de terrazas y aleros."
      },
      {
        "t": "Interiores.",
        "imgs": [
          6,
          7
        ],
        "p": "Cocina, comedor y living comparten un mismo espacio, abierto hacia la terraza y la piscina. La luz natural entra por los grandes ventanales y llega hasta el fondo de los recintos."
      },
      {
        "t": "Dormitorio y axonométrica.",
        "imgs": [
          8,
          9
        ],
        "p": "El dormitorio principal se ubica junto a las áreas públicas. La axonométrica muestra los tres cuerpos, su orientación en el terreno y las curvas de nivel del sitio."
      },
      {
        "t": "Planta de arquitectura y emplazamiento.",
        "imgs": [
          10
        ],
        "p": "La planta distribuye los recintos en los tres cuerpos: el estacionamiento y los servicios, las áreas sociales con el dormitorio principal, y los dormitorios con un estar girado en diagonal hacia el terreno."
      },
      {
        "t": "Elevaciones y cuadro de superficies.",
        "imgs": [
          11
        ],
        "p": "Las elevaciones muestran cómo se leen los tres cuerpos desde cada lado y cómo se adaptan al terreno. El cuadro de superficies entrega el detalle de cada recinto."
      },
      {
        "t": "Cortes y escantillón.",
        "imgs": [
          12
        ],
        "p": "Los cortes muestran la estructura elevada sobre el terreno, las alturas interiores y la inclinación de las cubiertas. El escantillón detalla el encuentro de muro, piso y cubierta."
      },
      {
        "t": "Planta de cubierta y cortes.",
        "imgs": [
          13
        ],
        "p": "La planta de cubierta resume las pendientes y los encuentros entre los tres cuerpos, acompañada de más cortes y elevaciones."
      }
    ],
    text: ["Vivienda de un nivel en el Haras de Huilquilemu, organizada en tres cuerpos de cubierta inclinada que se articulan en torno a terrazas y una piscina. Un volumen reúne el estacionamiento cubierto y los recintos de servicio; otro, la cocina, el comedor, el living y el dormitorio principal; y un tercero, girado en diagonal hacia el terreno, los dormitorios y un estar.", "Estructura de acero y panel SIP, con revestimiento vertical de WPC color negro, amplios paños vidriados hacia el jardín y la terraza, y el piso elevado sobre el terreno natural. Suma 173 m² útiles. Se presentan renders exteriores e interiores, axonométrica, planta, elevaciones, cortes, escantillón y cuadros de superficies."]
  },
  { slug: "vivienda-ac", title: "Vivienda AC", type: "Habitacional · Vivienda", place: "Mariposas, San Clemente", year: "2026", n: 21,
    rows: [[1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18], [19], [20], [21]],
    ar: {1: 1.778, 2: 1.778, 3: 1.778, 4: 1.778, 5: 1.778, 6: 1.778, 7: 1.778, 8: 1.778, 9: 1.778, 10: 1.778, 11: 1.778, 12: 1.778, 13: 1.778, 14: 1.778, 15: 1.778, 16: 1.778, 17: 1.778, 18: 1.679, 19: 1.679, 20: 1.679, 21: 1.679},
    ficha: {"struct": "Acero y panel SIP", "estado": "Obra construida", "arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "Vivienda de un nivel revestida en tablas verticales oscuras, con un acceso central que se abre entre dos volúmenes. Sobre la cubierta, un volumen de iluminación cenital."
      },
      {
        "t": "Fachadas.",
        "imgs": [
          2,
          3
        ],
        "p": "Los volúmenes oscuros se destacan sobre el prado. Cada fachada se abre con ventanas puntuales y paños vidriados hacia el jardín."
      },
      {
        "t": "Pérgola y terraza.",
        "imgs": [
          4,
          5
        ],
        "p": "Una pérgola de madera y una terraza de hormigón extienden la casa hacia el jardín y sirven de estar exterior."
      },
      {
        "t": "Terraza y patio.",
        "imgs": [
          6,
          7
        ],
        "p": "La terraza conecta con un patio central cubierto por una lucarna de vidrio."
      },
      {
        "t": "Patio interior.",
        "imgs": [
          8,
          9
        ],
        "p": "El patio central lleva luz natural y vegetación al corazón de la casa, y organiza los recintos a su alrededor."
      },
      {
        "t": "Isométrica.",
        "imgs": [
          10
        ],
        "p": "Vista isométrica en blanco y negro del conjunto, organizado en torno al patio central."
      },
      {
        "t": "Cocina y comedor.",
        "imgs": [
          11,
          12
        ],
        "p": "Cocina y comedor comparten un espacio alargado, con ventanas que enmarcan el jardín y luz natural cenital."
      },
      {
        "t": "Estar.",
        "imgs": [
          13,
          14
        ],
        "p": "El estar se abre al exterior con ventanales corridos, bajo una cubierta inclinada con tragaluces."
      },
      {
        "t": "Dormitorios.",
        "imgs": [
          15,
          16,
          17
        ],
        "p": "Los dormitorios dan al jardín mediante ventanales y puertas corredizas, con terminaciones cálidas."
      },
      {
        "t": "Planta y emplazamiento.",
        "imgs": [
          18
        ],
        "p": "Planta de arquitectura y emplazamiento, junto a la axonométrica de la vivienda."
      },
      {
        "t": "Elevaciones y cortes.",
        "imgs": [
          19
        ],
        "p": "Elevaciones y cortes del conjunto: la altura de cada volumen y la inclinación de las cubiertas."
      },
      {
        "t": "Planta de cubierta.",
        "imgs": [
          20
        ],
        "p": "Planta de cubierta con sus cortes y la axonométrica de la vivienda."
      },
      {
        "t": "Ventanas y puertas.",
        "imgs": [
          21
        ],
        "p": "Detalle de ventanas y puertas, con sus cuadros de dimensiones."
      }
    ],
    text: ["Vivienda de un nivel revestida en tablas verticales oscuras y organizada en torno a un patio central con lucarna, que lleva luz natural y vegetación al interior. Un volumen superior de iluminación cenital corona la cubierta.", "Incluye planta, elevaciones, cortes, axonométrica y renders exteriores e interiores."]
  },
  { slug: "vivienda-nw", title: "Vivienda NW", type: "Habitacional · Vivienda", place: "Aurora, San Clemente", year: "2022", n: 11,
    rows: [[1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11]],
    ar: {1: 1.778, 2: 1.778, 3: 1.778, 4: 1.778, 5: 1.415, 6: 1.388, 7: 1.569, 8: 1.038, 9: 1.358, 10: 1.282, 11: 1.291},
    ficha: {"struct": "Albañilería", "estado": "Obra construida", "arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "Vivienda de dos niveles de volúmenes blancos y líneas puras: un cuerpo alto y otro bajo, con una pérgola de madera."
      },
      {
        "t": "Fachadas.",
        "imgs": [
          2,
          3
        ],
        "p": "Ventanas de distinto tamaño y una celosía vertical marcan el acceso y ordenan las fachadas hacia el jardín."
      },
      {
        "t": "Fachada posterior y axonométrica.",
        "imgs": [
          4,
          5
        ],
        "p": "La fachada posterior y la axonométrica muestran cómo se encajan el cuerpo alto y el bajo."
      },
      {
        "t": "Emplazamiento y plantas.",
        "imgs": [
          6,
          7
        ],
        "p": "Emplazamiento en el terreno y planta del primer nivel."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          8,
          9
        ],
        "p": "Elevaciones de la vivienda por cada lado."
      },
      {
        "t": "Cortes.",
        "imgs": [
          10,
          11
        ],
        "p": "Cortes longitudinal y transversal, con las alturas de los dos niveles."
      }
    ],
    text: ["Vivienda de dos niveles de volúmenes blancos y líneas puras: un cuerpo alto y otro bajo con pérgola de madera, que se abren al jardín mediante ventanas y una celosía vertical que marca el acceso.", "Incluye plantas, elevaciones, cortes, axonométrica y renders exteriores e interiores."]
  },
  {
    slug: "tiny-house", title: "Tiny House", type: "Habitacional · Tiny house", place: "Vilches, San Clemente", year: "2025", n: 9,
    rows: [[1], [2, 3], [4], [5], [6], [7], [8], [9]],
    ar: {1: 1.5, 2: 1.5, 3: 0.667, 4: 1.674, 5: 1.677, 6: 1.677, 7: 1.677, 8: 1.677, 9: 1.677},
    ficha: {"struct": "Tabiquería de madera sobre pilares de madera", "estado": "Obra construida", "sup": "34 m²", "arq": "Matías Álvarez Cifuentes y Natalia Herrera"},
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "Tres volúmenes de cubierta de una sola agua se articulan en ángulo y se elevan sobre pilares circulares de madera, apoyados en la ladera."
      },
      {
        "t": "Interiores.",
        "imgs": [
          2,
          3
        ],
        "p": "Living, comedor y cocina se abren hacia un gran ventanal de marco de madera negra que enmarca el paisaje."
      },
      {
        "t": "Vistas y axonométricas.",
        "imgs": [
          4
        ],
        "p": "Vistas del volumen sobre la pendiente y axonométricas del interior y de la estructura."
      },
      {
        "t": "Planta de arquitectura.",
        "imgs": [
          5
        ],
        "p": "Un solo nivel: living, comedor y cocina (18 m²), dormitorio y baño, con una terraza de acceso."
      },
      {
        "t": "Cubierta y entramado de piso.",
        "imgs": [
          6
        ],
        "p": "Planta de cubierta y entramado de vigas del piso, apoyado sobre los pilares."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          7
        ],
        "p": "Elevaciones de la tiny house sobre los pilares de madera."
      },
      {
        "t": "Elevaciones y cortes.",
        "imgs": [
          8
        ],
        "p": "Elevaciones y cortes con la cubierta de plancha de zinc aluminio y el revestimiento vertical de madera."
      },
      {
        "t": "Ventanas y puertas.",
        "imgs": [
          9
        ],
        "p": "Detalle de ventanas y puertas con sus dimensiones."
      }
    ],
    text: ["Tiny house de 34 m² emplazada en una ladera en Vilches, San Clemente. Tres volúmenes de cubierta de una sola agua se articulan en ángulo y se elevan sobre pilares circulares de madera, apoyados en la pendiente, para abrir el living, el comedor y la cocina hacia un gran ventanal de marco de madera negra que enmarca el paisaje.", "El programa se resuelve en un solo nivel: living, comedor y cocina (18 m²), dormitorio y baño, con una terraza de acceso. Estructura de tabiquería de madera sobre pilares de madera, con entramado de vigas, cubierta de plancha de zinc aluminio y revestimiento vertical de madera. Se presentan imágenes del proyecto, vistas y axonométricas, planta, cubierta y entramado de piso, elevaciones, cortes y el detalle de ventanas y puertas."]
  },
  { slug: "pataguas", title: "Vivienda en Las Pataguas", type: "Habitacional · Vivienda", place: "Las Pataguas, Penco", year: "2021", n: 10,
    rows: [[1], [2, 3], [4], [5, 6], [7], [8, 9], [10]],
    ar: {1: 1.778, 2: 1.778, 3: 1.0, 4: 1.814, 5: 1.549, 6: 1.383, 7: 1.449, 8: 1.578, 9: 0.914, 10: 1.639},
    ficha: {"struct": "Acero y metalcón", "arq": "Matías Álvarez Cifuentes y Victor Luarte"},
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "Vivienda unifamiliar de un nivel, compuesta por volúmenes de techumbre a dos aguas que se enlazan en planta y se abren con grandes paños vidriados hacia el paisaje."
      },
      {
        "t": "Vista en ángulo e interior.",
        "imgs": [
          2,
          3
        ],
        "p": "Revestimientos de tonos cálidos bajo una cubierta oscura, y un cobertizo para vehículos integrado al conjunto. En el interior, el cielo de madera y el ventanal enmarcan el jardín."
      },
      {
        "t": "Atardecer.",
        "imgs": [
          4
        ],
        "p": "La luz cálida del atardecer sobre la madera, el garaje y los paños vidriados."
      },
      {
        "t": "Axonométrica y emplazamiento.",
        "imgs": [
          5,
          6
        ],
        "p": "La axonométrica muestra la composición de los volúmenes; el emplazamiento, su ubicación en el predio."
      },
      {
        "t": "Planta de arquitectura.",
        "imgs": [
          7
        ],
        "p": "Distribución de los recintos en los volúmenes que se enlazan."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          8
        ],
        "p": "Elevaciones de la vivienda."
      },
      {
        "t": "Elevaciones laterales.",
        "imgs": [
          9
        ],
        "p": "Elevaciones oriente y poniente."
      },
      {
        "t": "Cortes.",
        "imgs": [
          10
        ],
        "p": "Cortes de la vivienda, con la altura de los frontones y la cubierta."
      }
    ],
    text: ["Vivienda unifamiliar de un nivel en Las Pataguas, compuesta por volúmenes de techumbre a dos aguas que se enlazan en planta y se abren con grandes paños vidriados hacia el paisaje.", "Combina revestimientos de tonos cálidos con una cubierta oscura y un cobertizo para vehículos integrado al conjunto. Se documenta con emplazamiento, planta, elevaciones, cortes y axonométrica."]
  },
  { slug: "melipeuco", title: "Cabaña en Melipeuco", type: "Habitacional · Cabaña", place: "Melipeuco", year: "2020", n: 11,
    rows: [[1], [2, 3], [4, 5], [6, 7], [8], [9, 10], [11]],
    ar: {1: 1.78, 2: 1.809, 3: 1.781, 4: 1.804, 5: 1.338, 6: 0.65, 7: 2.197, 8: 1.519, 9: 1.085, 10: 1.009, 11: 2.066},
    ficha: {"struct": "Tabiquería de madera", "arq": "Matías Álvarez Cifuentes y Ma. de la Luz Figueroa"},
    bloques: [
      {
        "t": "Exteriores.",
        "imgs": [
          1,
          2
        ],
        "p": "Cabaña de planta alargada emplazada entre árboles, con cubierta de una sola agua, revestimiento de madera y ventanales corridos que la abren al bosque."
      },
      {
        "t": "Interiores.",
        "imgs": [
          3,
          4
        ],
        "p": "Un espacio continuo con cocina y comedor, donde la luz entra por los ventanales y la madera cubre muros y cielo."
      },
      {
        "t": "Axonométricas.",
        "imgs": [
          5,
          6
        ],
        "p": "Axonométrica general y axonométrica explotada, que separa estructura, tabiquería y cubierta."
      },
      {
        "t": "Emplazamiento.",
        "imgs": [
          7
        ],
        "p": "Ubicación de la cabaña entre la vegetación del predio."
      },
      {
        "t": "Planta de arquitectura.",
        "imgs": [
          8
        ],
        "p": "Planta de la cabaña, con una terraza cubierta a lo largo de la fachada."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          9,
          10
        ],
        "p": "Elevaciones de la cabaña por cada lado."
      },
      {
        "t": "Corte.",
        "imgs": [
          11
        ],
        "p": "Corte longitudinal de la cabaña."
      }
    ],
    text: ["Cabaña de planta alargada en Melipeuco, emplazada entre árboles. Su cubierta de una sola agua, el revestimiento de madera y los ventanales corridos la abren al bosque, con una terraza cubierta a lo largo de la fachada.", "El proyecto incluye emplazamiento, planta, elevaciones, cortes, axonométrica estructural y renders exteriores e interiores."]
  },
  { slug: "loanco", title: "Vivienda en Loanco", type: "Habitacional · Vivienda", place: "Loanco, Chanco", year: "2021", n: 8,
    rows: [[1], [2, 3], [4], [5, 6], [7, 8]],
    ar: {1: 1.558, 2: 1.762, 3: 1.791, 4: 1.549, 5: 0.939, 6: 0.946, 7: 1.46, 8: 0.743},
    ficha: {"struct": "Acero y metalcón", "estado": "Obra construida", "arq": "Matías Álvarez Cifuentes y Victor Luarte"},
    bloques: [
      {
        "t": "Exterior.",
        "imgs": [
          1
        ],
        "p": "Vivienda de dos niveles formada por volúmenes de madera y paños oscuros que se desplazan entre sí. Hacia el acceso, una galería con pérgola y vegetación suaviza el encuentro con el jardín."
      },
      {
        "t": "Interiores.",
        "imgs": [
          2,
          3
        ],
        "p": "Living, comedor y cocina se abren al paisaje, con la escalera como elemento central; en el nivel superior, el dormitorio mira al exterior."
      },
      {
        "t": "Axonométrica.",
        "imgs": [
          4
        ],
        "p": "Axonométrica de los volúmenes en su terreno."
      },
      {
        "t": "Plantas.",
        "imgs": [
          5,
          6
        ],
        "p": "Plantas del primer y segundo nivel."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          7
        ],
        "p": "Elevaciones de la vivienda."
      },
      {
        "t": "Cortes.",
        "imgs": [
          8
        ],
        "p": "Cortes que muestran los dos niveles y la escalera."
      }
    ],
    text: ["Vivienda de dos niveles en Loanco, formada por volúmenes de madera y paños oscuros que se desplazan entre sí. Hacia el acceso, una galería con pérgola y vegetación suaviza el encuentro con el jardín.", "Se presentan plantas de ambos niveles, elevaciones, cortes, axonométrica y renders exteriores e interiores."]
  },
  { slug: "quincho-ac", title: "Quincho AC", type: "Habitacional · Quincho", place: "Mariposas, San Clemente", year: "2022", n: 7,
    rows: [[1], [2], [3, 4], [5], [6, 7]],
    ar: {1: 3.025, 2: 4.494, 3: 1.182, 4: 0.932, 5: 1.576, 6: 1.168, 7: 1.083},
    ficha: {"arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Interior.",
        "imgs": [
          1
        ],
        "p": "Quincho bajo una cubierta liviana inclinada, con mesón de hormigón, parrilla y banco de madera, abierto hacia el exterior."
      },
      {
        "t": "Vista frontal.",
        "imgs": [
          2
        ],
        "p": "Una bodega de madera cierra el quincho por uno de sus lados."
      },
      {
        "t": "Croquis y axonométrica explotada.",
        "imgs": [
          3,
          4
        ],
        "p": "Croquis volumétricos y axonométrica explotada, que separa la cubierta, la estructura y el piso."
      },
      {
        "t": "Planta de arquitectura.",
        "imgs": [
          5
        ],
        "p": "Planta poligonal irregular, que se adapta al terreno en pendiente."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          6
        ],
        "p": "Elevaciones del quincho."
      },
      {
        "t": "Cortes.",
        "imgs": [
          7
        ],
        "p": "Cortes que muestran la cubierta inclinada y el desnivel del terreno."
      }
    ],
    text: ["Quincho de planta poligonal irregular que se adapta a un terreno en pendiente, bajo una cubierta liviana inclinada.", "Se documenta con planta, elevaciones, cortes, axonométrica explotada y croquis volumétricos."]
  },
  {
    slug: "oficina-408", group: "planimetria", title: "Oficina 408", type: "Regularización · Oficina", place: "Talca", year: "2026", n: 4,
    rows: [[1, 2], [3], [4]],
    ar: {1: 1.463, 2: 1.532, 3: 1.425, 4: 1.425},
    ficha: {"sup": "91 m² edificados", "rol": "Regularización de planimetría", "arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Isométricas.",
        "imgs": [
          1,
          2
        ],
        "p": "Isométrica seccionada de la oficina, con cinco oficinas, recepción, baños, kitchenette y bodegas, y detalle de los baños."
      },
      {
        "t": "Planta, superficies y emplazamiento.",
        "imgs": [
          3
        ],
        "p": "Planta de arquitectura actual, cuadro de recintos (76 m² útiles) y emplazamiento dentro del piso."
      },
      {
        "t": "Cortes.",
        "imgs": [
          4
        ],
        "p": "Cortes e isométricas de la oficina. El mobiliario es solo una referencia de uso."
      }
    ],
    text: ["Regularización de la planimetría de una oficina de 91 m² en el cuarto piso de un edificio en Talca. Se levantó el estado actual de los recintos: cinco oficinas, recepción, tres baños, kitchenette, bodega de archivos y bodega de aseo, con 76 m² útiles.", "Se presentan la planta de arquitectura, el cuadro de superficies por recinto, el emplazamiento dentro del piso, cortes e isométricas seccionadas. El mobiliario se muestra solo como referencia de uso."]
  },
  {
    slug: "consulta-kinesiologica", group: "planimetria", title: "Consulta Kinesiológica", type: "Regularización · Salud", place: "Talca", year: "2026", n: 4,
    rows: [[1, 3], [2], [4]],
    ar: {1: 1.481, 2: 4.598, 3: 1.172, 4: 1.667},
    ficha: {"sup": "94 m²", "rol": "Regularización de planimetría para trámite sanitario (MINSAL)", "arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Isométrica y baño universal.",
        "imgs": [
          1,
          3
        ],
        "p": "Isométrica de la consulta y planta del baño universal accesible, con rampa de 8 % de pendiente."
      },
      {
        "t": "Planta de arquitectura.",
        "imgs": [
          2
        ],
        "p": "Sala de espera, recepción, cuatro boxes con camilla, gimnasio, área limpia y sucia, comedor y circulación."
      },
      {
        "t": "Cuadro de recintos.",
        "imgs": [
          4
        ],
        "p": "Lámina completa con planta, isométrica, detalle del baño y cuadro de superficies por recinto."
      }
    ],
    text: ["Regularización de la planimetría de una consulta kinesiológica de 94 m², realizada para su presentación ante la autoridad sanitaria (MINSAL) en la tramitación de patentes de funcionamiento.", "Se levantó el estado actual de los recintos: sala de espera, recepción, cuatro boxes con camilla, gimnasio, área limpia y sucia, comedor, circulación y un baño universal accesible con rampa de 8 % de pendiente. Se presentan la planta de arquitectura, el cuadro de superficies, una isométrica seccionada y el detalle del baño universal."]
  },
  {
    slug: "centro-comercial", group: "planimetria", title: "Centro Comercial", type: "Equipamiento · Centro comercial", place: "Talca", year: "2026", n: 11,
    rows: [[1], [2, 3], [4, 5], [6], [7], [8], [9], [10], [11]],
    ar: {1: 1.631, 2: 0.777, 3: 0.819, 4: 1.447, 5: 0.413, 6: 1.412, 7: 1.412, 8: 1.48, 9: 1.412, 10: 1.412, 11: 1.412},
    ficha: {"autor": "Spreaad Arquitectos, arq. Blanca Zúñiga", "rol": "Modelación BIM", "sup": "395 m² útiles"},
    bloques: [
      {
        "t": "Axonométrica.",
        "imgs": [
          1
        ],
        "p": "Edificio de un nivel organizado en torno a un patio interior, con locales en tres de sus lados y accesos peatonal y vehicular."
      },
      {
        "t": "Volumen y explotada.",
        "imgs": [
          2,
          3
        ],
        "p": "La cubierta continua de líneas quebradas envuelve el conjunto; la explotada separa sus capas."
      },
      {
        "t": "Seccionada y vistas 3D.",
        "imgs": [
          4,
          5
        ],
        "p": "Axonométrica seccionada y vistas 3D del interior."
      },
      {
        "t": "Plantas y emplazamiento.",
        "imgs": [
          6
        ],
        "p": "Plantas y emplazamiento del conjunto."
      },
      {
        "t": "Elevaciones.",
        "imgs": [
          7
        ],
        "p": "Elevaciones con las celosías verticales que marcan los accesos."
      },
      {
        "t": "Cortes y vistas.",
        "imgs": [
          8
        ],
        "p": "Cortes del edificio y vistas 3D."
      },
      {
        "t": "Ventanas y puertas.",
        "imgs": [
          9
        ],
        "p": "Detalle de ventanas y puertas."
      },
      {
        "t": "Plantas y explotada.",
        "imgs": [
          10
        ],
        "p": "Plantas y axonométrica explotada."
      },
      {
        "t": "Cielo reflejado y eléctrico.",
        "imgs": [
          11
        ],
        "p": "Planta de cielo reflejado y plantas eléctricas."
      }
    ],
    text: ["Centro comercial de un nivel organizado en torno a un patio interior de mesas, con ocho locales distribuidos en tres de sus lados, baños y estacionamientos, además de accesos peatonal y vehicular. Una cubierta continua de líneas quebradas envuelve el conjunto, y celosías verticales marcan los accesos. Suma 395 m² útiles en 1.142 m² brutos.", "Proyecto de arquitectura de Spreaad Arquitectos, a cargo de la arquitecta Blanca Zúñiga. Modelación BIM: Matías Álvarez Cifuentes. Se presentan axonométricas, plantas, cubierta, elevaciones, cortes, vistas 3D, detalle de ventanas y puertas, planta de cielo reflejado y plantas eléctricas."]
  },
  {
    slug: "diplomado-bim", group: "planimetria", title: "Vivienda Colectiva — Diplomado BIM", type: "Diplomado · Vivienda colectiva", place: "Santiago", year: "2025", n: 6,
    rows: [[1], [2], [3], [4], [5], [6]],
    ar: {1: 1.9, 2: 1.245, 3: 1.245, 4: 1.245, 5: 1.245, 6: 1.245},
    ficha: {"rol": "Modelación y documentación BIM", "contexto": "Entrega final del Diplomado BIM Arquitectura UC"},
    bloques: [
      {
        "t": "Axonométricas.",
        "imgs": [
          1
        ],
        "p": "Axonométrica seccionada del edificio de cinco niveles y axonométrica explotada."
      },
      {
        "t": "ARQ 01. Emplazamiento y planta.",
        "imgs": [
          2
        ],
        "p": "Ubicación, emplazamiento, planta del primer nivel y planta de departamento tipo."
      },
      {
        "t": "ARQ 02. Planta, cubierta y fundaciones.",
        "imgs": [
          3
        ],
        "p": "Planta del segundo nivel, planta de cubierta, planta de fundaciones y tablas de cuantificación."
      },
      {
        "t": "ARQ 03. Elevación oriente.",
        "imgs": [
          4
        ],
        "p": "Planta del tercer nivel, elevación oriente y axonométricas explotada y de escalera."
      },
      {
        "t": "ARQ 04. Elevación poniente.",
        "imgs": [
          5
        ],
        "p": "Planta del cuarto nivel, elevación poniente y axonométrica explotada."
      },
      {
        "t": "ARQ 05. Elevación sur e interiores.",
        "imgs": [
          6
        ],
        "p": "Planta del quinto nivel, elevación sur, elevaciones interiores de cocina y vistas 3D de cocina y baño."
      }
    ],
    text: ["Entrega final del Diplomado BIM Arquitectura (Pontificia Universidad Católica de Chile), realizada en julio de 2025. El ejercicio es un edificio de vivienda colectiva de cinco niveles, modelado en Revit y documentado como un set de láminas de arquitectura.", "Incluye axonométricas 3D del edificio, seccionada y explotada, y un set de láminas con ubicación y emplazamiento, plantas de arquitectura de los cinco niveles, planta de departamento tipo, plantas de fundaciones y cubierta, elevaciones, cortes, elevaciones interiores de cocina, axonométricas del conjunto, explotada y de escalera, y tablas de cuantificación."]
  },
  {
    slug: "confluencia",
    title: "Confluencia en Potencia",
    type: "Proyecto de título · Espacio público",
    place: "Corralones, San Clemente, Región del Maule",
    year: "2019–2020",
    n: 9,
    rows: [[1, 2], [3, 4], [5, 6], [7], [8, 9]],
    ar: {1: 1.78, 2: 1.334, 3: 1.453, 4: 1.486, 5: 1.396, 6: 1.383, 7: 1.434, 8: 1.308, 9: 1.318},
    ficha: {"estado": "Obra construida", "arq": "Matías Álvarez Cifuentes"},
    bloques: [
      {
        "t": "Obra.",
        "imgs": [
          1,
          2
        ],
        "p": "Obra de la Escuela de Arquitectura de la Universidad de Talca, ubicada en el villorrio El Olivo, en Corralones, formado hace más de 30 años por un grupo de personas que vivían alrededor de la zona."
      },
      {
        "t": "Recorrido.",
        "imgs": [
          3,
          4
        ],
        "p": "Un recorrido casi sin fin —subir, bajar, bajar más aún y volver a subir— es como confluyen las personas."
      },
      {
        "t": "Axonométricas.",
        "imgs": [
          5,
          6
        ],
        "p": "La obra se inserta en el espacio poniendo en valor no solo el espacio público, sino también el valle y el paisaje, con carácter de conector visual. Extraer la tierra del lugar y moldear el terreno en distintas alturas fortalece el espacio público: el uso se centra en la persona que recorre caminando o en bicicleta."
      },
      {
        "t": "Corte situacional.",
        "imgs": [
          7
        ],
        "p": "El proyecto nace de la propuesta de poner en valor el espacio público de la comunidad, que se encontraba en condiciones inhóspitas: una cancha autoconstruida en mal estado, usada como basural y como vía alternativa para vehículos."
      },
      {
        "t": "Cortes.",
        "imgs": [
          8,
          9
        ],
        "p": "Cortes de la obra sobre el terreno modelado."
      }
    ],
    text: ["Obra de la Escuela de Arquitectura de la Universidad de Talca, ubicada en el villorrio El Olivo, en Corralones, formado hace más de 30 años por un grupo de personas que vivían alrededor de la zona.", "El proyecto nace de la propuesta de poner en valor el espacio público de la comunidad, que se encontraba en condiciones inhóspitas: una cancha autoconstruida en mal estado, usada como basural y como vía alternativa para vehículos.", "La obra se inserta en el espacio poniendo en valor no solo el espacio público, sino también el valle y el paisaje, con carácter de conector visual. Extraer la tierra del lugar y moldear el terreno en distintas alturas fortalece el espacio público: el uso se centra en la persona que recorre caminando o en bicicleta.", "Un recorrido casi sin fin —subir, bajar, bajar más aún y volver a subir— es como confluyen las personas."]
  }
];

window.PROFILE = {
  intro: "Arquitecto titulado de la Universidad de Talca, con más de seis años de experiencia en vivienda, regularizaciones y documentación técnica. Trabajo con metodología BIM, haciendo proyectos propios, regularizaciones y modelando proyectos de otros arquitectos. Hoy me desempeño como arquitecto BIM en el Hospital Regional de Talca.",
  experience: [
    ["2025 — Actualidad", "Arquitecto BIM", "Hospital Regional de Talca", "Modelando y proyectando la infraestructura interna del hospital y regularizando la planimetría oficial."],
    ["2023 — 2025", "Arquitecto", "La Provincia SpA, Talca", "Proyectos de vivienda, edificios y equipamiento; regularizaciones y tramitación municipal."],
    ["2023", "Arquitecto revisor (reemplazo)", "SERVIU Región del Maule", "Revisión técnica y normativa de proyectos DS10 y DS19."],
    ["2022", "Arquitecto", "InteredilGroup, Roma", "Proyectos de rehabilitación bajo el Superbonus 110%: eficiencia energética y reducción del riesgo sísmico."],
    ["2020 — 2021", "Arquitecto", "Mauricio Farías Arquitectura, Curicó", "Subdivisión predial, vivienda y equipamiento."]
  ],
  education: [
    ["2025", "Diplomado BIM Arquitectura", "Pontificia Universidad Católica de Chile"],
    ["2020–21", "Diploma en Gestión en Política Habitacional", "Universidad de Chile, FAU"],
    ["2013–20", "Arquitecto, Licenciado en Arquitectura", "Universidad de Talca"]
  ],
  skills: [
    ["BIM y CAD", "Revit, AutoCAD, Edificius, SketchUp"],
    ["Visualización", "D5 Render, Lumion, LayOut"],
    ["Diseño gráfico", "Photoshop, Illustrator, InDesign"],
    ["Otros", "QGIS, Premiere Pro, IA aplicada a BIM"]
  ],
  languages: "Español nativo · Inglés Medio e italiano básico"
};

window.CONTACT = {
  email: "malvarez.2890@gmail.com",
  phone: "+56 9 6494 9455",
  phoneHref: "+56964949455",
  linkedin: "https://www.linkedin.com/in/matias-alvarez-arq",
  location: "Talca, Región del Maule, Chile",
  whatsapp: "https://wa.me/56964949455",
  instagram: "https://www.instagram.com/matias_arq_"
};

// Sección "BIM + IA": trabajos del curso y trabajos personales (enlaces externos).
window.BIM = {
  intro: "Mi trabajo con metodología BIM e inteligencia artificial: la entrega final del workshop BIM + Claude IA y seis aplicaciones propias: un visor de modelos IFC, un diseñador de muebles a medida, un planificador de proyectos, una plataforma de gestión por profesión, una plataforma de gestión de proyectos para un departamento de ingeniería hospitalaria y una app para ordenar colecciones de música.",
  course: {
    name: "Workshop BIM + Claude IA",
    org: "The BIM Co-Work",
    meta: "40 h · Ago – Nov 2026",
    text: "Curso sobre el uso de IA en el flujo de trabajo BIM: prompts, especificaciones técnicas, revisión normativa, análisis de planos y MCP.",
    works: [
      {
        title: "Pausa Maule — Entrega final",
        sub: "Habitáculo para ciclistas · Talca, Región del Maule",
        text: "Punto de descanso para ciclistas de ruta: un volumen con patio central bajo una retícula de nueve cuadrantes. Incluye concepto, planimetría, materialidad, documentación técnica (PEB, NDI, nomenclatura IFC), proveedores y el modelo Revit con cantidades y visor IFC.",
        img: "img/bim/pausa-maule.jpg",
        url: "https://malvarez2890-lang.github.io/pausa-maule/"
      }
    ]
  },
  personal: [
    {
      title: "Visor IFC",
      sub: "Herramienta gratuita",
      text: "Abre modelos IFC en el navegador, en computador, tablet o celular, sin subir el archivo a ningún servidor. Permite cortes, mediciones, vista explosionada, vistas guardadas, capas y propiedades de cada pieza.",
      img: "img/bim/visor-ifc.jpg",
      url: "https://ifc.elbunkerservers.com/"
    },
    {
      title: "MOBILABs",
      sub: "Herramienta gratuita",
      text: "Diseñador de muebles a medida con 20 tipos de mueble: eliges uno, ajustas las medidas y lo ves en 3D. Calcula el despiece, el plan de corte sobre planchas estándar y la lista de materiales y herrajes para comprar. Se puede probar sin cuenta y trae un asistente, Don Viruta, que guía el diseño.",
      img: "img/bim/mobilabs.jpg",
      url: "https://mobilabs.elbunkerservers.com/"
    },
    {
      title: "Trazo",
      sub: "Aplicación web",
      text: "Planificador de proyectos con diagrama de Gantt, calendario laboral, línea base y ruta crítica, además de recursos y costos. Simple como una hoja de cálculo: funciona sin internet y exporta a Excel (.csv) y a MS Project (.xml).",
      img: "img/bim/trazo.jpg",
      url: "https://trazo.elbunkerservers.com/"
    },
    {
      title: "SpazioLabs",
      sub: "Plataforma web",
      text: "Plataforma para crear un sistema de gestión adaptado a cada profesión en pocos minutos: eliges tu profesión, partes desde una plantilla y adaptas cada detalle, sin programar. La plantilla de arquitectura incluye proyectos, clientes, tareas, calendario y documentos.",
      img: "img/bim/spaziolabs.jpg",
      url: "https://spaziolabs.elbunkerservers.com/"
    },
    {
      title: "Plataforma de gestión de proyectos",
      sub: "Hospital Regional de Talca · presentación",
      text: "Aplicación web para un departamento de ingeniería hospitalaria: reúne en un solo lugar los proyectos, sus documentos y el avance de obra. Ficha por proyecto (diseño, licitación, obra y cierre), documentos por especialidad, itemizado compilado, carta Gantt, seguimiento de avance con proyección de término, fotos de terreno, chat y un asistente. Desarrollada con apoyo de IA. La presentación usa pantallas con datos ficticios.",
      img: "img/bim/plataforma-hrt.jpg",
      url: "presentaciones/plataforma-gestion/"
    },
    {
      title: "Surco",
      sub: "App gratuita",
      text: "Aplicación para guardar tu colección de vinilos, casetes y CD en el teléfono, ordenada y siempre a mano, y comparar precios en 14 tiendas de Chile. Se abre desde el navegador del teléfono, con un código QR, y tiene secciones de colección, radar, añadir discos, amigos y perfil.",
      img: "img/bim/surco.jpg",
      url: "https://surco.elbunkerservers.com/"
    }
  ]
};

// Servicio de dibujo planimétrico y modelación BIM (proyectos para otros arquitectos y regularizaciones).
window.SERVICE = {
  title: "Planimetría BIM",
  lead: "Dibujo planimétrico y modelación BIM como servicio: levantamientos, regularizaciones y planimetría de proyectos de otros arquitectos.",
  items: ["Modelación BIM en Revit", "Planimetría de arquitectura: plantas, elevaciones y cortes", "Cuadros de superficie y láminas de presentación", "Regularizaciones y levantamiento de lo existente"]
};
