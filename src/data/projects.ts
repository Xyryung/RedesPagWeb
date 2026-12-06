// Proyectos de la página /proyectos.
// Empresas, personas y cifras son ficticias (ejercicio académico); el pie de página lo indica.
// Para cambiar una imagen por una foto: copia la foto a src/assets/proyectos/ y cambia el import.
import clinica from '../assets/proyectos/clinica-valmonte.svg'
import hotel from '../assets/proyectos/hotel-marisal.svg'
import bodega from '../assets/proyectos/distribuidora-tarvelo.svg'
import colegio from '../assets/proyectos/colegio-arboleda.svg'

export interface Project {
  slug: string
  client: string
  sector: string
  location: string
  year: number
  duration: string
  image: string
  imageAlt: string
  summary: string
  done: string[]
  metrics: { value: string; label: string }[]
  /** Salidas de red instaladas y certificadas (se suman en la franja de cifras). */
  outlets: number
  /** Ids de secciones de /servicios relacionadas con el proyecto. */
  services: { id: string; label: string }[]
  rating: number
  quote: string
  author: string
  authorRole: string
}

export const projects: Project[] = [
  {
    slug: 'clinica-valmonte',
    client: 'Clínica Valmonte',
    sector: 'Salud',
    location: 'Bella Vista, Ciudad de Panamá',
    year: 2025,
    duration: '5 semanas',
    image: clinica,
    imageAlt: 'Cuarto de telecomunicaciones con dos racks ordenados, cables de colores y etiquetas',
    summary: 'Una clínica de tres pisos que siguió atendiendo pacientes mientras renovábamos toda su red.',
    done: [
      'Cuarto de telecomunicaciones nuevo y dos gabinetes de piso, unidos con fibra óptica por dos rutas.',
      '186 salidas de red en consultorios, laboratorio y recepción, etiquetadas y certificadas.',
      'Redes separadas para equipos médicos, sistema administrativo y Wi-Fi de pacientes.',
      '24 cámaras IP y 6 lectoras de acceso en farmacia y laboratorio.',
    ],
    metrics: [
      { value: '186', label: 'salidas Cat 6A' },
      { value: '24', label: 'cámaras IP' },
      { value: '0', label: 'días de consulta cerrados' },
    ],
    outlets: 186,
    services: [
      { id: 'cableado', label: 'Cableado' },
      { id: 'fibra', label: 'Fibra' },
      { id: 'vlan', label: 'Redes separadas' },
      { id: 'cctv', label: 'Cámaras y acceso' },
    ],
    rating: 5,
    quote: 'Trabajaron de noche para que no cerráramos ni un día. Cuando llegó el proveedor del sistema clínico, cada punto estaba etiquetado y probado.',
    author: 'Dra. Mariela Quintero',
    authorRole: 'Directora administrativa',
  },
  {
    slug: 'hotel-marisal',
    client: 'Hotel Marisal',
    sector: 'Hotelería',
    location: 'Coronado, Panamá Oeste',
    year: 2025,
    duration: '6 semanas',
    image: hotel,
    imageAlt: 'Pasillo de hotel con puntos de acceso Wi-Fi en el techo',
    summary: 'Wi-Fi estable en las 96 habitaciones, la piscina y el restaurante de un hotel de playa.',
    done: [
      'Estudio de cobertura habitación por habitación antes de instalar un solo equipo.',
      '58 puntos de acceso Wi-Fi 6 con controlador central: red de huéspedes con página de bienvenida y red del personal aparte.',
      'Enlace de fibra de 220 m entre la torre principal y el edificio de piscina y restaurante.',
      'Segundo proveedor de Internet con cambio automático si el principal falla.',
    ],
    metrics: [
      { value: '58', label: 'puntos Wi-Fi 6' },
      { value: '96', label: 'habitaciones cubiertas' },
      { value: '220 m', label: 'de fibra entre edificios' },
    ],
    outlets: 142,
    services: [
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'fibra', label: 'Fibra' },
      { id: 'internet', label: 'Internet redundante' },
      { id: 'soporte', label: 'Soporte' },
    ],
    rating: 4.8,
    quote: 'Las quejas por el Wi-Fi eran lo más repetido en nuestras reseñas. Desde la instalación casi no las recibimos.',
    author: 'Andrés Pitti',
    authorRole: 'Gerente general',
  },
  {
    slug: 'distribuidora-tarvelo',
    client: 'Distribuidora Tarvelo',
    sector: 'Logística',
    location: 'Zona Libre de Colón',
    year: 2024,
    duration: '7 semanas',
    image: bodega,
    imageAlt: 'Bodega con estanterías altas y un punto de acceso inalámbrico industrial',
    summary: 'Cobertura inalámbrica para los lectores de inventario en una bodega de 7,500 m² con estanterías de 9 metros.',
    done: [
      '22 puntos de acceso industriales, ubicados para que los lectores de código de barras no pierdan señal entre estanterías.',
      'Fibra óptica en bandeja aérea entre la oficina y tres gabinetes dentro de la bodega.',
      '36 cámaras IP en andenes, pasillos y portón, con 30 días de grabación.',
      'Switches que alimentan las cámaras por el cable de red y baterías de respaldo en cada gabinete.',
    ],
    metrics: [
      { value: '7,500 m²', label: 'de bodega con señal' },
      { value: '22', label: 'puntos de acceso' },
      { value: '36', label: 'cámaras IP' },
    ],
    outlets: 120,
    services: [
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'fibra', label: 'Fibra' },
      { id: 'cctv', label: 'Cámaras' },
      { id: 'poe', label: 'Energía y respaldo' },
    ],
    rating: 4.7,
    quote: 'Antes los lectores se desconectaban en los pasillos del fondo. Ahora hacemos el inventario sin interrupciones.',
    author: 'Ing. Rubén Castillo',
    authorRole: 'Jefe de operaciones',
  },
  {
    slug: 'colegio-arboleda',
    client: 'Colegio Bilingüe Arboleda',
    sector: 'Educación',
    location: 'David, Chiriquí',
    year: 2024,
    duration: '4 semanas',
    image: colegio,
    imageAlt: 'Laboratorio de cómputo con gabinete de red, salidas etiquetadas y punto de acceso Wi-Fi',
    summary: 'La red completa de un colegio, instalada durante las vacaciones y lista para el primer día de clases.',
    done: [
      'Cableado para 28 aulas, 2 laboratorios de cómputo y la administración.',
      'Un gabinete por ala, conectado con fibra a la sala de servidores.',
      'Wi-Fi en cada aula, con redes separadas para estudiantes, docentes y administración, y filtro de contenido para estudiantes.',
      'Entrega con planos actualizados y capacitación al encargado de tecnología.',
    ],
    metrics: [
      { value: '240', label: 'salidas Cat 6A' },
      { value: '30', label: 'aulas y laboratorios con Wi-Fi' },
      { value: '0', label: 'días de clase afectados' },
    ],
    outlets: 240,
    services: [
      { id: 'cableado', label: 'Cableado' },
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'vlan', label: 'Redes separadas' },
      { id: 'documentacion', label: 'Documentación' },
    ],
    rating: 4.9,
    quote: 'Terminaron en las vacaciones, como prometieron. El primer día de clases los dos laboratorios funcionaron sin problemas.',
    author: 'Prof. Elena Saldaña',
    authorRole: 'Coordinadora de tecnología',
  },
]

export const totalOutlets = projects.reduce((sum, p) => sum + p.outlets, 0)
export const avgRating = Math.round((projects.reduce((sum, p) => sum + p.rating, 0) / projects.length) * 10) / 10
