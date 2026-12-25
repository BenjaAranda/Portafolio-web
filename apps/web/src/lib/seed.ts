import type { Portfolio } from './model';
// Verified public repositories and user-supplied internship evidence. See docs/CONTENIDO-FUENTES.md.
export const seed: Portfolio = {
  settings: {
    name: 'Benjamín Aranda',
    email: 'benjamin.aranda.dev@gmail.com',
    linkedin: 'https://www.linkedin.com/in/benjaminarandadev/',
    github: 'https://github.com/BenjaAranda',
    cvEs: '/documents/cv-benjamin-aranda-2026-es.pdf',
    cvEn: '/documents/cv-benjamin-aranda-2026-en.pdf',
  },
  profile: {
    role: {
      es: 'Analista Programador',
      en: 'Programmer analyst',
    },
    headline: {
      es: 'Desarrollo Full Stack, automatización y análisis de datos.',
      en: 'Full-stack development, automation and data analysis.',
    },
    introduction: {
      es: 'Analista Programador titulado de Duoc UC, con experiencia práctica en desarrollo web Full Stack, automatización de procesos y pruebas de software. Trabajo con Java, Spring Boot, React, TypeScript, SQL y APIs REST.',
      en: 'Duoc UC graduate in software development with practical experience in full-stack web development, process automation and software testing. I work with Java, Spring Boot, React, TypeScript, SQL and REST APIs.',
    },
    bio: {
      es: 'Me interesa desarrollar soluciones claras y mantenibles, desde interfaces web y servicios backend hasta flujos automatizados. He trabajado en proyectos académicos y personales, además de experiencia práctica modelando procesos, validando datos y documentando resultados. Actualmente profundizo mis conocimientos en SQL, Excel, Power BI y análisis de datos.',
      en: 'I am interested in building clear, maintainable solutions, from web interfaces and backend services to automated workflows. My background includes academic and personal projects as well as practical experience modelling processes, validating data and documenting results. I am currently developing my skills in SQL, Excel, Power BI and data analysis.',
    },
    location: { es: 'Valparaíso, Chile', en: 'Valparaíso, Chile' },
    photo: {
      url: '/profile/benjamin-aranda.webp',
      alt: {
        es: 'Retrato de Benjamín Aranda con traje oscuro sobre fondo gris claro.',
        en: 'Portrait of Benjamín Aranda in a dark suit against a light grey background.',
      },
    },
  },
  projects: [
    {
      _id: 'becasfind',
      slug: 'becasfind',
      featured: true,
      title: { es: 'BecasFind', en: 'BecasFind' },
      category: { es: 'Proyecto de título', en: 'Capstone project' },
      year: '2026',
      summary: {
        es: 'Buscador público de becas para estudiar en Chile: reúne 781 becas del Estado, municipalidades, casas de estudio, empresas y fundaciones, con filtros, fichas con requisitos y plazos, y recomendaciones según el perfil del estudiante.',
        en: 'A public search engine for scholarships in Chile: 781 scholarships from the State, municipalities, higher education institutions, companies and foundations, with filters, listings with requirements and deadlines, and recommendations based on each student’s profile.',
      },
      problem: {
        es: 'Las becas para estudiar en Chile están repartidas entre el Mineduc, JUNAEB, cientos de municipalidades y cada universidad, instituto o centro de formación técnica. Cada fuente publica a su manera: algunas en una página, otras en un PDF o en una ordenanza, y muchas sin decir con claridad si la postulación sigue abierta.\n\nPara saber a qué puede postular, un estudiante tiene que revisar esos sitios uno por uno y comparar por su cuenta el tramo del Registro Social de Hogares, el promedio NEM, el puntaje PAES, la región y los plazos. El resultado es que se pierden oportunidades o se postula a beneficios que no corresponden.',
        en: 'Scholarships in Chile are scattered across the Ministry of Education, JUNAEB, hundreds of municipalities and every university, professional institute or technical training centre. Each source publishes in its own way: some on a web page, others in a PDF or a local ordinance, and many without stating clearly whether applications are still open.\n\nTo find out what they can apply for, students have to check those sites one by one and compare household income band (RSH), school grades (NEM), PAES score, region and deadlines on their own. Opportunities are missed, or people apply for funding that does not suit them.',
      },
      role: {
        es: 'BecasFind nació como proyecto de título en Duoc UC, en equipo con José Naour. Yo me encargué del backend, el frontend, la base de datos, la recopilación de becas y la importación masiva; José, de infraestructura, CI/CD y Docker.\n\nDespués de titularme seguí desarrollándolo: rediseñé la interfaz, reforcé la seguridad, amplié las pruebas automáticas, revisé el catálogo contra fuentes oficiales y llevé la plataforma a producción.',
        en: 'BecasFind started as a capstone project at Duoc UC, in a team with José Naour. I was responsible for the backend, frontend, database, scholarship collection and bulk import; José handled infrastructure, CI/CD and Docker.\n\nAfter graduating I kept developing it: I redesigned the interface, strengthened security, expanded the automated tests, reviewed the catalogue against official sources and took the platform to production.',
      },
      solution: {
        es: 'Búsqueda. El explorador es público y no pide cuenta. Entiende tildes, mayúsculas, plurales y siglas: «uc» encuentra la Universidad Católica, «usach» la Universidad de Santiago. Se filtra por región, categoría, institución y tipo de beca; las becas de una casa de estudios aparecen solo en las regiones donde tiene sede. Cada filtro ofrece solo las opciones que tienen resultados con los demás filtros elegidos. Hay vistas directas para postulaciones abiertas y para beneficios estatales y de JUNAEB, orden por relevancia, plazo o monto, y todo queda en la URL para compartir o volver a la misma búsqueda.\n\nFicha de cada beca. Muestra beneficio, monto, fechas, requisitos, documentos y un botón a la convocatoria oficial. El estado se calcula con la fecha de Chile: abierta, próxima, disponible todos los años, cerrada, con fechas por confirmar o en revisión. Si la fuente oficial no publica un dato, la ficha lo dice en vez de suponerlo.\n\nPerfil, recomendaciones y favoritos. Con una cuenta, el estudiante guarda su tramo RSH, NEM, región e institución. Las recomendaciones ponen primero las becas de su propia casa de estudios, después las estatales y las de su región, y dejan fuera las cerradas y las internas de otras instituciones. Un requisito que la beca no publica no la descarta.\n\nAdministración. Un panel con acceso por rol permite crear, editar y eliminar becas, gestionar usuarios e importar archivos CSV. Su dashboard muestra cuántas becas hay publicadas, en qué estado están, cuáles cierran pronto y qué datos les faltan, y cada cifra lleva a la lista ya filtrada. El listado indica si cada ficha se ve en el explorador, y en el teléfono el panel usa las mismas hojas de filtros que el sitio. La importación valida el archivo completo, detecta textos con codificación dañada y, si una fila falla, no guarda nada. Si dos personas editan la misma beca, la segunda recibe un aviso en lugar de sobrescribir el cambio.\n\nDatos. La recopilación inicial usa Python y Scrapy. De ahí salieron 568 becas candidatas, que se contrastaron con fuentes oficiales antes de decidir cuáles entraban al catálogo. Después sumé becas de universidades, institutos, municipalidades, empresas y fundaciones, uní las repetidas y reescribí los textos para que los entienda un estudiante. Las 82 fichas sin información suficiente salieron del explorador y quedan solo en el panel, con el motivo anotado, hasta completarlas. Los cambios se aplican por lotes documentados, con respaldo previo de la base.\n\nArquitectura. El frontend es una aplicación React 19 con TypeScript, Vite y Tailwind CSS, publicada en Vercel. Consume una API REST en Java 17 y Spring Boot, con Spring Data JPA y PostgreSQL 17, que corre en contenedores Docker sobre Oracle Cloud, detrás de Nginx con HTTPS.\n\nSeguridad. Las sesiones usan JWT y dejan de servir al cambiar la contraseña, que se guarda con BCrypt. El acceso y la recuperación por correo tienen límite de intentos, los enlaces de recuperación vencen a los 15 minutos y las becas se identifican con UUID públicos. CORS acepta solo orígenes exactos y los secretos viven fuera del repositorio.\n\nDiseño. La interfaz es azul y blanca, sobria y pensada para leer. En el teléfono, el menú queda fijo, la búsqueda se esconde al bajar y vuelve al subir, y los filtros se abren en un panel al alcance del pulgar, como en una tienda. Se cuida el contraste AA, el uso con teclado y la preferencia de reducir movimiento.',
        en: 'Search. The explorer is public and needs no account. It handles accents, capitals, plurals and abbreviations: "uc" finds Universidad Católica and "usach" finds Universidad de Santiago. Results can be filtered by region, category, institution and scholarship type; scholarships from a university or institute only appear in regions where it has a campus. Each filter only offers options that return results with the others already chosen. There are direct views for open applications and for national and JUNAEB benefits, sorting by relevance, deadline or amount, and everything lives in the URL so a search can be shared or resumed.\n\nScholarship pages. Each one shows the benefit, amount, dates, requirements, documents and a button to the official call. Status is worked out from the current date in Chile: open, upcoming, available every year, closed, dates to be confirmed or under review. When the official source does not publish a detail, the page says so instead of guessing.\n\nProfile, recommendations and favourites. With an account, students save their household income band, grades, region and institution. Recommendations put scholarships from their own institution first, then national and regional ones, and leave out closed scholarships and those internal to other institutions. A requirement the scholarship does not publish never rules it out.\n\nAdministration. A role-restricted panel lets administrators create, edit and delete scholarships, manage users and import CSV files. Its dashboard shows how many scholarships are published, their status, which ones close soon and what details are missing, and every figure opens the matching filtered list. The listing shows whether each scholarship is visible in the explorer, and on phones the panel uses the same filter sheets as the site. Imports validate the whole file, detect text with broken encoding and save nothing if any row fails. If two people edit the same scholarship, the second one gets a warning instead of overwriting the change.\n\nData. Initial collection uses Python and Scrapy. It produced 568 candidate scholarships, which were checked against official sources before deciding which ones entered the catalogue. I later added scholarships from universities, institutes, municipalities, companies and foundations, merged duplicates and rewrote the texts so students can follow them. The 82 listings without enough information were taken out of the explorer and stay in the panel only, with the reason noted, until they are completed. Changes are applied in documented batches, with a database backup taken first.\n\nArchitecture. The frontend is a React 19 application with TypeScript, Vite and Tailwind CSS, published on Vercel. It consumes a REST API built with Java 17 and Spring Boot, using Spring Data JPA and PostgreSQL 17, which runs in Docker containers on Oracle Cloud behind Nginx with HTTPS.\n\nSecurity. Sessions use JWT and stop working when the password changes; passwords are stored with BCrypt. Login and email recovery have attempt limits, recovery links expire after 15 minutes and scholarships are identified by public UUIDs. CORS only accepts exact origins and secrets live outside the repository.\n\nDesign. The interface is blue and white, restrained and built for reading. On phones, the menu stays pinned, search hides when scrolling down and returns when scrolling up, and filters open in a panel within thumb reach, like a store. AA contrast, keyboard use and the reduced-motion preference are all covered.',
      },
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Spring Boot',
        'Spring Security',
        'PostgreSQL',
        'Docker',
        'Playwright',
        'GitHub Actions',
        'Python',
        'Scrapy',
      ],
      repository: 'https://github.com/BenjaAranda/BecasFind',
      demo: 'https://becasfind.vercel.app',
      image: {
        url: '/projects/becasfind/inicio.webp',
        alt: {
          es: 'Inicio de BecasFind: buscador de becas, accesos rápidos a beneficios estatales y postulaciones abiertas, y botón para explorar sin cuenta.',
          en: 'BecasFind home page: scholarship search, shortcuts to national benefits and open applications, and a button to explore without an account.',
        },
      },
      gallery: [
        {
          url: '/projects/becasfind/catalogo.webp',
          alt: {
            es: 'Catálogo completo con 781 becas y el filtro de categoría abierto: universidades, institutos, municipalidades, organismos del Estado, empresas, fundaciones y centros de formación técnica.',
            en: 'Full catalogue of 781 scholarships with the category filter open: universities, institutes, municipalities, government bodies, companies, foundations and technical training centres.',
          },
        },
        {
          url: '/projects/becasfind/busqueda.webp',
          alt: {
            es: 'Búsqueda de «universidad católica»: 60 becas ordenadas por relevancia, con estado, institución, tipo y resumen del beneficio.',
            en: 'Search for "universidad católica": 60 scholarships sorted by relevance, with status, institution, type and a summary of the benefit.',
          },
        },
        {
          url: '/projects/becasfind/abiertas.webp',
          alt: {
            es: 'Vista de postulaciones abiertas y próximas, con la fecha de cierre y los días que quedan para postular.',
            en: 'Open and upcoming applications view, with closing dates and the days left to apply.',
          },
        },
        {
          url: '/projects/becasfind/detalle.webp',
          alt: {
            es: 'Ficha de la Beca Presidente de la República: beneficio, monto, fechas de postulación, requisitos y enlace a la convocatoria oficial.',
            en: 'Beca Presidente de la República page: benefit, amount, application dates, requirements and a link to the official call.',
          },
        },
        {
          url: '/projects/becasfind/movil.webp',
          alt: {
            es: 'BecasFind en el teléfono: inicio, explorador con buscador y filtros, panel de filtros y ficha de una beca.',
            en: 'BecasFind on a phone: home page, explorer with search and filters, filter panel and a scholarship page.',
          },
        },
        {
          url: '/projects/becasfind/recomendadas.webp',
          alt: {
            es: 'Recomendaciones según el RSH, NEM, región e institución de una cuenta de demostración, con las becas de su casa de estudios primero.',
            en: 'Recommendations based on the income band, grades, region and institution of a demo account, with its own institution’s scholarships first.',
          },
        },
        {
          url: '/projects/becasfind/perfil.webp',
          alt: {
            es: 'Perfil académico de una cuenta de demostración, con los datos que se usan para recomendar becas.',
            en: 'Academic profile of a demo account, with the details used to recommend scholarships.',
          },
        },
        {
          url: '/projects/becasfind/favoritos.webp',
          alt: {
            es: 'Becas favoritas guardadas en una cuenta de demostración para comparar condiciones y plazos.',
            en: 'Favourite scholarships saved in a demo account to compare conditions and deadlines.',
          },
        },
        {
          url: '/projects/becasfind/admin-dashboard.webp',
          alt: {
            es: 'Dashboard de administración en un entorno local: becas publicadas y no publicadas, estados, cierres por mes y próximas en cerrar.',
            en: 'Administration dashboard in a local environment: published and unpublished scholarships, statuses, closings per month and upcoming deadlines.',
          },
        },
        {
          url: '/projects/becasfind/admin-catalogo.webp',
          alt: {
            es: 'Gestión de becas en un entorno local, con filtros por estado, visibilidad, cierre, región, institución y datos que faltan.',
            en: 'Scholarship management in a local environment, with filters for status, visibility, closing date, region, institution and missing details.',
          },
        },
        {
          url: '/projects/becasfind/admin-beca.webp',
          alt: {
            es: 'Edición de una beca en el panel local: tipo, institución, cobertura, enlace oficial, fechas y descripciones.',
            en: 'Editing a scholarship in the local panel: type, institution, coverage, official link, dates and descriptions.',
          },
        },
      ],
      results: {
        es: 'La plataforma está publicada en becasfind.vercel.app y se puede usar gratis y sin cuenta. En diciembre de 2026 el catálogo reúne 781 becas de 322 instituciones, municipalidades, empresas y fundaciones, con cobertura en las 16 regiones.\n\nEl repositorio incluye 217 pruebas de backend con JUnit y 151 pruebas de navegador con Playwright, que se ejecutan en Chromium y Firefox. GitHub Actions corre la suite en cada pull request, repite las pruebas críticas sobre PostgreSQL 17 real y vigila el tamaño de los archivos, la velocidad de carga y el tiempo de respuesta de la búsqueda con 5.000 becas de prueba. El proyecto de título dejó además un plan de 67 casos de prueba con su matriz de trazabilidad.',
        en: 'The platform is live at becasfind.vercel.app and can be used for free without an account. As of December 2026 the catalogue holds 781 scholarships from 322 institutions, municipalities, companies and foundations, covering all 16 regions.\n\nThe repository includes 217 backend tests with JUnit and 151 browser tests with Playwright, run in both Chromium and Firefox. GitHub Actions runs the suite on every pull request, repeats the critical tests on a real PostgreSQL 17 database and monitors file size, loading speed and search response time with 5,000 test scholarships. The capstone also produced a plan of 67 test cases with its traceability matrix.',
      },
      lessons: {
        es: 'Lo más difícil no fue programar el buscador, sino que los datos fueran confiables. Aprendí a separar lo confirmado de lo desconocido y a mostrar esa diferencia, porque una fecha inventada puede costarle una beca a alguien.\n\nTambién aprendí lo que cambia al pasar de un proyecto académico a uno publicado: respaldos antes de cada cambio, migraciones controladas, límites de uso, pruebas que se parecen al entorno real y un plan para volver atrás.',
        en: 'The hardest part was not building the search but making the data trustworthy. I learned to separate what is confirmed from what is unknown and to show that difference, because an invented date can cost someone a scholarship.\n\nI also learned what changes when an academic project goes live: backups before every change, controlled migrations, usage limits, tests that resemble the real environment and a plan to roll back.',
      },
    },
    {
      _id: 'sivis',
      slug: 'sivis',
      featured: true,
      year: '2026',
      title: { es: 'SIVIS', en: 'SIVIS' },
      category: { es: 'Práctica profesional', en: 'Professional internship' },
      summary: {
        es: 'Sistema de control de visitas para condominios: el residente agenda, la visita recibe un pase QR por correo y portería registra el ingreso. MVP que diseñé y configuré en mi práctica profesional en MasterBase.',
        en: 'A visitor control system for residential buildings: residents book a visit, the visitor gets a QR pass by email and reception records the arrival. An MVP I designed and configured during my internship at MasterBase.',
      },
      problem: {
        es: 'En muchos edificios y condominios, el ingreso de visitas todavía depende de un libro en papel, una llamada por citófono y lo que el guardia alcance a verificar a simple vista.\n\nEso produce esperas en la entrada, registros difíciles de consultar después y riesgo de que alguien ingrese con datos de otra persona. Además, el residente no siempre se entera de quién llegó, y las visitas inesperadas y los paquetes se manejan aparte.',
        en: 'In many residential buildings, visitor access still depends on a paper logbook, an intercom call and whatever the guard can check at a glance.\n\nThat means queues at the entrance, records that are hard to look up later and the risk of someone entering with another person’s details. Residents do not always find out who arrived, and unexpected visitors and parcels are handled separately.',
      },
      role: {
        es: 'Fue mi proyecto final en MasterBase, dentro de una práctica remota de 360 horas entre el 30 de marzo y el 3 de junio de 2026. Me encargué del proyecto de principio a fin: identifiqué el problema, dibujé el diagrama de procesos, definí las bases de datos, configuré los portales, los formularios y las automatizaciones, y probé el flujo completo con datos de prueba.',
        en: 'This was my final project at MasterBase, part of a 360-hour remote internship between 30 March and 3 June 2026. I handled it from start to finish: I identified the problem, drew the process diagram, defined the databases, configured the portals, forms and automations, and tested the full flow with test data.',
      },
      solution: {
        es: 'Tres portales. Cada persona ve solo lo que necesita. El residente agenda visitas, revisa su listado y autoriza visitas frecuentes. Portería marca llegadas y salidas, registra visitas sorpresa y recibe o entrega paquetes. Administración consulta el historial y gestiona la lista negra.\n\nFlujo principal. El residente completa el formulario; un proceso guarda la visita como pendiente y envía el pase QR por correo. Al llegar, la visita muestra el código, el guardia revisa los datos y permite o deniega el acceso. El sistema actualiza el estado y avisa al residente que su visita ya ingresó.\n\nOtros casos. Las visitas frecuentes reciben un pase ilimitado. Si llega alguien sin registro, el sistema pide autorización al residente. Los paquetes también generan un aviso, y el proceso de ingreso consulta la lista negra.\n\nCómo está construido. Las pantallas se hicieron en SmartView y los datos se guardan en SmartData. Los procesos se definen en JSON, paso a paso: qué base consultar, qué registro crear o actualizar y qué correo enviar con una plantilla HTML.',
        en: 'Three portals. Each person sees only what they need. Residents book visits, check their list and authorise frequent visitors. Reception records arrivals and departures, registers unexpected visitors and receives or hands over parcels. Administration checks the history and manages the blocklist.\n\nMain flow. The resident fills in the form; a process stores the visit as pending and emails the QR pass. On arrival the visitor shows the code, and the guard reviews the details and allows or denies access. The system updates the status and tells the resident that their visitor has entered.\n\nOther cases. Frequent visitors receive an unlimited pass. If someone arrives without a booking, the system asks the resident for authorisation. Parcels also trigger a notice, and the arrival process checks the blocklist.\n\nHow it is built. The screens were made in SmartView and the data is stored in SmartData. Processes are defined in JSON, step by step: which database to query, which record to create or update, and which email to send using an HTML template.',
      },
      results: {
        es: 'El resultado es un MVP funcional con 3 portales, 16 vistas y formularios, y 9 procesos automáticos activos sobre una base maestra de visitas, una de residentes y una lista negra.\n\nProbé el recorrido completo: agendar, recibir el pase QR, registrar el ingreso y notificar al residente. Es una versión de práctica, no un sistema en uso en un condominio real. Las capturas usan datos de prueba, con el código QR, el RUT y el teléfono ocultos.',
        en: 'The result is a working MVP with 3 portals, 16 views and forms, and 9 active automated processes, built on a master visits database, a residents database and a blocklist.\n\nI tested the whole journey: booking, receiving the QR pass, recording the arrival and notifying the resident. It is an internship version, not a system in use at a real building. The screenshots use test data, with the QR code, ID number and phone number hidden.',
      },
      lessons: {
        es: 'Venía de programar todo a mano y pensaba que una plataforma no-code me iba a limitar. Aprendí que lo difícil sigue siendo lo mismo: entender la operación, ordenar los datos y decidir qué pasa en cada caso.\n\nTambién aprendí a pensar un sistema desde quienes lo usan. El residente, el guardia y el administrador participan en la misma visita, pero cada uno necesita ver y hacer cosas distintas.',
        en: 'I was used to coding everything by hand and thought a no-code platform would limit me. I learned that the hard part stays the same: understanding the operation, organising the data and deciding what happens in each case.\n\nI also learned to think about a system from the point of view of its users. The resident, the guard and the administrator all take part in the same visit, but each needs to see and do different things.',
      },
      technologies: ['MasterBase', 'SmartView', 'SmartData', 'No-Code/Low-Code', 'HTML', 'QR'],
      image: {
        url: '/projects/sivis/portada.webp',
        alt: {
          es: 'SIVIS, control de visitas: portal del residente para agendar visitas, ver el listado y registrar visitas frecuentes.',
          en: 'SIVIS, visitor control: resident portal to book visits, see the list and register frequent visitors.',
        },
      },
      gallery: [
        {
          url: '/projects/sivis/portales.webp',
          alt: {
            es: 'Los tres portales: residente, administración y recepción, cada uno con sus propias acciones.',
            en: 'The three portals: resident, administration and reception, each with its own actions.',
          },
        },
        {
          url: '/projects/sivis/pre-registro.webp',
          alt: {
            es: 'Paso 1. El residente registra a su invitado y recibe la confirmación de la visita agendada.',
            en: 'Step 1. The resident registers a guest and gets confirmation that the visit is booked.',
          },
        },
        {
          url: '/projects/sivis/automatizacion.webp',
          alt: {
            es: 'Paso 2. Fragmentos de dos procesos en JSON: guardar la visita como pendiente y consultar la lista negra al ingresar.',
            en: 'Step 2. Fragments of two JSON processes: storing the visit as pending and checking the blocklist on arrival.',
          },
        },
        {
          url: '/projects/sivis/pase-qr.webp',
          alt: {
            es: 'Paso 3. La visita recibe por correo su pase de acceso con un código QR, oculto en esta captura.',
            en: 'Step 3. The visitor receives an access pass by email with a QR code, hidden in this screenshot.',
          },
        },
        {
          url: '/projects/sivis/ingreso.webp',
          alt: {
            es: 'Paso 4. El guardia revisa los datos, permite o deniega el acceso y el ingreso queda registrado.',
            en: 'Step 4. The guard reviews the details, allows or denies access, and the arrival is recorded.',
          },
        },
        {
          url: '/projects/sivis/notificacion.webp',
          alt: {
            es: 'Paso 5. El residente recibe un correo cuando su visita ingresa, con las observaciones del guardia.',
            en: 'Step 5. The resident gets an email when the visitor enters, including the guard’s notes.',
          },
        },
        {
          url: '/projects/sivis/datos.webp',
          alt: {
            es: 'Procesos automáticos activos y bases de datos del proyecto en MasterBase.',
            en: 'The project’s active automated processes and databases in MasterBase.',
          },
        },
        {
          url: '/projects/sivis/diagrama.webp',
          alt: {
            es: 'Diagrama de procesos con el recorrido completo del residente, el guardia y el administrador.',
            en: 'Process diagram with the full journey of the resident, the guard and the administrator.',
          },
        },
      ],
    },
    {
      _id: 'levelup-react',
      slug: 'levelup-react',
      featured: true,
      title: { es: 'LevelUP React', en: 'LevelUP React' },
      category: { es: 'Proyecto académico', en: 'Academic project' },
      summary: {
        es: 'E-commerce gamer full stack con catálogo, carrito, autenticación, rutas protegidas y panel de administración.',
        en: 'Full-stack gaming e-commerce with a catalogue, cart, authentication, protected routes and an administration panel.',
      },
      problem: {
        es: 'Migrar una tienda construida en HTML a una aplicación React con componentes reutilizables y navegación entre páginas.',
        en: 'Migrating an HTML store to a React application with reusable components and page navigation.',
      },
      role: {
        es: 'Proyecto académico de desarrollo Full Stack alojado en mi GitHub. El repositorio reúne la migración a React y Vite, las vistas de la tienda y pruebas automatizadas.',
        en: 'Academic full-stack development project hosted on my GitHub. The repository contains the React and Vite migration, store views and automated tests.',
      },
      solution: {
        es: 'Componentes React con React Router y React-Bootstrap, contextos para autenticación y carrito, y cliente Axios. El backend complementario usa Java 21, Spring Boot 3.4, controladores REST bajo /api/v1, Spring Data JPA/Hibernate, PostgreSQL y autenticación stateless con JWT. La interfaz incorpora búsqueda, filtros, control de stock, checkout y CRUD de productos, categorías, usuarios y órdenes.',
        en: 'React components with React Router and React-Bootstrap, authentication and cart contexts, and an Axios client. The companion backend uses Java 21, Spring Boot 3.4, REST controllers under /api/v1, Spring Data JPA/Hibernate, PostgreSQL and stateless JWT authentication. The interface includes search, filters, stock control, checkout and CRUD flows for products, categories, users and orders.',
      },
      results: {
        es: 'El código incluye pruebas de autenticación, rutas protegidas, carrito, checkout y componentes. Las capturas muestran el frontend, el panel administrativo y la documentación OpenAPI en entornos locales; no implican una tienda publicada ni validan pagos reales.',
        en: 'The code includes tests for authentication, protected routes, cart, checkout and components. The screenshots show the frontend, administration panel and OpenAPI documentation in local environments; they do not imply a live store or validate real payments.',
      },
      technologies: ['React', 'JavaScript', 'Vite', 'Bootstrap', 'Axios', 'Vitest', 'Spring Boot'],
      repository: 'https://github.com/BenjaAranda/LevelUP-react',
      image: {
        url: '/projects/levelup-react/inicio.webp',
        alt: {
          es: 'Inicio de LevelUP React con su portada gamer y categorías, capturado en un entorno local sin backend.',
          en: 'LevelUP React home page with its gaming banner and categories, captured locally without the backend.',
        },
      },
      gallery: [
        {
          url: '/projects/levelup-react/catalogo.webp',
          alt: {
            es: 'Catálogo local de LevelUP React con búsqueda, filtros de categoría y precio, stock y acciones de carrito.',
            en: 'Local LevelUP React catalogue with search, category and price filters, stock and cart actions.',
          },
        },
        {
          url: '/projects/levelup-react/administracion.webp',
          alt: {
            es: 'Panel de administración con gestión de productos, categorías, usuarios, órdenes y stock crítico.',
            en: 'Administration panel covering products, categories, users, orders and low-stock management.',
          },
        },
        {
          url: '/projects/levelup-react/api-openapi.webp',
          alt: {
            es: 'Documentación OpenAPI local del backend Spring Boot con endpoints versionados de ventas, productos y autenticación.',
            en: 'Local OpenAPI documentation for the Spring Boot backend, showing versioned sales, product and authentication endpoints.',
          },
        },
      ],
    },
    {
      _id: 'levelup-mobile',
      slug: 'levelup-mobile',
      featured: false,
      year: '2025',
      title: { es: 'LevelUP Móvil', en: 'LevelUP Mobile' },
      category: { es: 'Aplicación Android · Equipo', en: 'Android app · Team project' },
      summary: {
        es: 'Versión Android de LevelUP Gamer con arquitectura MVVM, catálogo, carrito, cuenta, Room e integraciones nativas.',
        en: 'Android version of LevelUP Gamer with MVVM architecture, a catalogue, cart, account, Room and native integrations.',
      },
      problem: {
        es: 'Llevar la tienda LevelUP a una experiencia móvil con pantallas y almacenamiento propios de Android.',
        en: 'Bringing the LevelUP store to a mobile experience with Android-native screens and storage.',
      },
      role: {
        es: 'Proyecto académico en equipo con Joaquín Robles y Martín Tobar, según el README. El repositorio no desglosa la autoría individual de cada pantalla.',
        en: 'Academic team project with Joaquín Robles and Martín Tobar, according to the README. The repository does not break down individual screen ownership.',
      },
      solution: {
        es: 'App Kotlin con Jetpack Compose y Material 3 organizada con MVVM. Navigation Compose conecta catálogo, filtros por categoría y precio, carrito con descuento Duoc, registro, cuenta y checkout. Room estructura entidades, DAO y base local; Retrofit/OkHttp consulta una API Flask separada. También integra soporte por WhatsApp y calendario para eventos del blog.',
        en: 'Kotlin app using Jetpack Compose and Material 3, organized with MVVM. Navigation Compose connects the catalogue, category and price filters, a cart with a Duoc discount, registration, account and checkout. Room structures entities, DAOs and the local database; Retrofit/OkHttp calls a separate Flask API. It also integrates WhatsApp support and calendar events from the blog.',
      },
      results: {
        es: 'Las capturas aportadas muestran la portada, el filtrado de productos y el carrito en Android. En mi verificación independiente compilé e instalé el APK, pero la API local configurada en localhost:5000 no estuvo disponible; por eso no afirmo una compra o autenticación validada de extremo a extremo.',
        en: 'The supplied screenshots show the Android home screen, product filtering and cart. In my independent review I built and installed the APK, but the local API configured at localhost:5000 was unavailable, so I do not claim end-to-end purchase or authentication validation.',
      },
      technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Retrofit', 'Flask'],
      repository: 'https://github.com/BenjaAranda/AplicacionesMoviles',
      image: {
        url: '/projects/levelup-mobile/inicio.webp',
        alt: {
          es: 'Portada de LevelUP Móvil ejecutada en un emulador Android; se ven el banner, la navegación y la sección de productos sin datos de la API local.',
          en: 'LevelUP Mobile home screen running in an Android emulator, showing the banner, navigation and product section without data from the local API.',
        },
      },
      gallery: [
        {
          url: '/projects/levelup-mobile/filtros.webp',
          alt: {
            es: 'Pantalla Android de productos con buscador, filtros de orden, categoría y precio, y navegación inferior.',
            en: 'Android product screen with search, order, category and price filters, plus bottom navigation.',
          },
        },
        {
          url: '/projects/levelup-mobile/carrito.webp',
          alt: {
            es: 'Carrito de LevelUP Móvil con cantidades, precio unitario, subtotal y eliminación de productos.',
            en: 'LevelUP Mobile cart with quantities, unit price, subtotal and product removal.',
          },
        },
      ],
    },
    {
      _id: 'casos-prueba',
      slug: 'casos-prueba',
      featured: true,
      year: '2025',
      title: { es: 'CasosPrueba', en: 'CasosPrueba' },
      category: { es: 'Automatización QA · Equipo', en: 'QA automation · Team project' },
      summary: {
        es: 'Suite de escenarios BDD para probar autenticación, búsqueda, formularios y transferencias en Altoro Mutual.',
        en: 'BDD scenario suite covering authentication, search, forms and transfers in Altoro Mutual.',
      },
      problem: {
        es: 'Comprobar flujos funcionales de un sitio bancario de demostración con casos repetibles y datos de prueba.',
        en: 'Checking functional flows of a demo banking site with repeatable cases and test data.',
      },
      role: {
        es: 'Proyecto académico junto a Joaquín Robles. La presentación indica ambos integrantes y GitHub registra contribuciones de mi cuenta al repositorio de Joaquín; no atribuyo la suite completa a una sola persona.',
        en: 'Academic project with Joaquín Robles. The presentation names both members and GitHub records contributions from my account to Joaquín’s repository; I do not claim sole authorship of the suite.',
      },
      solution: {
        es: 'Escenarios Gherkin ejecutados con Java 17, Cucumber, Selenium WebDriver y Maven. Apache POI lee usuarios, cuentas y montos desde Excel para pruebas data-driven; hooks adjuntan capturas en pasos críticos y fallos, y Masterthought genera el reporte HTML. La suite incorporó esperas explícitas y manejo defensivo de alertas para reducir fallos intermitentes.',
        en: 'Gherkin scenarios run with Java 17, Cucumber, Selenium WebDriver and Maven. Apache POI reads users, accounts and amounts from Excel for data-driven tests; hooks attach screenshots at critical steps and on failure, while Masterthought generates the HTML report. The suite added explicit waits and defensive alert handling to reduce intermittent failures.',
      },
      results: {
        es: 'Ejecuté la suite en un navegador sin ventanas visibles: 18 escenarios y 152 pasos aprobados en el sitio de demostración. La captura muestra el reporte generado en esta revisión. Para la prueba local fue necesario aceptar el certificado HTTPS no confiable de la demo; el cambio quedó solo en la copia de investigación.',
        en: 'I ran the suite in a headless browser: 18 scenarios and 152 steps passed on the demo site. The screenshot shows the report generated during this review. The local run required accepting the demo site’s untrusted HTTPS certificate; that change remained only in the research copy.',
      },
      technologies: ['Java', 'Selenium', 'Cucumber', 'Maven', 'JUnit', 'Apache POI'],
      repository: 'https://github.com/Joaquin-Dev369/CasosPrueba',
      image: {
        url: '/projects/casos-prueba/reporte.webp',
        alt: {
          es: 'Reporte HTML generado tras ejecutar CasosPrueba localmente: 18 escenarios y 152 pasos aprobados.',
          en: 'HTML report generated after running CasosPrueba locally: 18 scenarios and 152 steps passed.',
        },
      },
      gallery: [
        {
          url: '/projects/casos-prueba/altoro-demo.webp',
          alt: {
            es: 'Sitio bancario Altoro Mutual, identificado explícitamente como demostración, usado como objetivo de la suite automatizada.',
            en: 'Altoro Mutual banking site, explicitly labelled as a demo, used as the target for the automated suite.',
          },
        },
        {
          url: '/projects/casos-prueba/traceability.webp',
          alt: {
            es: 'Matriz que vincula requerimientos, funcionalidades y escenarios de prueba automatizados.',
            en: 'Traceability matrix linking requirements, features and automated test scenarios.',
          },
        },
        {
          url: '/projects/casos-prueba/quality-metrics.webp',
          alt: {
            es: 'Resumen de métricas de la ejecución documentada para login, transferencias, búsqueda, feedback y cierre de sesión.',
            en: 'Quality metrics summary for the documented login, transfer, search, feedback and logout execution.',
          },
        },
      ],
    },
    {
      _id: 'departamento-t7',
      slug: 'departamento-t7',
      featured: false,
      year: '2026',
      title: { es: 'Departamento T7', en: 'Departamento T7' },
      category: { es: 'Simulación 3D', en: '3D simulation' },
      summary: {
        es: 'Simulador de un departamento amueblado con vistas de inspección y recorrido interactivo.',
        en: 'Furnished apartment simulator with inspection views and an interactive walkthrough.',
      },
      problem: {
        es: 'Traducir planos y medidas del departamento Tipo T7 a un modelo tridimensional que permita revisar la distribución y recorrer los espacios.',
        en: 'Translating plans and measurements of the T7 apartment into a three-dimensional model for inspecting its layout and walking through the rooms.',
      },
      role: {
        es: 'Proyecto independiente. Organicé las referencias y medidas, construí el modelo en Blender y desarrollé el simulador web y su versión en Unreal.',
        en: 'Independent project. I organized the references and measurements, built the model in Blender, and developed the web simulator and its Unreal version.',
      },
      solution: {
        es: 'Modelo GLB exportado desde Blender. La web utiliza React Three Fiber y Three.js para las vistas isométrica y de planta; Rapier gestiona las colisiones del recorrido. Incluye puertas y armarios interactivos. El repositorio conserva también el proyecto Unreal.',
        en: 'GLB model exported from Blender. The web app uses React Three Fiber and Three.js for isometric and floor-plan views; Rapier handles walkthrough collisions. Doors and wardrobes are interactive. The repository also contains the Unreal project.',
      },
      results: {
        es: 'Ejecuté el simulador web desde el repositorio y tomé una nueva captura de su vista exterior; la imagen principal fue proporcionada por el propietario. La publicación actual requiere acceso privado del propietario; el enlace público lleva al código, no a una demo abierta.',
        en: 'I ran the web simulator from the repository and captured a new exterior view; the main image was supplied by the owner. The current deployment requires private owner access; the public link leads to the code, not an open demo.',
      },
      lessons: {
        es: 'Mantener las medidas, el modelo, las colisiones y las vistas sincronizadas desde una misma fuente, y documentar los supuestos donde la referencia no aporta cotas.',
        en: 'Keeping measurements, model, collisions and views synchronized from one source, and documenting assumptions where the reference lacks dimensions.',
      },
      technologies: [
        'Blender',
        'Unreal Engine',
        'React',
        'Three.js',
        'React Three Fiber',
        'Rapier',
        'Vinext',
      ],
      repository: 'https://github.com/BenjaAranda/DepartamentoT7',
      image: {
        url: '/projects/departamento-t7/inspeccion.webp',
        alt: {
          es: 'Simulador Departamento T7: vista isométrica del departamento amueblado con tres dormitorios, baño y logia.',
          en: 'Departamento T7 simulator: isometric view of the furnished apartment with three bedrooms, a bathroom and laundry area.',
        },
      },
      gallery: [
        {
          url: '/projects/departamento-t7/exterior.webp',
          alt: {
            es: 'Vista exterior isométrica de Departamento T7, capturada tras ejecutar localmente el simulador web.',
            en: 'Isometric exterior view of Departamento T7, captured from the locally running web simulator.',
          },
        },
        {
          url: '/projects/departamento-t7/referencia-plano.webp',
          alt: {
            es: 'Referencia isométrica entregada para modelar la distribución, terminaciones y equipamiento del departamento T7.',
            en: 'Supplied isometric reference used to model the T7 apartment layout, finishes and fixtures.',
          },
        },
      ],
    },
    {
      _id: 'portafolio-web',
      slug: 'portafolio-web',
      featured: false,
      year: '2026',
      title: { es: 'Portafolio Web', en: 'Web Portfolio' },
      category: { es: 'Proyecto personal', en: 'Personal project' },
      summary: {
        es: 'Este mismo sitio: portafolio bilingüe con Next.js y Sanity, modo claro y oscuro, fichas de proyectos, certificaciones verificables, pruebas automáticas y despliegue continuo en Vercel.',
        en: 'This very site: a bilingual Next.js and Sanity portfolio with light and dark modes, project case studies, verifiable certifications, automated tests and continuous deployment on Vercel.',
      },
      problem: {
        es: 'Tenía proyectos de web, Android, automatización, pruebas y 3D repartidos entre repositorios, carpetas y certificados en PDF. Un reclutador no tenía un lugar único donde ver qué construí, con qué tecnologías y cómo comprobarlo.\n\nNecesitaba un sitio rápido, en español e inglés, que se viera bien en teléfono y escritorio, que fuera accesible y que yo pudiera actualizar sin tocar código cada vez que termino un curso o un proyecto.',
        en: 'My web, Android, automation, testing and 3D projects were scattered across repositories, folders and PDF certificates. A recruiter had no single place to see what I built, with which technologies and how to verify it.\n\nI needed a fast site in Spanish and English that works well on phones and desktops, is accessible, and that I can update without touching code every time I finish a course or a project.',
      },
      role: {
        es: 'Proyecto personal de principio a fin: definí el contenido y la estructura, diseñé la interfaz y el logo «b.», programé el frontend y el modelo de datos, configuré Sanity, Vercel y GitHub Actions, y escribí las pruebas. Cada cambio pasa por un pull request que reviso y apruebo antes de publicarlo.',
        en: 'A personal project end to end: I defined the content and structure, designed the interface and the "b." logo, built the frontend and the data model, set up Sanity, Vercel and GitHub Actions, and wrote the tests. Every change goes through a pull request that I review and approve before publishing it.',
      },
      solution: {
        es: 'Arquitectura. Monorepo con dos aplicaciones: apps/web (Next.js App Router, React 19 y TypeScript) y apps/studio (Sanity Studio). La web usa Server Components para casi todo y solo hidrata en el cliente lo interactivo: menú, cambio de tema, transiciones, carruseles móviles, visor de certificados y formulario de contacto.\n\nContenido. Perfil, proyectos, formación, certificaciones y stack viven en Sanity. Una única consulta GROQ trae todo, se cachea una hora y un webhook firmado invalida la caché al publicar, así que un cambio en el CMS aparece sin volver a desplegar. Los datos se validan con un esquema tipado; si el CMS falla, el sitio muestra el error en vez de mezclar contenido de ejemplo. Los scripts del Studio importan contenido y suben imágenes y PDF.\n\nIdiomas. Rutas /es y /en con secciones traducidas (/es/proyectos, /en/projects), metadata, sitemap y enlaces alternos por idioma. Al cambiar de idioma hay un fundido suave que conserva el tema elegido.\n\nDiseño. Sistema propio de tokens CSS con modo claro (acento azul) y oscuro (acento amarillo), guardado en el navegador y aplicado antes de pintar para evitar destellos. Tipografías autoalojadas (Bricolage Grotesque, DM Sans e Instrument Serif), fondo de red de nodos dibujado en canvas entre Proyectos y Stack, fotografías en escala de grises, transiciones de página con GSAP y respeto por «reducir movimiento».\n\nSecciones. Perfil con CV descargable; proyectos con fichas de caso, galería y enlaces a GitHub y a la demo; formación y experiencia con logos; certificaciones con emisor, fechas, ID de la credencial, enlace de verificación y visor del certificado; stack por grupos con iconos de cada tecnología; contacto con formulario (Formspree) y correo copiable. En teléfono, proyectos y certificaciones son carruseles deslizables.\n\nCalidad y seguridad. Cabeceras de seguridad y Content Security Policy, sin tokens de escritura en el frontend, imágenes solo desde orígenes permitidos. GitHub Actions ejecuta en cada push auditoría de dependencias, typecheck, ESLint, pruebas unitarias, build de producción y pruebas end-to-end con Playwright y axe (accesibilidad WCAG 2.1 AA). Vercel publica una vista previa por cada pull request y despliega producción al fusionar.',
        en: 'Architecture. A monorepo with two apps: apps/web (Next.js App Router, React 19 and TypeScript) and apps/studio (Sanity Studio). The site renders almost everything as Server Components and hydrates only what is interactive: menu, theme switch, transitions, mobile carousels, certificate viewer and contact form.\n\nContent. Profile, projects, education, certifications and stack live in Sanity. A single GROQ query loads everything, is cached for an hour, and a signed webhook invalidates the cache on publish, so CMS changes go live without redeploying. Data is validated against a typed schema; if the CMS fails, the site shows the error instead of mixing in sample content. Studio scripts import content and upload images and PDFs.\n\nLanguages. /es and /en routes with translated sections (/es/proyectos, /en/projects), metadata, sitemap and alternate links per language. Switching language plays a soft cross-fade and keeps the chosen theme.\n\nDesign. A custom CSS token system with a light mode (blue accent) and a dark mode (yellow accent), stored in the browser and applied before paint to avoid flashes. Self-hosted fonts (Bricolage Grotesque, DM Sans and Instrument Serif), a node-network background drawn on canvas behind Projects to Stack, grayscale photos, GSAP page transitions and support for reduced motion.\n\nSections. Profile with a downloadable CV; projects with case studies, galleries and links to GitHub and the live demo; education and experience with logos; certifications with issuer, dates, credential ID, verification link and certificate viewer; stack grouped with an icon for each technology; contact with a form (Formspree) and a copyable email. On phones, projects and certifications become swipeable carousels.\n\nQuality and security. Security headers and a Content Security Policy, no write tokens in the frontend, images only from allowed origins. On every push GitHub Actions runs a dependency audit, typecheck, ESLint, unit tests, a production build and end-to-end tests with Playwright and axe (WCAG 2.1 AA accessibility). Vercel publishes a preview for every pull request and deploys production on merge.',
      },
      results: {
        es: 'El sitio está publicado en benjamin-aranda.vercel.app con siete casos de estudio, trece certificaciones y el stack completo en ambos idiomas, todo editable desde Sanity.\n\nCada cambio pasa por un pull request con vista previa en Vercel y una batería de pruebas automáticas (pruebas unitarias del modelo y del webhook, y pruebas end-to-end de navegación, diseño responsivo, tema y accesibilidad) antes de llegar a producción.',
        en: 'The site is live at benjamin-aranda.vercel.app with seven case studies, thirteen certifications and the full stack in both languages, all editable from Sanity.\n\nEvery change goes through a pull request with a Vercel preview and an automated test suite (unit tests for the data model and webhook, and end-to-end tests for navigation, responsive layout, theme and accessibility) before it reaches production.',
      },
      lessons: {
        es: 'Separar contenido y código con un CMS hace que mantener el portafolio sea cuestión de minutos. Probar la interfaz real con Playwright y axe atrapó regresiones de diseño y accesibilidad que no habría visto a mano, y detalles como aplicar el tema antes del primer pintado o conservarlo al cambiar de idioma son los que hacen que un sitio se sienta cuidado.',
        en: 'Separating content from code with a CMS turns portfolio maintenance into minutes. Testing the real interface with Playwright and axe caught design and accessibility regressions I would have missed by hand, and details such as applying the theme before the first paint or keeping it across language switches are what make a site feel polished.',
      },
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'CSS',
        'Sanity',
        'GSAP',
        'Playwright',
        'GitHub Actions',
        'Vercel',
      ],
      repository: 'https://github.com/BenjaAranda/Portafolio-web',
      demo: 'https://benjamin-aranda.vercel.app',
      image: {
        url: '/projects/portafolio-web/inicio-claro.webp',
        alt: {
          es: 'Inicio del portafolio en modo claro: presentación, especialidad «Analista Programador», accesos a proyectos y CV, y tarjeta «Sobre mí».',
          en: 'Portfolio home in light mode: introduction, "Programmer analyst" specialty, links to projects and CV, and the "About me" card.',
        },
      },
      gallery: [
        {
          url: '/projects/portafolio-web/inicio-oscuro.webp',
          alt: {
            es: 'El mismo inicio en modo oscuro, con acento amarillo y la fotografía de código en escala de grises de fondo.',
            en: 'The same home page in dark mode, with the yellow accent and the grayscale code photo in the background.',
          },
        },
        {
          url: '/projects/portafolio-web/proyectos-oscuro.webp',
          alt: {
            es: 'Sección de proyectos en modo oscuro sobre la red de nodos dibujada en canvas, con tarjetas, tecnologías y enlaces «Ver en GitHub».',
            en: 'Projects section in dark mode over the canvas node network, with cards, technologies and "View on GitHub" links.',
          },
        },
        {
          url: '/projects/portafolio-web/certificaciones-claro.webp',
          alt: {
            es: 'Certificaciones destacadas con logo del emisor, descripción, fechas, ID de la credencial y botones para verificar o abrir el certificado.',
            en: 'Featured certifications with issuer logo, description, dates, credential ID and buttons to verify or open the certificate.',
          },
        },
        {
          url: '/projects/portafolio-web/capacidades-oscuro.webp',
          alt: {
            es: 'Stack técnico agrupado por área, con el icono de cada tecnología, en modo oscuro.',
            en: 'Technical stack grouped by area, with an icon for each technology, in dark mode.',
          },
        },
        {
          url: '/projects/portafolio-web/caso-claro.webp',
          alt: {
            es: 'Ficha de un caso de estudio: categoría, tecnologías, enlaces a GitHub y captura principal del proyecto.',
            en: 'A case study page: category, technologies, GitHub link and the project’s main screenshot.',
          },
        },
        {
          url: '/projects/portafolio-web/movil.webp',
          alt: {
            es: 'Tres vistas en teléfono: inicio en modo claro, carrusel de proyectos en modo oscuro y carrusel de certificaciones.',
            en: 'Three phone views: home in light mode, projects carousel in dark mode and certifications carousel.',
          },
        },
        {
          url: '/projects/portafolio-web/contacto-claro.webp',
          alt: {
            es: 'Sección de contacto con formulario, correo copiable y enlaces a LinkedIn y GitHub.',
            en: 'Contact section with a form, a copyable email and links to LinkedIn and GitHub.',
          },
        },
      ],
    },
  ],
  skills: [
    {
      _id: 'frontend',
      title: { es: 'Frontend', en: 'Frontend' },
      description: {
        es: 'Interfaces web, componentes, formularios y navegación.',
        en: 'Web interfaces, components, forms and navigation.',
      },
      technologies: [
        'React',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Bootstrap',
        'Tailwind CSS',
        'React Router',
      ],
    },
    {
      _id: 'backend',
      title: { es: 'Backend', en: 'Backend' },
      description: {
        es: 'APIs REST, autenticación y persistencia en proyectos web y móvil.',
        en: 'REST APIs, authentication and persistence across web and mobile projects.',
      },
      technologies: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA',
        'Python',
        'Flask',
        'APIs REST',
      ],
    },
    {
      _id: 'mobile',
      title: { es: 'Desarrollo móvil', en: 'Mobile development' },
      description: {
        es: 'Interfaces móviles, navegación, persistencia local y consumo de APIs.',
        en: 'Mobile interfaces, navigation, local persistence and API consumption.',
      },
      technologies: [
        'Kotlin',
        'Jetpack Compose',
        'Material 3',
        'Navigation Compose',
        'Room',
        'Retrofit',
      ],
    },
    {
      _id: 'data',
      title: { es: 'Datos', en: 'Data' },
      description: {
        es: 'Modelamiento relacional, consultas, análisis y visualización de datos.',
        en: 'Relational modelling, queries, data analysis and visualization.',
      },
      technologies: ['PostgreSQL', 'SQL', 'Excel', 'CSV', 'Power BI', 'Data analysis'],
    },
    {
      _id: 'automation',
      title: { es: 'Automatización', en: 'Automation' },
      description: {
        es: 'Scripts, extracción web de datos, pipelines de CI y flujos con formularios y notificaciones.',
        en: 'Scripts, web data extraction, CI pipelines and workflows with forms and notifications.',
      },
      technologies: ['Python', 'Scrapy', 'GitHub Actions', 'SmartView', 'SmartData'],
    },
    {
      _id: 'testing',
      title: { es: 'Pruebas de software', en: 'Software testing' },
      description: {
        es: 'Pruebas E2E, escenarios BDD, pruebas unitarias y de componentes, y datos de prueba desde Excel.',
        en: 'End-to-end tests, BDD scenarios, unit and component tests, and test data from Excel.',
      },
      technologies: [
        'Playwright',
        'Selenium',
        'Cucumber',
        'JUnit',
        'Vitest',
        'Testing Library',
        'Apache POI',
        'Maven',
      ],
    },
    {
      _id: 'ai',
      title: { es: 'AI - LLM', en: 'AI - LLM' },
      description: {
        es: 'Agentes de desarrollo con IA y conexión de herramientas mediante Model Context Protocol.',
        en: 'AI coding agents and tool connections through the Model Context Protocol.',
      },
      technologies: ['Claude Code', 'MCP', 'Codex', 'OpenCode'],
    },
    {
      _id: 'tools',
      title: { es: 'Herramientas y metodología', en: 'Tools and methodology' },
      description: {
        es: 'Control de versiones, terminal, empaquetado y trabajo colaborativo.',
        en: 'Version control, terminal, bundling and collaborative work.',
      },
      technologies: ['Git', 'GitHub', 'Vite', 'Warp', 'Scrum'],
    },
    {
      _id: 'learning',
      title: { es: 'En aprendizaje', en: 'Currently learning' },
      description: {
        es: 'Profundizando en Power BI para modelos de datos y dashboards.',
        en: 'Going deeper into Power BI for data models and dashboards.',
      },
      technologies: ['Power BI'],
      learning: true,
    },
  ],
  experience: [
    {
      _id: 'masterbase-practica',
      organization: 'MasterBase',
      title: { es: 'Flex Partner · Automatización', en: 'Flex Partner · Automation' },
      period: { es: 'Mar. – jul. 2026', en: 'Mar – Jul 2026' },
      description: {
        es: 'Diseño y configuración de soluciones con SmartView y SmartData. Desarrollo del MVP SIVIS, modelamiento de flujos y documentación técnica, en modalidad remota.',
        en: 'Solution design and configuration with SmartView and SmartData. Development of the SIVIS MVP, workflow modelling and technical documentation, working remotely.',
      },
    },
    {
      _id: 'walmart',
      organization: 'Walmart Chile',
      title: { es: 'Bodeguero', en: 'Warehouse assistant' },
      period: { es: 'Ene. – mar. 2026', en: 'Jan – Mar 2026' },
      description: {
        es: 'Control de inventarios mediante sistemas internos, registro en RC, recepción de camiones y control de productos. Contrato temporal en la Región de Valparaíso.',
        en: 'Inventory control using internal systems, RC records, truck reception and product checks. Temporary position in the Valparaíso Region.',
      },
    },
    {
      _id: 'turbus',
      organization: 'Turbus',
      title: { es: 'Cajero y atención al cliente', en: 'Cashier and customer service' },
      period: { es: 'Nov. 2025 – ene. 2026', en: 'Nov 2025 – Jan 2026' },
      description: {
        es: 'Venta de pasajes, devoluciones, atención en oficina, revisión de alcotest y registro de planillas.',
        en: 'Ticket sales, refunds, office customer service, breathalyzer checks and spreadsheet records.',
      },
    },
    {
      _id: 'gemma',
      organization: 'Sociedad Gemma 2 SpA',
      title: {
        es: 'Atención al cliente y apoyo operativo',
        en: 'Customer service and operations support',
      },
      period: { es: 'Dic. 2022 – mar. 2023', en: 'Dec 2022 – Mar 2023' },
      description: {
        es: 'Atención al público, toma de órdenes, resolución de incidencias en caja, reposición y apoyo en cocina. Algarrobo, Región de Valparaíso.',
        en: 'Customer service, order taking, till issue resolution, restocking and kitchen support. Algarrobo, Valparaíso Region.',
      },
    },
  ],
  education: [
    {
      _id: 'duoc',
      organization: 'Duoc UC',
      title: { es: 'Analista Programador', en: 'Analista Programador' },
      period: { es: 'Feb. 2024 – jul. 2026 · Titulado', en: 'Feb 2024 – Jul 2026 · Graduated' },
      description: {
        es: 'Sede Valparaíso. Nota publicada en LinkedIn: 6,1. Formación en requerimientos, arquitectura de software, desarrollo Full Stack, bases de datos, cloud, calidad y pruebas de software.',
        en: 'Valparaíso campus. Grade listed on LinkedIn: 6.1. Training in requirements, software architecture, full-stack development, databases, cloud, quality and software testing.',
      },
    },
  ],
  certifications: [
    {
      _id: 'santander-power-bi',
      title: 'Power BI',
      description: {
        es: 'Conexión y limpieza de datos, modelado y creación de reportes y dashboards interactivos en Power BI.',
        en: 'Connecting and cleaning data, modelling and building interactive reports and dashboards in Power BI.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-11-28',
      credentialId: 'OA-2026-1128003704910',
      file: '/credentials/santander-power-bi.pdf',
    },
    {
      _id: 'ibm-data-analyst-career-preparation',
      title: 'Data Analyst: Career Preparation',
      description: {
        es: 'Preparación para el rol de analista de datos: el proceso de análisis, sus herramientas y cómo presentar hallazgos.',
        en: 'Preparation for the data analyst role: the analysis process, its tools and how to present findings.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-11-12',
      credentialId: 'e20056f3-c3b3-416f-b6be-e798f8a13b8f',
      url: 'https://cognitiveclass.ai/certificates/e20056f3-c3b3-416f-b6be-e798f8a13b8f',
      file: '/credentials/data-analyst-career-preparation.pdf',
    },
    {
      _id: 'ibm-python-data-science',
      title: 'Python 101 for Data Science',
      description: {
        es: 'Fundamentos de Python para ciencia de datos: tipos, estructuras, funciones y trabajo con datos en pandas y NumPy.',
        en: 'Python fundamentals for data science: types, structures, functions and working with data in pandas and NumPy.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-10-23',
      credentialId: '78e638919e3645a68e24f78d1bc3c684',
      url: 'https://courses.cognitiveclass.ai/certificates/78e638919e3645a68e24f78d1bc3c684',
      file: '/credentials/python-101-for-data-science.pdf',
    },
    {
      _id: 'ibm-sql-relational-databases',
      title: 'SQL and Relational Databases 101',
      description: {
        es: 'Bases de datos relacionales y consultas SQL: creación de tablas, filtros, funciones y uniones entre tablas.',
        en: 'Relational databases and SQL queries: creating tables, filtering, functions and joins.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-09',
      credentialId: 'f0d0dbf99cbe43dda89d4f9f9f2f9d26',
      url: 'https://courses.cognitiveclass.ai/certificates/f0d0dbf99cbe43dda89d4f9f9f2f9d26',
      file: '/credentials/sql-and-relational-databases-101.pdf',
    },
    {
      _id: 'excel-avanzado',
      title: 'Excel – de intermedio a avanzado',
      description: {
        es: 'Fórmulas avanzadas, tablas dinámicas, gráficos y herramientas de análisis para trabajar datos en Excel.',
        en: 'Advanced formulas, pivot tables, charts and analysis tools for working with data in Excel.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-09',
      credentialId: 'OA-2026-0915003195792',
      file: '/credentials/excel-intermedio-avanzado.pdf',
    },
    {
      _id: 'excel',
      title: 'Excel',
      description: {
        es: 'Fundamentos de Excel: fórmulas, formato, orden y filtros para organizar información.',
        en: 'Excel fundamentals: formulas, formatting, sorting and filters to organise information.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-09',
      credentialId: 'OA-2026-0907003165390',
    },
    {
      _id: 'titulo',
      title: 'Analista Programador',
      description: {
        es: 'Título profesional en desarrollo de software, bases de datos, arquitectura, calidad y pruebas.',
        en: 'Professional degree in software development, databases, architecture, quality and testing.',
      },
      issuer: 'Duoc UC',
      date: '2026-08',
      credentialId: '1838109900',
      url: 'https://certificadovalida.duoc.cl/ValidacionQr/validaCertificado',
    },
    {
      _id: 'fullstack',
      title: 'Certificación de Módulo en Programación Fullstack',
      description: {
        es: 'Módulo de programación Fullstack: frontend, backend y APIs REST integrados en proyectos.',
        en: 'Full-stack programming module: frontend, backend and REST APIs integrated in projects.',
      },
      issuer: 'Duoc UC',
      date: '2026-08',
      credentialId: '2008103743',
      url: 'https://certificadovalida.duoc.cl/ValidacionQr/validaCertificado',
    },
    {
      _id: 'efset',
      title: 'EF SET English Certificate — B2 Upper Intermediate',
      description: {
        es: 'Certificación de inglés con nivel B2 Upper Intermediate según el marco común europeo (MCER).',
        en: 'English certificate at B2 Upper Intermediate level on the Common European Framework (CEFR).',
      },
      issuer: 'EF SET',
      date: '2026-07',
      url: 'https://cert.efset.org/NEyEWs',
    },
    {
      _id: 'mccr',
      title: 'MCCR MasterBase Certified Creator',
      description: {
        es: 'Certificación como creador en la plataforma MasterBase para diseñar y configurar soluciones.',
        en: 'Creator certification for designing and configuring solutions on the MasterBase platform.',
      },
      issuer: 'MasterBase',
      date: '2026-06',
      expires: '2027-06',
      credentialId: 'TuidT4EmV1er',
      url: 'https://out.filebunker.com/I1013/6a2831c5db8a5500196860b8/0v1exlsrmbjvv79ou9p1hlv3s17k76uf3hzvfo7ny7ffh9k1pw3c6qn78d496f8t75na8c8c9kym2ufghtj2mvcjt5u6chtixn6b',
    },
    {
      _id: 'masterbase-automatizacion',
      title: 'Descubre Automatización',
      description: {
        es: 'Introducción a la automatización de procesos y flujos con las herramientas de MasterBase.',
        en: 'Introduction to process and workflow automation with MasterBase tools.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      image: {
        url: '/credentials/automatizacion.webp',
        alt: {
          es: 'Certificado Descubre Automatización de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Descubre Automatización certificate, MasterBase, April 2026.',
        },
      },
    },
    {
      _id: 'masterbase-smartview-inicial',
      title: 'Smartview Inicial',
      description: {
        es: 'Nivel inicial de SmartView: configuración de vistas y formularios en la plataforma MasterBase.',
        en: 'SmartView beginner level: configuring views and forms on the MasterBase platform.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      image: {
        url: '/credentials/smartview-inicial.webp',
        alt: {
          es: 'Certificado Smartview Inicial de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Smartview Inicial certificate, MasterBase, April 2026.',
        },
      },
    },
    {
      _id: 'masterbase-smartview-avanzado',
      title: 'Smartview Avanzado',
      description: {
        es: 'Nivel avanzado de SmartView: configuración de soluciones más completas en MasterBase.',
        en: 'SmartView advanced level: configuring more complete solutions on MasterBase.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      expires: '2027-04',
      image: {
        url: '/credentials/smartview-avanzado.webp',
        alt: {
          es: 'Certificado Smartview Avanzado de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Smartview Avanzado certificate, MasterBase, April 2026.',
        },
      },
    },
  ],
};
