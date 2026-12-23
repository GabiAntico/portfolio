# Content, navigation and layout

English version of the owner's specification of the site's architecture, content and experience (originally written in Spanish). It complements [`visual-identity.md`](visual-identity.md), which remains the source of truth for colors, tokens, typography, contrast and themes.

Quoted blocks are proposed copy to publish, subject to the owner's approval. They stay in Spanish, the language they were written in, because they are site content (D-031); the English copy is written when the content is finalized. Everything else is design and development guidance, not text to show on screen. Never publish internal notes, pending data or placeholders.

> [!IMPORTANT]
> **How this spec maps onto the site (D-043).** The spec was written without looking at the code. Where it conflicts with `AGENTS.md`, the existing conventions win:
>
> - **Routes:** the landing page is `/:lang/` and each case study is `/:lang/projects/:slug/`, prerendered per locale (D-006, D-009). Paths written here as `/` or `/proyectos/…` mean those routes.
> - **Locales:** Spanish and English both ship (D-043). Every visible text goes through the translation files; the Spanish copy here is the source for `es.json`.
> - **Anchors and URL segments** are in English and shared by every locale: `#projects`, `#how-i-work`, `#stack`, `#background`, `#about`, `#contact`, and `projects/:slug`. The landing page's top is the page itself (`/:lang/`), so the home section needs no anchor in links. Navbar and section links always include the active locale.
> - **Projects list page:** removed; the landing page's projects section replaces it (D-043).
> - **Content model (section 5.1):** indicative only. The `Project` model (D-011) already has `featured`, and `status: 'published'` is what the spec calls `published`. New fields (category, contribution, team…) follow the data rules in `AGENTS.md`: the JSON, the types and `projects-data.spec.ts` change together.

## 1. Goal and positioning

Build the portfolio of a Full Stack developer focused on software products and on solving real problems. It must show evidence of technical ability, initiative, professional judgment and discipline, without exaggerating experience or faking seniority.

### Chosen direction

- Hybrid structure: a landing page with conventional navigation plus individual case studies, with optional interactions that add information.
- Minimalist, editorial, contemporary and warm look; the "Caramel and Rust" identity in both themes.
- Projects are the core evidence, not just a gallery of technologies.
- The experience must be memorable for the quality of the product, the presentation and useful interactions, not for forcing the visitor through a 3D world or puzzles.
- Four narrative pillars: purpose (solving needs), judgment (understanding decisions), discipline (keeping commitments) and growth (learning and improving). They must come through the content, not be repeated as slogans in every section.

### Visitors and journeys

| Visitor          | Need                                                | Ideal journey                                             |
| ---------------- | --------------------------------------------------- | --------------------------------------------------------- |
| Recruiter        | Identify profile, stack, availability and education | Home → Projects → Stack → Background → CV/contact         |
| Technical lead   | Assess contribution, fundamentals and quality       | Home → Project → Architecture/challenges → Code → Contact |
| Potential client | Understand the ability to solve a problem           | Home → Projects → Solution/demo → Contact                 |

The basic content must be findable at a glance (rough target: 30–60 seconds). Technical detail is offered by choice, never as an obstacle.

## 2. Information architecture and navigation

```text
/ (landing page)
├── #inicio          Introduction and value proposition
├── #proyectos       Selected projects
│   ├── /proyectos/laboratorio     (provisional slug)
│   ├── /proyectos/aulaquest
│   ├── /proyectos/call-metrics
│   └── /proyectos/crm-leads       (only when ready)
├── #metodologia     How I work
├── #stack           Technical skills
├── #trayectoria     Experience and education
├── #sobre-mi        Personal story and values
└── #contacto        Contact, social links and CV
```

Slugs and the final project list are validated against the repositories and the owner's decisions. Do not create empty pages or broken links for pending projects. A separate `/proyectos` page is not needed in the first version.

### 2.1 Global navbar

**Desktop:** the `GA.` mark (or the name, if preferred) on the left; links `Inicio`, `Proyectos`, `Stack`, `Trayectoria`, `Sobre mí`; on the right, the theme toggle and a `Contactar` call to action.

- Mark → `/#inicio`; contact → `/#contacto`. From project pages, the links go back to the matching section of the landing page.
- "How I work" is reached by scrolling and through a contextual link; it does not need a navbar entry at first.
- Sticky or floating navbar, compact, with a legible background, a subtle border, the active section marked and a suitable `scroll-margin-top`. It must not take much vertical space.
- On mobile: mark, theme toggle and an accessible drop-down menu; `Contactar` always easy to find. Close the menu on navigation; manage focus and the Escape key.
- Keyboard navigation, a "Skip to content" link, real anchor links and correct back/forward behavior. Smooth scrolling only when the visitor does not ask for reduced motion.

## 3. General layout

![Conceptual desktop wireframe in both themes](wireframe.png)

The image is a composition sketch made for this specification, not a screenshot of an existing application nor a final pixel-perfect design. The product blocks stand for real screenshots; do not copy them as if they were screens of the system.

```text
┌─────────────────────────────────────────────────────────┐
│ GA.     Inicio  Proyectos  Stack  Trayectoria  Sobre mí  │
│                                         Tema  Contactar │
├──────────────────────────────┬──────────────────────────┤
│ 01 / HERO                    │ Distinctive visual       │
│ Name · Role                  │ Problem → design         │
│ Value proposition            │ → build → product        │
│ Description + CTAs + social  │ (optional / interactive) │
├──────────────────────────────┴──────────────────────────┤
│ 02 / PROJECTS — heading                                 │
│ [Main screenshot]               [Problem + contribution │
│                                  + stack + CTA]         │
│ [Problem + contribution]        [Main screenshot]       │
│ [Secondary project]             [Secondary project]     │
├─────────────────────────────────────────────────────────┤
│ 03 / HOW I WORK — interactive flow + principles         │
├─────────────────────────────────────────────────────────┤
│ 04 / STACK — 3 × 2 groups, links to projects            │
├─────────────────────────────────────────────────────────┤
│ 05 / BACKGROUND — timeline                              │
├───────────────────────┬─────────────────────────────────┤
│ 06 / ABOUT ME         │ Real photo(s) + values          │
│ Personal story        │ and concrete evidence           │
├───────────────────────┴─────────────────────────────────┤
│ 07 / CONTACT — message + CTA + social links + CV        │
│ Footer                                                  │
└─────────────────────────────────────────────────────────┘
```

### 3.1 Grid, hierarchy and proportions

- Centered container, 1120–1200 px wide at most; a 12-column grid on desktop and a single column on mobile, adapted for tablets.
- Approximate side margins: 24 px on mobile and 40–64 px on desktop (depending on the viewport). Vertical space between sections: 64–96 px on mobile, 96–144 px on desktop. Do not turn these values into fixed heights.
- Hero: text in 7 columns / visual in 5; featured projects as image/text pairs of 7/5 or 6/6; the rest modular. Keep comfortable text sizes and reading lines of about 50–75 characters where possible.
- H1 of 48–72 px on desktop and 34–44 px on mobile; H2 of 32–44 px / 26–34 px; body text 16–18 px. These are adjustable references, preferably with `clamp()`; respect the existing typography system.
- Section numbers or small monospaced labels are an optional editorial device; use them sparingly. Avoid wrapping everything in cards: alternate open blocks, separators and surfaces where they serve a purpose.
- Approximate distribution of visual weight: projects 40%, home 15%, how I work 12%, stack 10%, about me 10%, background 8%, contact 5%. These are not height or CSS percentages.
- Apply the tokens of the visual identity. Keep roughly 60% background, 20% surfaces, 12% text, 6% accent, 2% ornament; never repeat HEX values in components.
- In light mode, an ivory background and a rust accent; in dark mode, a warm near-black base and a caramel accent. Product screenshots keep their real colors in both themes. No sepia filters.

## 4. Landing page: content and proposed copy

### 4.1 Home — `#inicio`

**Goal:** identify Gabriel, his specialization and his value proposition immediately.

**Visual order:** availability indicator (only while it is true) → name and role → H1 → paragraph → buttons → location and links. On desktop, the visual on the right; on mobile, below the calls to action or simplified.

**Copy:**

> Disponible para oportunidades laborales
>
> Hola, soy Gabriel Antico · Desarrollador Full Stack
>
> # Transformo problemas reales en soluciones de software.
>
> Desarrollo aplicaciones con Java, Spring Boot y Angular. Me interesa entender las necesidades detrás de cada proyecto y convertirlas en soluciones útiles, mantenibles y fáciles de usar.

Primary call to action: **Explorar proyectos** (`/#proyectos`). Secondary: **Descargar CV** (a real PDF file). Metadata: **Córdoba, Argentina**. Discreet, labelled links to GitHub, LinkedIn and email.

If there is no CV yet, hide the button until there is one or replace it with `Contactarme`; never fake a download. Do not show availability unless it is confirmed.

**Proposed visual:** a stylized, animated flow (problem → design → build → solution) with expandable nodes that explain the relationship between engineering and product. Alternative: a composition of real interfaces from the projects. Choose a single visual direction; start with a static version and enrich it later. Do not use fake code with personal data, nor a terminal/IDE as the whole identity. The visual must not needlessly repeat the "How I work" text.

### 4.2 Featured projects — `#proyectos`

**Copy:**

> 02 / PROYECTOS
>
> ## De problemas reales a productos funcionales.
>
> Una selección de proyectos en los que apliqué mis conocimientos para resolver necesidades, diseñar soluciones y afrontar desafíos técnicos.

**Layout:** two main projects in full-width editorial blocks, alternating image and text on desktop (keeping the semantic order in the DOM); secondary projects in a two-column grid. On mobile, image and text stacked. If only two projects are solid enough, show only those two.

Initial, tentative selection: the laboratory system and AulaQuest as the main projects; Call Metrics as a secondary one; CRM Leads when it is ready. The order, names, maturity and final content are up to the owner and the review of the repositories. Other projects can be added if they bring distinctive evidence.

**Reusable card:** category / status → title → the need it solves (1–2 sentences) → contribution or distinctive aspect (optional) → main technologies (3–5) → `Explorar estudio de caso` → demo/code links when they exist.

Use screenshots, short clips or videos of the real products. Do not use generic dashboard images as if they were the owner's projects. Do not invent clients, metrics, active use or features. Section 5 defines the structure of the pages; do not fill in case studies by inference.

### 4.3 How I work — `#metodologia`

**Copy:**

> 03 / CÓMO TRABAJO
>
> ## Construir software empieza antes de escribir código.
>
> Me gusta comprender qué hay que resolver, evaluar las alternativas y construir de forma incremental. Busco que cada decisión técnica tenga sentido para el problema que estoy abordando.

**Layout:** a five-stage horizontal flow with the detail below; on mobile, an accordion or a vertical list. Show the first stage by default. Every stage must be readable with the keyboard and without animations.

| Stage           | Text shown when expanded                                                                                           | Optional metadata                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| 01. Detectar    | Entiendo el contexto, identifico la necesidad y busco qué valor puede aportar una solución.                        | Problema · Usuarios · Requerimientos    |
| 02. Diseñar     | Evalúo alternativas, modelo el dominio y elijo una estructura adecuada a las necesidades del proyecto.             | Arquitectura · Modelado · Planificación |
| 03. Construir   | Desarrollo de forma incremental, buscando claridad, simplicidad y mantenibilidad en el código.                     | Implementación · Integración · Revisión |
| 04. Validar     | Compruebo que la solución se comporte como se espera e investigo los problemas que aparecen durante el desarrollo. | Pruebas · Debugging · Validación        |
| 05. Evolucionar | Incorporo aprendizajes y feedback para corregir problemas, refactorizar y mejorar el producto.                     | Feedback · Refactorización · Iteración  |

Below the flow, three principles in an editorial row (not necessarily cards):

> - **Orientación al valor:** Prefiero resolver una necesidad concreta antes que agregar funcionalidades sin un propósito claro.
> - **Criterio técnico:** Busco entender por qué una solución es adecuada y qué compromisos implica.
> - **Mejora continua:** Considero cada proyecto una oportunidad para aprender, revisar decisiones y mejorar mi forma de trabajar.

**Complementary block, AI-assisted development** (short, inside this section, not a new page):

> Utilizo agentes de IA como herramientas de desarrollo: para planificar tareas, explorar alternativas y acelerar la implementación. Mantengo la responsabilidad sobre las decisiones técnicas y reviso el resultado antes de integrarlo.

Check that the copy describes real practices. If there are verifiable examples, add a contextual link to a case study. Do not present AI as a substitute for fundamentals, and do not promise testing or review processes that were not applied.

### 4.4 Stack and skills — `#stack`

**Copy:**

> 04 / STACK TÉCNICO
>
> ## Mi caja de herramientas.
>
> Tecnologías y fundamentos que utilizo para construir aplicaciones, desde la interfaz y la lógica de negocio hasta la persistencia y el despliegue.

**Layout:** a grid of six groups (3 columns on desktop, 2 on tablet, 1 on mobile); title, a discreet icon, a short description and legible tags. Highlight Java, Spring Boot, Angular and TypeScript as the main stack if they are confirmed as current. No skill percentages or arbitrary rankings.

| Group                   | Publishable description (es)                                      | Candidate technologies (validate before publishing)             |
| ----------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- |
| Backend                 | Desarrollo de APIs, servicios y lógica de negocio.                | Java, Spring Boot, REST, JPA/Hibernate                          |
| Frontend                | Interfaces web funcionales y reactivas.                           | Angular, TypeScript, RxJS, Signals, Tailwind CSS, PrimeNG       |
| Data                    | Modelado, persistencia y acceso a la información.                 | PostgreSQL, SQL, Supabase, Neon                                 |
| Software engineering    | Diseño de soluciones mantenibles e integración de componentes.    | SOLID, design patterns, microservices, testing, domain modeling |
| Tools and deployment    | Control de versiones, entornos y publicación de aplicaciones.     | Git, GitHub, Docker, Linux, Render, Vercel, Netlify             |
| AI-assisted development | Planificación y desarrollo con agentes, bajo supervisión técnica. | Codex, Claude Code, MCP, spec-driven work                       |

The list is a proposal, not a certification of mastery. Tell apart tools used, knowledge applied and topics being learned, if the latter are included. Do not add Spring WebFlux, Kubernetes or other technologies just because they sound advanced; check the evidence.

**Optional interaction:** selecting a technology with evidence shows the projects that use it, linked to their case studies. The data comes from the same source as the project cards; no hand-kept associations that can drift. Without evidence or a published case, show it as plain text without faking interactivity.

### 4.5 Background — `#trayectoria`

**Copy:**

> 05 / TRAYECTORIA
>
> ## Mi recorrido profesional.
>
> Mi formación combina el aprendizaje universitario, la construcción de proyectos de software y la experiencia de resolver problemas en contacto directo con usuarios.

**Layout:** a vertical timeline in reverse chronological order, with dates, type of experience and a description. On desktop, the date on the left and the detail on the right; on mobile, the date on top. Tell apart education, work experience and projects, without presenting projects as jobs.

Proposed entries (order them by their real dates):

**Desarrollo de software — Proyectos propios y colaborativos**

> Desarrollo aplicaciones orientadas a necesidades concretas, tanto de forma independiente como en equipo. Estos proyectos me permiten aplicar conocimientos de desarrollo Full Stack, diseño de sistemas e integración de servicios.

Link: `Ver proyectos`.

**Tecnicatura Universitaria en Programación — Universidad Tecnológica Nacional**

> Formación en programación, bases de datos, arquitectura y desarrollo de software. Finalicé el cursado en noviembre de 2026 y actualmente estoy completando las instancias finales de la carrera.

Start date, status of the final exams and thesis: check with the owner and update them when they change. Do not use "graduate" until it applies.

**Soporte técnico — Experiencia laboral**

> Experiencia en diagnóstico y resolución de incidencias técnicas, comunicación con usuarios y trabajo orientado a indicadores de desempeño. Este rol me permitió desarrollar habilidades de análisis, resolución de problemas y comprensión de las necesidades de los usuarios.

Add the company, period, exact title and achievements only once confirmed. Link to Call Metrics if its case study explains that connection publicly and with permission. Never expose the employer's internal information or customer data.

### 4.6 About me — `#sobre-mi`

**Copy:**

> 06 / SOBRE MÍ
>
> ## Más allá del código.
>
> Soy Gabriel Antico, de Córdoba, Argentina. Disfruto entender cómo funcionan las cosas, enfrentar problemas complejos y encontrar formas de mejorar lo que ya existe.
>
> Durante los últimos años combiné mi formación universitaria, el trabajo, los proyectos de software y la calistenia competitiva. El deporte me enseñó que progresar requiere constancia, disciplina y la capacidad de seguir mejorando incluso cuando los resultados no son inmediatos.
>
> Aplico esa misma mentalidad al desarrollo: me gusta asumir desafíos, aprender de los errores y comprometerme con lo que construyo. Busco formar parte de un equipo donde pueda aportar, aprender de otros profesionales y crecer como desarrollador.

**Editorial layout:** a real portrait (professional, or a careful casual one) + text; a second real photo of calisthenics as evidence, not as an ornamental background. On desktop, an asymmetric composition of photos (40%) and text (60%) can be used. On mobile, the text next to a single priority image and the second one afterwards, with no mandatory carousel. Never show stock images as if they were Gabriel; while there are no photos, use a clean typographic composition.

**Values (optional, 4 compact blocks, without repeating "How I work"):**

| Value (es)      | Text (es)                                                        |
| --------------- | ---------------------------------------------------------------- |
| Disciplina      | Sostener el compromiso más allá de la motivación.                |
| Curiosidad      | Buscar comprender cómo y por qué funcionan las cosas.            |
| Responsabilidad | Hacerme cargo de mis decisiones y compromisos.                   |
| Constancia      | Priorizar el progreso sostenido sobre los resultados inmediatos. |

**Concrete evidence:** three podiums in competitive calisthenics and the university coursework finished in November 2026 can be highlighted, once confirmed. If the training time is included, derive it from a real date. Avoid decorative counters, artificial statistics and private data. Age, relationships, finances, health data or family details are not needed. The goal is to show the professional behind the code, not an autobiography.

### 4.7 Contact — `#contacto`

**Copy:**

> 07 / CONTACTO
>
> ## Construyamos algo juntos.
>
> Estoy abierto a oportunidades como desarrollador Full Stack, a colaborar en proyectos de software y a conversar sobre nuevos desafíos. Si creés que puedo aportar a tu equipo o proyecto, me encantaría conocerlo.

Primary call to action: `Escribime` (a real `mailto:`). Secondary action: `Conectar en LinkedIn`. Links to GitHub and `Descargar CV`. If a "copy email" action is added, show an accessible confirmation only when the copy works. A form is not needed at first.

**Layout:** a wide, sober closing block with the message and the call to action standing out. On desktop, text on the left and links on the right; on mobile, actions stacked with comfortable sizes.

### 4.8 Footer

Copy: `Gabriel Antico · Desarrollador Full Stack` and `Córdoba, Argentina`. Dynamic year, social links and `Volver al inicio`. Language selector only if a complete translation exists. A link to the portfolio's repository, if included, is discreet and only if the repository is public.

## 5. Case studies — reusable template

This section defines the format, not the factual content of the projects. The owner fills in each study with access to GitHub, documentation, code, deployments and their own knowledge.

```text
← Back to projects
Category / status
Name + one-line summary
[Real cover screenshot or demo]
[Role] [Team] [Duration] [Stack]
[See demo] [See repository] (only if they exist)

01. Context and problem
02. Solution and features
03. My individual contribution
04. Architecture and technical decisions
05. Challenges and how they were solved
06. Results / lessons / future improvements
[Demo or resources, when they add something]
← Previous project                          Next project →
```

On desktop, an optional sticky table of contents for long studies; on mobile, a collapsible one. The pages share the landing page's navbar, themes, footer, typography and tokens. A single H1 and H2/H3 sections. Architecture and demos are not required when they add nothing to a particular case.

| Field               | What to get from the project                                                         |
| ------------------- | ------------------------------------------------------------------------------------ |
| Summary and context | What problem it solves, for whom and why it was built                                |
| Role and team       | Individual responsibilities vs. team work                                            |
| Features            | What the system actually implements                                                  |
| Stack               | Dependencies and tools used, checked in the repository                               |
| Architecture        | Real components and flows; explain decisions and alternatives                        |
| Challenges          | The concrete problem, analysis, solution and trade-offs                              |
| Results             | Available evidence: real use, validation, delivery or learning; never invent metrics |
| Resources           | Authorized screenshots, demos, repositories and public documentation                 |

**Optional variations by project type:** explorable diagrams for distributed systems, controlled demos for dashboards, flow animations for integrations. These are ideas to evaluate once the real content is known; never build simulations that suggest features that do not exist. If synthetic data is used, label it explicitly. Never expose secrets, personal data, user information or internal systems.

### 5.1 Indicative content model

Adapt it to the existing framework and data model; do not impose a CMS or a technology migration.

```ts
interface ProjectSummary {
  slug: string;
  title: string;
  category: string;
  status: string; // to validate: in use, academic, prototype, in development...
  summary: string;
  contribution?: string;
  technologies: string[];
  featured: boolean;
  published: boolean;
  cover?: { src: string; alt: string };
  links?: { demo?: string; repository?: string };
}
```

Keep a single, central content source, apart from components and styles. Derive the cards, the navigation between case studies and the stack associations from it. Long details can live in Markdown/MDX or structured data, depending on the current architecture. Only publish routes with approved content; metadata and the sitemap must respect `published`.

## 6. Interactions, responsive design and accessibility

| Interaction                         | Location     | Priority                          |
| ----------------------------------- | ------------ | --------------------------------- |
| Persistent theme switch             | Global       | High                              |
| Anchors and clear navigation        | Global       | High                              |
| Product screenshots and previews    | Projects     | High                              |
| Hero visual (static first)          | Home         | Medium-high                       |
| Stage flow                          | How I work   | Medium                            |
| Diagrams/demos backed by evidence   | Case studies | Medium-high, depending on project |
| Technologies linked to case studies | Stack        | Medium                            |
| Transitions and micro-interactions  | Global       | Medium                            |
| 3D scene, video game, easter eggs   | Optional     | Low; out of the MVP               |

- Subtle animations that help understand state changes; no scroll-jacking, mandatory intros, aggressive parallax or custom cursors that hurt reading.
- Information never depends on hover, animation or precise gestures. Support keyboard, touch, visible focus, screen readers and `prefers-reduced-motion`.
- Both themes have the same content, contrast and functionality; follow the visual identity for tokens and persistence.
- Optimized images (AVIF/WebP where it helps), reserved dimensions, lazy loading outside the first viewport. No autoplaying videos with sound; controls and a static alternative. No heavy 3D libraries just for looks.
- Check 360, 390, 768, 1024 and 1440 px as reference widths; no horizontal overflow or clipped text. In projects, stack media and copy without making the reading order inconsistent.
- Keep a semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`), WCAG AA contrast as in the visual identity, and Core Web Vitals targets as a reference; measure, never claim compliance without tests.
- SEO: a specific title and description for the landing page and for each case study, direct and shareable URLs, Open Graph with real images, a sitemap of the published pages; respect the project's rendering strategy.
- Spanish as the initial language (`lang="es-AR"`); English as a second phase; no mixed languages in the text except usual technical terms. If English is added, translate every route and visible text.

## 7. Implementation order and scope

1. **Publishable base:** reuse the current design system, navbar, the full landing page, reviewed personal content, contact and navigation. Static hero. Do not wait for a 3D experience to launch.
2. **Project evidence:** card component, case-study template, load only projects and resources validated by the owner.
3. **Differentiation:** hero visual, methodology flow, technology associations, and demos/diagrams justified by the real projects.
4. **Polish:** responsive design, contrast, keyboard, links, metadata, performance, copy corrections; English if it is decided to translate.

Approximate effort: project content and presentation 35%, visual identity 25%, UX 20%, personal brand 10%, creative interactions 10%. Adjust to the real state of the code and the available resources.

### Out of the initial scope

A blog without a maintenance plan, a generic chatbot, a mandatory game, skill percentages, filler projects, invented metrics, unauthorized testimonials, irrelevant certificates, a form that needs a backend without a reason. Avoid claims such as "expert", "senior" or "production systems" without backing.

## 8. Data the owner must validate before publishing

- [ ] Public name, role, general location and current availability.
- [ ] Email, GitHub and LinkedIn URLs, an up-to-date CV file authorized for publication.
- [ ] Company, title, dates of experience, degree start date and current academic status.
- [ ] The stack actually used and working practices they can explain in an interview.
- [ ] Their own photos, usage rights and the sports achievements they want to publish.
- [ ] Names, statuses, contributions, resources, technologies and results of the projects (separate review with the repositories).
- [ ] Final text of the value proposition and the "About me" block.

Do not ask the agent to invent values to complete this list. If non-essential data is missing, hide the element until there is evidence. Keep editing notes out of the public site.

## 9. Acceptance criteria

- [ ] The visitor understands the name, role and value proposition in the first viewport, with no required interaction.
- [ ] Projects reachable directly from the hero and the navbar; details through a real individual URL; only approved projects published.
- [ ] The copy of the seven sections is coherent, concise and verifiable; no visible placeholders or invented claims.
- [ ] Each project tells apart the owner's contribution and the team's, and its links work.
- [ ] Stack without arbitrary percentages; correct associations with real case studies when they exist.
- [ ] Work experience and academic status presented without mixing up employment, education and projects.
- [ ] Contact and CV reachable in a few clicks; all data and resources real.
- [ ] Light and dark themes keep the identity and pass the contrast, focus and legibility review.
- [ ] Responsive design, keyboard and reduced motion checked; no interaction blocks essential information.
- [ ] Images are real or explicitly illustrative; privacy and permissions reviewed.
- [ ] Navigation, deep links, route reloads, back/forward, performance and metadata are verified.
- [ ] The agent documents additional decisions, tests performed and pending items; it never claims validations it did not run.

## 10. Summary instruction for the agent

Read this file and [`visual-identity.md`](visual-identity.md). Inspect the existing code and keep the architecture, components and tokens that already work. Implement the navigation structure and the seven-section landing page first, with the proposed hierarchy and copy. Respect the color identity of both themes and use the wireframe as a layout reference, not as a mandatory design. Centralize the content so it is easy to edit. Prepare a reusable case-study template, but do not invent data or details of the projects: they are filled in later with access to the repositories and the owner's validation. Hide links or elements without confirmed information. Prioritize a publishable, readable and accessible experience before adding costly interactions. When done, report what was implemented, what was verified and what is pending.

---

**Scope of this specification:** the positioning and the visual direction come from earlier decisions. The copy, measurements, composition, short mark, interactions and priorities are adjustable proposals. The repositories, the portfolio's implementation and the real contact resources were not inspected; it does not claim that the features, the project statuses or the accessibility of the future site have been verified.
