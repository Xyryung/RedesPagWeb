export const mission =
  'Diseñar, implementar y mantener soluciones de infraestructura tecnológica confiables, seguras y eficientes, proporcionando cableado estructurado y redes corporativas de alta calidad que permitan a nuestros clientes mantenerse conectados, productivos y preparados para el crecimiento futuro.'
export const vision =
  'Ser una empresa líder en soluciones de infraestructura tecnológica y conectividad corporativa en la región, reconocida por la calidad de nuestras instalaciones, la innovación de nuestras soluciones y la confiabilidad de nuestro servicio.'

export const objectives: [string, string][] = [
  ['Excelencia en infraestructura', 'Instalaciones de cableado estructurado que cumplan estándares y buenas prácticas internacionales.'],
  ['Expansión del mercado corporativo', 'Posicionarnos como proveedor confiable de redes para empresas, oficinas y edificios corporativos.'],
  ['Innovación tecnológica', 'Nuevas tecnologías de conectividad, redes inalámbricas, monitoreo y gestión.'],
  ['Calidad y certificación', 'Instalaciones verificadas, documentadas y certificadas.'],
  ['Mantenimiento y soporte continuo', 'Servicio preventivo y correctivo para mantener disponibles y estables las redes.'],
  ['Escalabilidad', 'Infraestructuras que se adaptan al crecimiento y a futuras actualizaciones.'],
  ['Seguridad y confiabilidad', 'Redes que priorizan la disponibilidad, la protección y la buena gestión de la información.'],
  ['Satisfacción del cliente', 'Relaciones a largo plazo, atención personalizada, cumplimiento de plazos y soporte especializado.'],
]

export const team = [
  { name: 'Sebastian Olivera', role: 'Gerencia General', initials: 'SO', resp: 'Dirección del proyecto, relación con el cliente, cronograma y recursos, propuesta económica' },
  { name: 'Alexis Arauz', role: 'Diseño de Redes', initials: 'AA', resp: 'Diseño físico y lógico, VLAN y direccionamiento, memoria descriptiva y matriz normativa' },
  { name: 'Ricardo Villarreal', role: 'Instalación Técnica', initials: 'RV', resp: 'Supervisión de cuadrillas, recepción de canalizaciones, terminación Cat 6A y fibra OM4, puesta a tierra, etiquetado y seguridad en obra' },
  { name: 'Kenneth Zhong', role: 'Soporte Técnico', initials: 'KZ', resp: 'Certificación, monitoreo, mantenimiento preventivo y correctivo, soporte post-instalación' },
]

export const process: [string, string][] = [
  ['Levantamiento', 'Pliego, visita técnica y modelo geométrico del edificio, con supuestos declarados por escrito.'],
  ['Diseño', 'Físico (planos, rutas, racks) y lógico (VLAN, IP, servicios).'],
  ['Instalación', 'Cuadrillas en paralelo por piso, bajo supervisión de técnico certificado BICSI.'],
  ['Certificación', '100 % de los enlaces probados y documentados.'],
  ['Entrega y soporte', 'As-built digital y físico, garantía y mantenimiento.'],
]

export const standards: [string, string][] = [
  ['ANSI/TIA-568', 'Cableado'],
  ['TIA-569', 'Canalizaciones y espacios'],
  ['TIA-606', 'Administración e identificación'],
  ['TIA-607', 'Puesta a tierra'],
  ['TIA-942-A', 'Sala de equipos'],
  ['ISO/IEC 11801', 'Cableado genérico internacional'],
  ['IEEE 802.3at/bt', 'PoE'],
  ['IEEE 802.1Q', 'VLAN'],
  ['IEEE 802.1X', 'Control de acceso'],
]

export const resources = [
  'Diseño firmado por un RCDD de BICSI.',
  'Técnicos ITS Installer 2 / Technician.',
  'Certificador Fluke DSX-8000 con módulos Cat 6A y fibra (Tier 1 y OTDR), con calibración vigente.',
  'Solución de un solo fabricante (Panduit, CommScope, Siemon, Belden o Leviton) para la garantía de 25 años.',
]

export const gallery = [
  { file: 'F4-01-planta-tipica', code: 'F4-01', title: 'Planta típica (pisos 1 a 10)' },
  { file: 'F4-02-oficina-tipo', code: 'F4-02', title: 'Oficina tipo' },
  { file: 'F4-03-planta-baja', code: 'F4-03', title: 'Planta baja: lobby, MDF y conferencias' },
  { file: 'F4-04-sotanos-rooftop', code: 'F4-04', title: 'Estacionamientos y roof-top' },
  { file: 'F4-05-riser-backbone', code: 'F4-05', title: 'Riser del backbone' },
  { file: 'F4-06-elevacion-racks', code: 'F4-06', title: 'Elevación de racks MDF e IDF' },
  { file: 'F4-07-diagrama-logico', code: 'F4-07', title: 'Diagrama lógico de red' },
]
