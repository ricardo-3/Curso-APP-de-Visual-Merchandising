import { Pillar } from './types';

// Context extracted from the PDFs provided by the user (simulated mapping based on prompt inputs)
export const CONTEXT_DATA = {
  INTRO: `
    MATERIAL BASE: © Rafael Ricardo Romero.
    Historia: Le Bon Marché (Paris), Galerías Pacífico (Buenos Aires 1888 - Arquitectura neorrenacentista, murales de Berni/Spilimbergo).
    Definición VM: Técnica de marketing, presentación visual, atraer atención, impacto emocional.
    Tipos de Diseño: 
    1. Haute Couture (Alta Costura): A medida, artesanal, materiales exclusivos.
    2. Prêt-à-porter (Listo para llevar): Producción en serie pero alta calidad, marcas de lujo (Versace, Chanel).
    3. Fast Fashion (Moda Rápida): H&M, Zara, producción masiva, accesible, tendencias rápidas.
  `,
  VIDRIERAS: `
    MATERIAL BASE: © Rafael Ricardo Romero.
    Concepto: El vendedor silencioso. 
    Planificación (Pasos): 1. Objetivo, 2. Público, 3. Tema, 4. Colores, 5. Elementos, 6. Disposición, 7. Creatividad, 8. Presupuesto, 9. Calendario.
    Tipos de Vidriera: Producto, Temáticas, Escaparate (historia), Interactivas (tecnología), De Marca (imagen).
    Estructura: Abiertas (se ve el interior), Cerradas (fondo sólido), Medio fondo, Sin vidrio.
    Iluminación: General, Acento (destacar), Tareas (caja/probador), Decorativa.
  `,
  LAYOUT: `
    MATERIAL BASE: © Rafael Ricardo Romero.
    Exposición en Tienda: Mobiliario no es al azar.
    Tipos de Mobiliario: Wardrobe table, Single garmento, Maniquíes, Góndolas.
    Presentación: Dobleces (Standard, Long Sleeve, Wide, etc.), Perchas (12' pant, 12' small, 16' medium).
    Tipos de Layout: 
    1. En línea (Parrilla/Grid): Supermercados.
    2. En línea inclinada.
    3. De zona: Por categorías.
    4. Laberinto: Ikea, flujo forzado.
    5. Isla: Boutiques pequeñas.
    6. Anclaje: Producto estrella al fondo.
    Materiales: Madera (calidez), Metal (moderno).
  `,
  CLIENTE: `
    MATERIAL BASE: © Rafael Ricardo Romero.
    Recorrido del Cliente: Customer Journey.
    Zonas Clave:
    1. Entrada (Primera impresión).
    2. Paredes (Productos destacados).
    3. Displays temáticos.
    4. Zonas de prueba.
    5. Estilo de vida.
    Zonas Calientes vs Frías:
    Caliente: Mayor circulación, altura de ojos/manos.
    Fría: Rincones, altura suelo o muy alta.
    Niveles del Lineal:
    - Cabeza (>170cm): 9% ventas (escasa atención).
    - Ojos (120-170cm): 52% ventas (nivel perceptivo principal).
    - Manos (70-120cm): 26% ventas (alcance).
    - Suelo (<70cm): 13% ventas.
    Líneas de visión: Limpias, sin obstáculos.
  `
};

export const PILLARS: Pillar[] = [
  {
    id: 'intro',
    title: 'Fundamentos del VM',
    description: 'Historia, definiciones y la evolución del retail según Rafael Romero.',
    iconName: 'BookOpen',
    contextKey: 'INTRO'
  },
  {
    id: 'vidrieras_plan',
    title: 'Planificación de Vidrieras',
    description: 'Los 9 pasos esenciales para diseñar un escaparate vendedor.',
    iconName: 'LayoutTemplate',
    contextKey: 'VIDRIERAS'
  },
  {
    id: 'tipos_vidrieras',
    title: 'Tipología de Escaparates',
    description: 'Abiertas, cerradas, interactivas y su aplicación estratégica.',
    iconName: 'Monitor',
    contextKey: 'VIDRIERAS'
  },
  {
    id: 'iluminacion',
    title: 'Iluminación Estratégica',
    description: 'Luz general, de acento y decorativa para dramatizar el producto.',
    iconName: 'Lightbulb',
    contextKey: 'VIDRIERAS'
  },
  {
    id: 'layout_tienda',
    title: 'Layout y Distribución',
    description: 'Diseños de planta: Parrilla, Laberinto, Isla y Zona.',
    iconName: 'Map',
    contextKey: 'LAYOUT'
  },
  {
    id: 'mobiliario',
    title: 'Mobiliario y Equipamiento',
    description: 'Selección de muebles, materiales y sistemas de exhibición.',
    iconName: 'Armchair',
    contextKey: 'LAYOUT'
  },
  {
    id: 'presentacion_producto',
    title: 'Técnicas de Doblado y Perchado',
    description: 'Estándares visuales para ropa y accesorios en el lineal.',
    iconName: 'Shirt',
    contextKey: 'LAYOUT'
  },
  {
    id: 'recorrido_cliente',
    title: 'El Recorrido del Cliente',
    description: 'Gestionando el flujo, la entrada y la experiencia de compra.',
    iconName: 'Footprints',
    contextKey: 'CLIENTE'
  },
  {
    id: 'zonas_calientes',
    title: 'Zonas Calientes y Frías',
    description: 'Análisis de rentabilidad por metro cuadrado y niveles de visión.',
    iconName: 'ThermometerSun',
    contextKey: 'CLIENTE'
  },
  {
    id: 'psicologia',
    title: 'Psicología del Consumidor',
    description: 'Arquetipos, percepción y cómo influir en la decisión de compra.',
    iconName: 'Brain',
    contextKey: 'INTRO'
  }
];