import Banner from "@/components/Banner";
import Barra from "@/components/Barra";
import Contacto from "@/components/Contacto";
import Estudio from "@/components/Estudio";
import Obra from "@/components/Obra";
import Pie from "@/components/Pie";
import Portada from "@/components/Portada";
import Servicios from "@/components/Servicios";
import Escena from "@/components/heroe/Escena";
import { ENLACES, EQUIPO, PROYECTOS, SERVICIOS, SITE } from "@/lib/content";

/**
 * Datos estructurados: que Google entienda que esto es un estudio de
 * Montevideo y no un texto cualquiera. Es lo que alimenta la búsqueda local.
 *
 * Va acá y no en el layout: describe al negocio que presenta esta página. Si
 * algún día hay más páginas, ésta sigue siendo la que lo declara, y una sola.
 * Dos bloques compitiendo por la misma entidad es peor que ninguno.
 *
 * `ProfessionalService` en lugar de `LocalBusiness` a secas: no hay local a la
 * calle ni horario de atención, así que se declara la ciudad y el área de
 * trabajo en vez de inventar una dirección.
 *
 * El `WebSite` de al lado es lo que Google lee para el nombre que pone arriba
 * del resultado: sin él, a un dominio nuevo le inventa uno a partir del título.
 */
const negocio = {
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#estudio`,
  name: SITE.nombre,
  description: SITE.resumenBuscador,
  url: SITE.url,
  email: SITE.email,
  logo: `${SITE.url}/icon.svg`,
  image: `${SITE.url}/opengraph-image`,
  /* Los perfiles del estudio, salvo el correo, que ya va en `email`. Es lo
     que ata la cuenta de Instagram al sitio en el panel de conocimiento. */
  sameAs: ENLACES.filter((e) => e.href.startsWith("https://")).map((e) => e.href),
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.ciudad,
    addressCountry: "UY",
  },
  areaServed: { "@type": "Country", name: SITE.pais },
  knowsLanguage: ["es"],
  /* El equipo sale de EQUIPO y no de un nombre escrito acá: el LinkedIn como
     `sameAs` es lo que le permite a Google atar la persona al estudio. */
  employee: EQUIPO.map((persona) => ({
    "@type": "Person",
    name: persona.nombre,
    jobTitle: persona.rol,
    sameAs: persona.linkedin,
  })),
  makesOffer: SERVICIOS.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.titulo, description: s.cuerpo },
  })),
  owns: PROYECTOS.map((p) => ({
    "@type": "SoftwareApplication",
    name: p.nombre,
    description: p.pitch,
    url: p.href,
    applicationCategory: "BusinessApplication",
  })),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#sitio`,
      name: SITE.nombre,
      url: SITE.url,
      inLanguage: "es-UY",
      publisher: { "@id": negocio["@id"] },
    },
    negocio,
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Barra />

      {/* Todo se compone dentro de la caja menos la escena de la portada y el
          banner, que cruzan la pantalla entera. El banner es lo que parte la
          página en dos —arriba lo que hicimos, lo que hacemos y quiénes somos,
          abajo cómo escribirnos—.

          El orden es el mismo que nombra la barra, y no por prolijidad: dos
          pastillas contiguas que bajan en orden invertido hacen dudar de si la
          navegación hace lo que dice. */}
      <main id="contenido">
        {/* La portada va sobre el video de la matriz oscura, a sangre y debajo de la
            barra transparente; el resto se compone en la caja. */}
        <Escena variante="matriz">
          <Portada sobreEscena />
        </Escena>
        <div className="caja">
          <Obra />
          <Servicios />
          <Estudio />
        </div>
        <Banner />
        <div className="caja">
          <Contacto />
        </div>
      </main>

      <Pie />
    </>
  );
}
