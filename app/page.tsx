import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  contactChannels,
  navigation,
  teamMembers,
  transformations,
} from "@/content/site";

const services = [
  {
    number: "01",
    title: "Sistemas de gestión a medida",
    text: "Centralizá clientes, ventas, reservas, stock, empleados y procesos internos en una solución diseñada para tu operación.",
    tags: ["Dashboards", "CRM", "Turnos", "Inventario"],
  },
  {
    number: "02",
    title: "Automatización de procesos",
    text: "Reducí tareas repetitivas, errores y trabajo operativo con flujos que conectan la información y trabajan por vos.",
    tags: ["Notificaciones", "Documentos", "Seguimiento"],
  },
  {
    number: "03",
    title: "Web & E-commerce",
    text: "Convertí tu presencia digital en una herramienta para vender con sitios, catálogos y tiendas modernas y rápidas.",
    tags: ["Sitios web", "Catálogos", "Tiendas online"],
  },
  {
    number: "04",
    title: "Integraciones digitales",
    text: "Conectá las herramientas que ya usás para construir una operación más simple, consistente y conectada.",
    tags: ["Mercado Pago", "WhatsApp", "APIs", "Calendarios"],
  },
] as const;

const process = [
  ["01", "Relevamos", "Entendemos cómo funciona tu negocio y dónde están las oportunidades."],
  ["02", "Proponemos", "Diseñamos una solución clara, priorizada y ajustada a tu realidad."],
  ["03", "Desarrollamos", "Construimos en etapas, mostrando avances y tomando decisiones juntos."],
  ["04", "Implementamos", "Ponemos la solución en marcha y acompañamos la adopción del equipo."],
  ["05", "Evolucionamos", "Mantenemos y mejoramos el software a medida que tu negocio crece."],
] as const;

export default function Home() {
  const email = contactChannels.find((channel) => channel.kind === "email")!;
  const whatsapps = contactChannels.filter((channel) => channel.kind === "whatsapp");

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Sierras Techlab, inicio">
          <Image src="/brand/sierras-techlab-mark-green.svg" alt="" width={40} height={40} priority />
          <span>Sierras<small>Techlab</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button button-small button-primary" href="#contacto">Contanos tu idea <span aria-hidden="true">↗</span></a>
      </header>

      <main id="inicio">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Soluciones digitales a medida</p>
            <h1>Transformamos la forma en que gestionás tu negocio.</h1>
            <p className="hero-text">Desarrollamos sistemas, automatizaciones y soluciones digitales a medida para convertir procesos manuales en operaciones simples, conectadas y eficientes.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contacto">Contanos tu idea <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#soluciones">Ver soluciones <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-grid" />
            <Image src="/brand/sierras-techlab-mark-green.svg" alt="" width={420} height={420} priority />
            <div className="status-card"><span className="pulse" /> Sistemas que trabajan con vos</div>
          </div>
        </section>

        <section className="transform-section section-shell" aria-labelledby="transform-title">
          <div className="section-intro">
            <p className="eyebrow"><span /> El cambio que buscamos</p>
            <h2 id="transform-title">De la improvisación<br />al control.</h2>
          </div>
          <ul className="transform-list">
            {transformations.map((item) => (
              <li key={item.before}>
                <span className="before">{item.before}</span>
                <span className="arrow" aria-hidden="true">→</span>
                <strong>{item.after}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section id="soluciones" className="services-section section-shell">
          <div className="section-heading">
            <div><p className="eyebrow"><span /> Lo que hacemos</p><h2>Soluciones que se adaptan a tu negocio.</h2></div>
            <p>No vendemos paquetes cerrados. Entendemos tu operación y construimos la herramienta que realmente necesitás.</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article className={`service-card ${index === 0 ? "featured" : ""}`} key={service.number}>
                <span className="service-number">{service.number}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ul>{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="caso-bastardos" className="case-section">
          <div className="section-shell case-inner">
            <div className="case-copy">
              <p className="eyebrow"><span /> Caso real · Villa Carlos Paz</p>
              <h2>Bastardos:<br />toda la barbería,<br />en un solo lugar.</h2>
              <p>Desarrollamos un sistema privado para centralizar la operación diaria y transformar datos dispersos en información útil para decidir.</p>
              <ul className="case-capabilities">
                <li>Ventas e ingresos</li><li>Gastos y caja</li><li>Stock y productos</li><li>Clientes y servicios</li><li>Reportes de gestión</li>
              </ul>
            </div>
            <div className="case-gallery">
              <figure className="dashboard-shot"><Image src="/cases/bastardos/dashboard.png" alt="Dashboard de gestión desarrollado para Bastardos" width={2048} height={1010} sizes="(max-width: 900px) 94vw, 58vw" loading="eager" /></figure>
              <figure className="login-shot"><Image src="/cases/bastardos/login.png" alt="Pantalla de acceso del sistema privado de Bastardos" width={2048} height={1010} sizes="(max-width: 900px) 70vw, 30vw" /></figure>
            </div>
          </div>
        </section>

        <section className="process-section section-shell" aria-labelledby="process-title">
          <div className="section-intro"><p className="eyebrow"><span /> Cómo trabajamos</p><h2 id="process-title">Del problema a una solución que funciona.</h2></div>
          <ol className="process-list">{process.map(([number, title, text]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        </section>

        <section className="support-section section-shell">
          <div className="support-mark" aria-hidden="true"><Image src="/brand/sierras-techlab-mark-green.svg" alt="" width={180} height={180} /></div>
          <div><p className="eyebrow"><span /> Soporte & evolución</p><h2>Tu software sigue creciendo con tu negocio.</h2></div>
          <p>Nos ocupamos de la infraestructura, el mantenimiento y la evolución de las soluciones que desarrollamos para que sigan acompañando cada nueva etapa.</p>
        </section>

        <section id="nosotros" className="team-section section-shell">
          <div className="section-heading"><div><p className="eyebrow"><span /> Quiénes somos</p><h2>Tecnología cercana.<br />Compromiso real.</h2></div><p>Somos un equipo de Villa Carlos Paz. Acompañamos cada proyecto de punta a punta, combinando mirada de negocio y desarrollo de software.</p></div>
          <div className="team-grid">{teamMembers.map((member) => <article className="team-card" key={member.name}><div className="avatar-mark">{member.name.split(" ").map((part) => part[0]).join("")}</div><div><h3>{member.name}</h3><p>{member.role}</p></div><a href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn de ${member.name}`}>in</a></article>)}</div>
        </section>

        <section id="contacto" className="contact-section">
          <div className="section-shell contact-inner">
            <div className="contact-copy"><p className="eyebrow"><span /> Hablemos</p><h2>Contanos tu idea o problema</h2><p>Describinos qué querés mejorar. Lo analizamos y nos ponemos en contacto para conversar sobre una posible solución.</p><div className="contact-options"><a href={email.href}>{email.label} <span>↗</span></a>{whatsapps.map((channel) => <a key={channel.href} href={channel.href} target="_blank" rel="noreferrer">{channel.label} <span>↗</span></a>)}</div></div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell"><a className="brand" href="#inicio" aria-label="Sierras Techlab, inicio"><Image src="/brand/sierras-techlab-mark-green.svg" alt="" width={36} height={36} /><span>Sierras<small>Techlab</small></span></a><p>Software a medida para negocios que quieren crecer.</p><span>Villa Carlos Paz · Córdoba</span><span>© {new Date().getFullYear()} Sierras Techlab</span></footer>
    </>
  );
}
