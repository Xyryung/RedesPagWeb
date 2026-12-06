# Brief para Claude Code: sitio web promocional de Gruppe 6

> **Instrucción para Claude Code:** construye un sitio web promocional, moderno e interactivo para la empresa **Gruppe 6**, a partir del contenido de este documento. El sitio debe tener **tres páginas: Landing (Inicio), About Us (Nosotros) y Services (Servicios)**. Todo el texto visible va **en español**. Usa los datos exactos de este brief; no inventes cifras, clientes, certificaciones ni testimonios.

---

## 0. Resumen del proyecto

Gruppe 6 es una empresa (proyecto académico, UTP, Redes, grupo 1IL143) que diseña e implementa **cableado estructurado y redes corporativas**. El sitio promociona la propuesta técnica que la empresa preparó para la licitación del **Edificio de Oficinas Brisas del Golf** (cliente: **GRUPO NOVA**). Esa propuesta es el "caso insignia" que demuestra lo que la empresa sabe hacer.

- **Nombre:** Gruppe 6
- **Lema:** *Conectamos espacios, impulsamos negocios.*
- **Tono:** profesional, técnico pero claro, confiable. Frases cortas. Nada de exageraciones de marketing.

---

## 1. Stack técnico y estructura

- **Vite + React + TypeScript**
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **React Router** con 3 rutas: `/` (Inicio), `/nosotros`, `/servicios`
- **Recharts** (o similar ligero) para las gráficas
- **lucide-react** para iconos
- Sin backend. El formulario de contacto valida en el cliente y muestra un mensaje de éxito (no envía datos a ningún sitio).
- Debe funcionar con `npm install && npm run dev` y compilar con `npm run build`.

Estructura sugerida:

```
src/
  assets/            ← imágenes del zip gruppe6-assets
  components/        ← Navbar, Footer, SectionTitle, Counter, Lightbox, etc.
  components/interactive/  ← BuildingExplorer, VlanCalculator, FailoverSim, ComplianceMatrix, PoeChart
  data/              ← todos los datos de este brief en archivos .ts (no hardcodear en JSX)
  pages/             ← Home.tsx, About.tsx, Services.tsx
```

### Assets (vienen en `gruppe6-assets.zip`, copiarlos a `src/assets/`)

| Archivo | Uso |
|---|---|
| `logo-gruppe6.png` | Logo de la empresa (navbar, footer, favicon recortado) |
| `organigrama.jpg` | Referencia; en la web el organigrama se construye en HTML/CSS (ver About) |
| `topologia-logica.png` | Diagrama de topología (borde, core, acceso). Referencia para el diagrama interactivo y para la galería |
| `laminas/F4-01-planta-tipica.png` | Planta típica de oficinas (pisos 1 a 10) |
| `laminas/F4-02-oficina-tipo.png` | Detalle de oficina tipo |
| `laminas/F4-03-planta-baja.png` | Planta baja: lobby, MDF y sala de conferencias |
| `laminas/F4-04-sotanos-rooftop.png` | Estacionamientos y roof-top |
| `laminas/F4-05-riser-backbone.png` | Diagrama vertical del backbone (riser) |
| `laminas/F4-06-elevacion-racks.png` | Elevación de racks del MDF y del IDF típico |
| `laminas/F4-07-diagrama-logico.png` | Diagrama lógico de red |

---

## 2. Dirección visual

- **Colores de marca** (tomados del logo y del organigrama):
  - Verde principal: `#007A1F` (variantes: `#00A82D` para acentos/hover, `#E8F5EA` para fondos suaves)
  - Negro/carbón: `#0F1412` para texto y secciones oscuras
  - Gris: `#6B7280` para texto secundario
  - Acentos técnicos (solo en gráficos y en el código de colores del cableado): azul `#2563EB` (datos), verde `#16A34A` (voz), morado `#7C3AED` (CCTV y acceso), naranja `#F97316` (AP y roof-top), aqua `#06B6D4` (fibra OM4)
- **Tipografía:** una sans geométrica para títulos (p. ej. *Space Grotesk* o *Sora*) y una sans legible para texto (*Inter*). Una monoespaciada (*JetBrains Mono*) para etiquetas técnicas como `05A-A12`, `10.1.23.0/24` o `VLAN 1023`.
- **Motivo gráfico:** líneas finas tipo "trazado de cable" o red de nodos que conectan las secciones. En el hero, un fondo animado sutil de nodos y líneas (canvas o SVG) que reacciona levemente al cursor. Que no distraiga ni consuma mucha CPU.
- Modo claro por defecto, con algunas secciones en fondo oscuro (`#0F1412`) para dar contraste. Opcional: interruptor de modo oscuro.
- **Responsive** (móvil primero), accesible (contraste AA, foco visible, `alt` en imágenes, navegación con teclado) y con `prefers-reduced-motion` respetado.

---

## 3. Elementos globales

**Navbar fija** con logo, enlaces (Inicio, Nosotros, Servicios) y botón "Contáctanos" que lleva al formulario. Al hacer scroll se vuelve más compacta y con fondo blanco translúcido (blur). En móvil, menú hamburguesa animado.

**Footer** con logo, lema, enlaces a las 3 páginas, la línea "Proyecto académico, Universidad Tecnológica de Panamá, FISC, Redes, grupo 1IL143, facilitador Ibrain Lin" y © 2026 Gruppe 6.

**Transiciones entre páginas** suaves (fade + desplazamiento corto). Animación de aparición al hacer scroll en las secciones.

---

## 4. Página de Inicio (Landing) `/`

### 4.1 Hero
- Título: **Conectamos espacios, impulsamos negocios.**
- Subtítulo: "Diseñamos, instalamos y certificamos cableado estructurado y redes corporativas listas para crecer."
- Dos botones: "Ver servicios" (→ `/servicios`) y "Conoce el proyecto Brisas del Golf" (desplaza al caso insignia).
- Fondo con la animación de red de nodos.

### 4.2 Cifras clave (contadores animados al entrar en pantalla)
| Cifra | Etiqueta |
|---|---|
| 490 | salidas de telecomunicaciones Cat 6A |
| 21 | cuartos de telecomunicaciones (1 MDF + 20 IDF) |
| 2,030 m | de fibra OM4 en backbone redundante |
| 48 | VLAN para segmentar la red |
| 57 | requisitos normativos evaluados, 0 incumplimientos |
| 25 años | de garantía de sistema del fabricante |

### 4.3 Caso insignia: Edificio de Oficinas Brisas del Golf
Texto: "Para GRUPO NOVA diseñamos la infraestructura completa de un edificio corporativo de 10 pisos de oficinas, más lobby, dos niveles de estacionamiento y roof-top: 40 oficinas independientes conectadas con datos, voz, video, CCTV y control de acceso."

Fichas cortas:
- Plazo de ejecución: 60 días calendario
- Precio de referencia del pliego: USD 61,600 (≈ USD 125.71 por salida)
- Normas: ANSI/TIA-568, 569, 606, 607, 942-A e ISO/IEC 11801
- Disponibilidad: sin punto único de falla en las troncales

**Componente interactivo: "Explorador del edificio"** (pieza central de la landing)
Un corte vertical del edificio dibujado en SVG, con niveles apilados: Roof-top, Pisos 10 a 1, Planta baja, S1, S2. Dos columnas verticales representan el **Shaft A (norte)** y el **Shaft B (sur)**. Al pasar el cursor o tocar un nivel, se resalta y un panel lateral muestra sus datos:

| Nivel | Atendido por | Datos | Voz | CCTV y acceso | Otros | Total |
|---|---|---|---|---|---|---|
| Roof-top | IDF-10A / 10B | 0 | 0 | 0 | 10 (6 AP exteriores, 2 radioenlaces PtP, 2 reservas) | 10 |
| Piso 10 | IDF-10A e IDF-10B | 32 | 8 | 4 | — | 44 (+10 del roof) |
| Pisos 1 a 9 (cada uno) | IDF-nA e IDF-nB | 32 | 8 | 4 | — | 44 |
| Planta baja | MDF | 0 | 0 | 8 | 20 (lobby 8, conferencias 12) | 28 |
| Estacionamiento S1 | MDF | 0 | 0 | 7 | — | 7 |
| Estacionamiento S2 | MDF | 0 | 0 | 5 | — | 5 |

Extras del panel: en los pisos de oficinas, "4 oficinas por piso, 2 IDF (A al norte, B al sur), enlace más largo 36.2 m". En planta baja, "MDF de 37.5 m² con 3 racks 42U, climatización 24/7, detección y supresión de incendio, control de acceso (TIA-942-A)". Un interruptor "Mostrar backbone" dibuja con animación las dos rutas de fibra (ruta 1 por Shaft A en línea continua, ruta 2 por Shaft B en línea discontinua) desde el MDF hasta cada IDF.

### 4.4 Por qué Gruppe 6 (4 tarjetas con icono y efecto hover)
1. **Redundancia real**: dos rutas de fibra por IDF, core doble, firewalls en alta disponibilidad y dos proveedores de Internet.
2. **Certificado al 100 %**: cada uno de los 490 enlaces se certifica con Fluke DSX-8000; la fibra con Tier 1 y Tier 2 (OTDR).
3. **Listo para crecer**: 44 % a 54 % de capacidad libre en los paneles de cada IDF y cerca de 48 % de reserva en puertos de switch.
4. **Documentado de punta a punta**: etiquetado TIA-606, planos as-built en PDF y CAD y una hoja maestra que enlaza cada puerto con su reporte de prueba.

### 4.5 Las 6 fases del proyecto (línea de tiempo interactiva)
Línea de tiempo horizontal en escritorio y vertical en móvil. Al hacer clic en cada fase se expande su resumen:
1. **Fase 1: La empresa.** Nombre, misión, visión, objetivos estratégicos y organigrama.
2. **Fase 2: Cómputo y arquitectura.** 490 salidas, arquitectura MDF/IDF, estimado de materiales, presupuesto PoE y vacíos del pliego.
3. **Fase 3: Diagnóstico.** 204 usuarios fijos, ≈ 470 dispositivos inalámbricos en hora pico, puntos por nivel, racks, canalizaciones y equipos.
4. **Fase 4: Diseño físico.** 7 láminas de planos, nomenclatura TIA-606, código de colores, asignación de puertos y verificación de distancias.
5. **Fase 5: Diseño lógico.** Topología de núcleo colapsado, switches, routers, servidores, VLAN, direccionamiento IP y conexión a Internet.
6. **Fase 6: Cumplimiento de normas.** Matriz de 57 requisitos contra cinco normas, sin incumplimientos.

### 4.6 Galería de planos
Cuadrícula con las 7 láminas (F4-01 a F4-07) más la topología lógica. Clic → **lightbox** a pantalla completa con zoom (rueda / pellizco), arrastre, navegación con flechas y tecla Esc para cerrar. Cada miniatura muestra su código y título.

### 4.7 Llamado a la acción + formulario de contacto
Título: "¿Tu edificio necesita una red que no falle?" Formulario: nombre, empresa, correo, tipo de proyecto (select: Cableado estructurado, Diseño de red, Certificación, Mantenimiento y soporte, Otro), cantidad aproximada de puntos, mensaje. Validación en el cliente y mensaje de confirmación animado. No envía datos.

---

## 5. Página Nosotros (About Us) `/nosotros`

### 5.1 Encabezado
"Somos Gruppe 6" + lema. Párrafo: "Un equipo de ingeniería enfocado en infraestructura de telecomunicaciones: del cómputo de puntos al último reporte de certificación."

### 5.2 Misión y visión (dos tarjetas grandes)
- **Misión:** Diseñar, implementar y mantener soluciones de infraestructura tecnológica confiables, seguras y eficientes, proporcionando cableado estructurado y redes corporativas de alta calidad que permitan a nuestros clientes mantenerse conectados, productivos y preparados para el crecimiento futuro.
- **Visión:** Ser una empresa líder en soluciones de infraestructura tecnológica y conectividad corporativa en la región, reconocida por la calidad de nuestras instalaciones, la innovación de nuestras soluciones y la confiabilidad de nuestro servicio.

### 5.3 Objetivos estratégicos (8 tarjetas o acordeón con iconos)
1. **Excelencia en infraestructura:** instalaciones de cableado estructurado que cumplan estándares y buenas prácticas internacionales.
2. **Expansión del mercado corporativo:** posicionarnos como proveedor confiable de redes para empresas, oficinas y edificios corporativos.
3. **Innovación tecnológica:** nuevas tecnologías de conectividad, redes inalámbricas, monitoreo y gestión.
4. **Calidad y certificación:** instalaciones verificadas, documentadas y certificadas.
5. **Mantenimiento y soporte continuo:** servicio preventivo y correctivo para mantener disponibles y estables las redes.
6. **Escalabilidad:** infraestructuras que se adaptan al crecimiento y a futuras actualizaciones.
7. **Seguridad y confiabilidad:** redes que priorizan la disponibilidad, la protección y la buena gestión de la información.
8. **Satisfacción del cliente:** relaciones a largo plazo, atención personalizada, cumplimiento de plazos y soporte especializado.

### 5.4 Equipo (organigrama interactivo en HTML/CSS)
Árbol con Gerencia General arriba y tres áreas debajo, unidas por líneas verdes que se dibujan con animación. Cada tarjeta se voltea (flip) al pasar el cursor y muestra responsabilidades. Avatares con iniciales (no usar fotos).

| Persona | Rol | Responsabilidades (reverso de la tarjeta) |
|---|---|---|
| **Sebastian Olivera** | Gerencia General | Dirección del proyecto, relación con el cliente, cronograma y recursos, propuesta económica |
| **Alexis Arauz** | Diseño de Redes | Diseño físico y lógico, VLAN y direccionamiento, memoria descriptiva y matriz normativa |
| **Ricardo Villarreal** | Instalación Técnica | Tendido, canalizaciones, terminación Cat 6A y fibra OM4, puesta a tierra, etiquetado |
| **Kenneth Zhong** | Soporte Técnico | Certificación, monitoreo, mantenimiento preventivo y correctivo, soporte post-instalación |

### 5.5 Cómo trabajamos (proceso en 5 pasos, con barra de progreso que avanza con el scroll)
1. **Levantamiento:** pliego, visita técnica y modelo geométrico del edificio, con supuestos declarados por escrito.
2. **Diseño:** físico (planos, rutas, racks) y lógico (VLAN, IP, servicios).
3. **Instalación:** cuadrillas en paralelo por piso, bajo supervisión de técnico certificado BICSI.
4. **Certificación:** 100 % de los enlaces probados y documentados.
5. **Entrega y soporte:** as-built digital y físico, garantía y mantenimiento.

### 5.6 Normas con las que trabajamos (fila de "badges" con tooltip)
ANSI/TIA-568 (cableado), TIA-569 (canalizaciones y espacios), TIA-606 (administración e identificación), TIA-607 (puesta a tierra), TIA-942-A (sala de equipos), ISO/IEC 11801 (cableado genérico internacional), IEEE 802.3at/bt (PoE), IEEE 802.1Q (VLAN), IEEE 802.1X (control de acceso). Tooltip al pasar el cursor con una línea sobre qué regula cada una.

### 5.7 Recursos que exige un proyecto así
Bloque informativo: diseño firmado por un **RCDD de BICSI**, técnicos **ITS Installer 2 / Technician**, certificador **Fluke DSX-8000** con módulos Cat 6A y fibra (Tier 1 y OTDR) con calibración vigente, y **solución de un solo fabricante** (Panduit, CommScope, Siemon, Belden o Leviton) para la garantía de 25 años. Redactar como "lo que nuestro diseño contempla", no como certificaciones que el equipo ya posee.

---

## 6. Página Servicios `/servicios`

### 6.1 Encabezado
"Infraestructura de red de punta a punta" + navegación interna fija (tabs o "scrollspy") con los servicios de abajo.

### 6.2 Catálogo de servicios (cada uno es una sección con icono, descripción, lista de entregables y un bloque "En Brisas del Golf" con datos reales)

**1. Cableado estructurado Cat 6A**
Datos, voz y video sobre una sola infraestructura certificada. La voz también va en Cat 6A (con adaptador RJ-11 donde haga falta), lista para migrar a VoIP sin recablear.
*En Brisas del Golf:* 490 salidas (320 datos, 80 voz, 60 CCTV y acceso PoE, 8 lobby, 12 conferencias, 10 roof-top); 52 cajas de cable Cat 6A interior y 2 de exterior; 515 jacks; 43 patch panels; ningún enlace pasa de 50.5 m (límite normativo 90 m).

**Interactivo: código de colores.** Selector de servicio (Datos, Voz, CCTV y acceso, AP y roof-top, Backbone) que colorea un patch panel dibujado en SVG de 24 puertos según la asignación del IDF típico:
- Datos (azul): puertos 1 a 8 y 11 a 18
- Voz (verde): puertos 9, 10, 19 y 20
- CCTV y control de acceso (morado): puertos 21 y 22
- AP y roof-top (naranja): panel B del piso 10
- Backbone de fibra (aqua, OM4): bandejas ópticas LC
Al pasar sobre un puerto, tooltip con su etiqueta TIA-606 y destino. Usa estos datos del IDF-01A:

| Etiqueta | Servicio | Destino | Longitud (m) |
|---|---|---|---|
| 01A-A01 | Datos | Of. 101 Puesto 1 | 36.2 |
| 01A-A02 | Datos | Of. 101 Puesto 2 | 32.7 |
| 01A-A03 | Datos | Of. 101 Puesto 3 | 29.2 |
| 01A-A04 | Datos | Of. 101 Puesto 4 | 25.7 |
| 01A-A05 | Datos | Of. 101 Sala de reuniones (pantalla) | 34.2 |
| 01A-A06 | Datos | Of. 101 Sala de reuniones (mesa) | 34.2 |
| 01A-A07 | Datos | Of. 101 Recepción | 22.7 |
| 01A-A08 | Datos | Of. 101 Impresora / multifuncional | 25.3 |
| 01A-A09 | Voz | Of. 101 Recepción | 23.4 |
| 01A-A10 | Voz | Of. 101 Puesto 1 (jefatura) | 35.5 |
| 01A-A11 a A20 | (igual que A01 a A10) | Oficina 104 | (mismas longitudes) |
| 01A-A21 | CCTV | Cámara pasillo oeste | 27.0 |
| 01A-A22 | Acceso | Lectora puerta IDF-A | 13.0 |
| 01A-A23, A24 | Libre | Reserva para crecimiento | — |

**2. Backbone de fibra óptica OM4 redundante**
Dos rutas físicas por IDF, cada una por un shaft distinto y hacia un chasis distinto del core.
*En Brisas del Golf:* 40 corridas de 12 hilos, 2,030 m de cable, corrida más larga de 81.5 m frente a los 400 m que permite 10GBASE-SR sobre OM4, con margen para migrar a 25G o 40G.

**3. Diseño de red lógica**
Topología jerárquica de núcleo colapsado: borde, core y acceso.
*En Brisas del Golf:*
- **Borde:** 2 firewalls Fortinet FortiGate 200F en alta disponibilidad, NAT, SD-WAN, IPS y VPN.
- **Core:** 2 Cisco Catalyst C9500-48Y4C en StackWise Virtual (un solo switch lógico, sin HSRP/VRRP).
- **Acceso:** 21 Catalyst C9300 PoE+ (el IDF 10B lleva UPOE de 60 W para los AP Wi-Fi 6E del roof-top), cada uno con 2 enlaces de 10 Gb/s en EtherChannel, sin puertos bloqueados por STP.
- **Servidores:** clúster de virtualización de 2 nodos, NVR de 48 TB útiles, NAS de respaldo y controlador inalámbrico Catalyst 9800-L.

**Interactivo: diagrama de topología con simulador de fallas.** Reconstruir en SVG el diagrama de `topologia-logica.png` (ISP A 1 Gb/s y ISP B 500 Mb/s → Firewall A/B en HA → Core chasis 1/2 en SVL → IDF piso 1, IDF pisos 2 a 9, IDF piso 10, acceso MDF; servidores colgando del core). Paquetes animados recorren los enlaces. Botones tipo interruptor para "tumbar" elementos: **ISP A**, **Firewall A**, **Chasis 1 del core**, **Ruta de fibra 1 (Shaft A)**. Al apagar uno, ese elemento se pone en rojo, el tráfico se redirige visiblemente por el camino alternativo y un indicador muestra "Servicio en todos los pisos: OK". Mensajes por caso:
- ISP A cae → "SD-WAN conmuta todo el tráfico a ISP B (500 Mb/s), priorizando voz y datos de oficina sobre invitados."
- Firewall A cae → "El clúster HA activo-pasivo pasa al Firewall B automáticamente."
- Chasis 1 cae → "Cada IDF sigue conectado por su enlace al chasis 2."
- Ruta 1 cae → "La ruta 2 sube por el Shaft B; ningún piso queda sin servicio."
Si se apagan los dos elementos de un mismo par, mostrar el corte en rojo (para dejar claro por qué la redundancia importa). Botón "Restablecer".

**4. Segmentación VLAN y direccionamiento IP**
8 VLAN de servicios del edificio y 40 VLAN de oficina, una por oficina, para aislar a cada inquilino.

Tabla de VLAN de servicios:

| VLAN | Nombre | Subred | Uso |
|---|---|---|---|
| 10 | GESTION | 10.0.10.0/24 | Administración de switches, AP, firewalls, UPS |
| 20 | SERVIDORES | 10.0.20.0/24 | Clúster, NVR, respaldo, controlador inalámbrico |
| 30 | VOZ | 10.0.30.0/24 | Teléfonos IP (80 puntos) |
| 40 | CCTV | 10.0.40.0/24 | Cámaras IP y NVR, sin salida a Internet |
| 41 | ACCESO | 10.0.41.0/24 | Lectoras y controladoras, sin salida a Internet |
| 50 | WIFI-CORP | 10.0.50.0/23 | Wi-Fi corporativo WPA3-Enterprise (802.1X) |
| 60 | INVITADOS | 10.0.60.0/22 | Wi-Fi de invitados con portal cautivo, solo Internet |
| 70 | AREAS-COMUNES | 10.0.70.0/24 | Lobby y sala de conferencias |
| 999 | NATIVA | — | VLAN nativa de troncales, sin equipos |
| 1011 a 1104 | OFICINA-pp-o | 10.1.11.0/24 a 10.1.104.0/24 | Una por oficina |

**Interactivo: "Encuentra tu oficina".** Dos selectores (Piso 1 a 10, Oficina 1 a 4). Calcula y muestra con animación:
- VLAN = `1000 + piso × 10 + oficina` (ej. piso 2, oficina 3 → **VLAN 1023**)
- Subred = `10.1.(piso × 10 + oficina).0/24` (→ **10.1.23.0/24**), máscara 255.255.255.0, 254 hosts
- Puerta de enlace = `.1`; estáticas `.2` a `.49`; DHCP `.50` a `.250`; libres `.251` a `.254`
- IDF que la atiende: oficinas 1 y 4 → IDF-pA; oficinas 2 y 3 → IDF-pB (ej. IDF-02B)
- IP de gestión del switch de ese IDF: A = `10.0.10.(p × 10 + 1)`, B = `10.0.10.(p × 10 + 2)` (ej. IDF 3A = 10.0.10.31)
- Nota fija: "Una oficina no puede comunicarse con otra; solo sale a Internet y a los servicios comunes (DNS, DHCP, telefonía)."

**5. Telefonía IP**
80 salidas de voz, 82 extensiones (80 + teléfono de conferencia + recepción del lobby), central IP virtual con troncales SIP (≈ 16 canales simultáneos con concurrencia 1 a 5), VLAN de voz dedicada y QoS con DSCP EF.

**6. Videovigilancia (CCTV) y control de acceso**
60 puntos PoE: 35 cámaras IP y 25 lectoras o controladores de puerta, en VLAN aisladas sin ruta hacia la red de datos.

| Zona | Cámaras | Lectoras |
|---|---|---|
| Pisos 1 a 10 | 20 | 20 |
| Planta baja | 4 | 2 |
| MDF | 1 | 1 |
| Estacionamiento S1 | 5 | 2 (barreras de entrada y salida) |
| Estacionamiento S2 | 5 | 0 |
| **Total** | **35** | **25** |

NVR de 64 canales con ≈ 48 TB útiles en RAID para 30 días de grabación continua. Mostrar esta tabla como gráfica de barras apiladas.

**7. Red inalámbrica**
Controlador Catalyst 9800-L, 4 AP interiores (lobby y conferencias) y 6 AP exteriores Wi-Fi 6E en el roof-top, más 2 radioenlaces punto a punto de respaldo. SSID corporativo (WPA3-Enterprise) e invitados (portal cautivo). Opcional para el cliente: 1 AP de techo por oficina (40 salidas extra cotizadas aparte).

**8. Conexión a Internet redundante**

| Parámetro | ISP A (principal) | ISP B (respaldo activo) |
|---|---|---|
| Medio | Fibra óptica dedicada | Fibra óptica dedicada |
| Ancho de banda | 1 Gb/s simétrico | 500 Mb/s simétrico |
| IP públicas | Bloque /29 | Bloque /30 |
| Acometida | Entrada norte | Entrada sur, por ruta civil distinta |
| Tráfico | Datos de oficinas, VPN, publicaciones | Invitados y desborde; todo si cae ISP A |

Demanda estimada: 40 oficinas × 20 Mb/s = 800 Mb/s. Conmutación automática por SD-WAN.

**9. Energía PoE y respaldo**
**Interactivo: gráfica de dona del presupuesto PoE** (≈ 1.7 kW en total): 80 teléfonos IP 560 W, 35 cámaras 525 W, 25 lectoras 250 W, 10 AP 300 W, 2 radioenlaces 50 W. Al pasar sobre cada segmento, muestra cantidad × consumo unitario. Nota: "El IDF con más carga (piso 10) usa ≈ 0.17 kW, muy por debajo de la capacidad de un switch PoE+ de 48 puertos." UPS: 20 de 1.5 kVA (IDF), 1 de 3 kVA (red activa MDF), 1 de 6 kVA (servidores).

**10. Certificación y cumplimiento normativo**
100 % de los enlaces certificados con Fluke DSX-8000; fibra con Tier 1 (pérdida de inserción) y Tier 2 (OTDR). Doble cumplimiento: Categoría 6A (TIA) y Clase EA (ISO).

**Interactivo: matriz de cumplimiento.** Una dona general (29 Cumple, 10 Cumple con supuesto, 18 Se verifica en obra; total 57, 0 incumplimientos) y debajo una tabla con filtros por norma y por estado:

| Norma | Requisitos | Cumple | Cumple con supuesto | Se verifica en obra |
|---|---|---|---|---|
| TIA/EIA-568 (568.0-E, 568.1-E, 568.2-E) | 14 | 9 | 1 | 4 |
| TIA/EIA-569 (569-E) | 13 | 3 | 5 | 5 |
| TIA/EIA-606 (606-D) | 10 | 7 | 0 | 3 |
| ISO/IEC 11801 (2017) | 9 | 5 | 1 | 3 |
| ANSI/TIA-607 (607-E) | 11 | 5 | 3 | 3 |
| **Total** | **57** | **29** | **10** | **18** |

Al hacer clic en una norma, se despliegan algunos requisitos destacados como ejemplo (no hace falta listar los 57):
- 568-02: enlace permanente máximo de 90 m, canal de 100 m → *Se verifica en obra*
- 568-06: asignación T568A uniforme en todo el edificio → *Cumple*
- 568-14: sin puntos de consolidación → *Cumple*
- 569-03: al menos un cuarto de telecom por piso → 2 IDF por piso → *Cumple*
- 569-11: sellado cortafuego de toda penetración → *Se verifica en obra*
- 606-01: administración Clase 2 (un edificio, un MDF, 20 IDF) → *Cumple*
- 11801-05: clasificación ambiental MICE (oficinas M1I1C1, roof-top como exterior) → *Cumple con supuesto*
- 607-02: barra secundaria en cada cuarto (20 SBB) → *Cumple*
- 607-09: continuidad y resistencia de tierra ≤ 5 Ω → *Se verifica en obra*

Estados con color: Cumple (verde), Cumple con supuesto (ámbar), Se verifica en obra (azul).

**11. Documentación y administración TIA-606**
Etiquetas en ambos extremos, código de colores, registros as-built digitales (PDF y CAD) y físicos. **Interactivo: decodificador de etiquetas.** Un campo donde el usuario escribe o elige una etiqueta de ejemplo y la web la descompone visualmente por segmentos:
- `05A-A12` → Piso 05 · Cuarto A · Panel A · Puerto 12
- `00M/05A-R2` → Cable de backbone del MDF al IDF-05A por la ruta 2
- `00M/05A-R2.03` → Hilo 3 de ese cable
- `TGB-05A` → Barra de tierra del IDF-05A
- `FS-B-05` → Sello cortafuego en el Shaft B, losa del piso 5
(Usa `00M` para el MDF de forma consistente en todo el sitio.)

**12. Mantenimiento y soporte**
Mantenimiento preventivo y correctivo, monitoreo con Zabbix o LibreNMS (alarmas por caída de enlace, consumo PoE y temperatura), respaldo diario de configuraciones, VPN SSL/IPsec con doble factor para soporte remoto, procedimiento de actualización de registros tras cada movimiento o cambio.

### 6.3 Cierre de la página
Bloque "¿Qué incluye una propuesta de Gruppe 6?" con iconos: memoria descriptiva con normas citadas, planos y láminas, cronograma con ruta crítica (4 cuadrillas de 3 técnicos, ≈ 14 puntos por día), desglose económico por partida, plan de certificación, garantía de 25 años y SLA de soporte. Botón "Solicita tu evaluación" → formulario de contacto de la landing.

---

## 7. Requisitos de calidad

- Lighthouse ≥ 90 en rendimiento y accesibilidad. Imágenes de láminas con carga diferida (`loading="lazy"`) y versiones comprimidas para miniaturas.
- Todos los componentes interactivos funcionan con teclado y con toque en móvil.
- Los datos de los interactivos viven en `src/data/*.ts`, tipados.
- Sin texto de relleno tipo "lorem ipsum", sin testimonios ni clientes ficticios, sin fotos de stock de personas.
- Al terminar, ejecuta `npm run build` y corrige cualquier error de tipos o de compilación. Incluye un `README.md` corto con cómo correr el proyecto.
