import Head from "next/head";
import { useMemo, useState } from "react";

const content = {
  it: {
    nav: ["Servizi", "Esperienze", "Flotta", "Contatti"],
    badge: "Luxury chauffeur service in the Dolomites",
    heroTitle: "Transfer privati e tour esclusivi nelle Dolomiti.",
    heroText:
      "DFP Travels offre servizi NCC premium, transfer aeroportuali, spostamenti business e itinerari privati tra le località più iconiche delle Dolomiti.",
    ctaPrimary: "Richiedi preventivo",
    ctaSecondary: "Contattaci su WhatsApp",
    stat1: "Servizio premium",
    stat2: "Tour su misura",
    stat3: "Clienti internazionali",
    servicesTitle: "Servizi di alto livello per chi cerca comfort, puntualità e discrezione.",
    servicesText:
      "Un sito pensato per trasmettere affidabilità, lusso e qualità, ideale per clienti privati, hotel, wedding planner e travel designer.",
    services: [
      {
        title: "Transfer aeroportuali",
        text: "Collegamenti eleganti e puntuali da e per aeroporti, stazioni, hotel e località turistiche.",
      },
      {
        title: "Tour nelle Dolomiti",
        text: "Esperienze private tra laghi, passi alpini, panorami iconici e soste personalizzate.",
      },
      {
        title: "Servizio business & VIP",
        text: "Mobilità executive per meeting, eventi, ospiti internazionali e clientela premium.",
      },
    ],
    experiencesTitle: "Esperienze curate con stile.",
    experiencesText:
      "Il viaggio diventa parte dell'esperienza: percorsi scenici, soste fotografiche, comfort a bordo e attenzione ai dettagli.",
    experiences: [
      {
        title: "Lakes & viewpoints",
        text: "Tour panoramici con tappe raffinate tra laghi alpini e punti panoramici esclusivi.",
      },
      {
        title: "Iconic mountain passes",
        text: "Percorsi tra i passi più famosi delle Dolomiti, con un approccio elegante e rilassato.",
      },
      {
        title: "Tailor-made day trips",
        text: "Itinerari personalizzati per coppie, famiglie, piccoli gruppi e ospiti luxury.",
      },
    ],
    fleetTitle: "Immagine premium, presenza corporate.",
    fleetText:
      "Layout pulito, palette sofisticata, enfasi sul servizio e spazi pensati per una comunicazione credibile e distintiva.",
    fleetPoints: [
      "Design luxury e corporate",
      "CTA WhatsApp e richiesta preventivo",
      "Versione bilingue ITA / ENG",
      "Pronto per foto reali, logo e dominio",
    ],
    contactTitle: "Pronto per andare online con un'immagine premium?",
    contactText:
      "Questa versione è pensata per essere pubblicata su Vercel e poi personalizzata con logo finale, foto reali del veicolo, contatti definitivi e dominio aziendale.",
    formName: "Nome",
    formEmail: "Email",
    formMessage: "Richiesta",
    formButton: "Invia richiesta",
    footer: "DFP Travels · Chauffeur Service · Dolomites Tours",
  },
  en: {
    nav: ["Services", "Experiences", "Fleet", "Contact"],
    badge: "Luxury chauffeur service in the Dolomites",
    heroTitle: "Private transfers and exclusive tours in the Dolomites.",
    heroText:
      "DFP Travels offers premium chauffeur service, airport transfers, business mobility and bespoke itineraries across the most iconic Dolomite destinations.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "Contact us on WhatsApp",
    stat1: "Premium service",
    stat2: "Tailor-made tours",
    stat3: "International guests",
    servicesTitle: "High-end services for travelers who expect comfort, punctuality and discretion.",
    servicesText:
      "A website designed to communicate reliability, luxury and quality, ideal for private travelers, hotels, wedding planners and travel designers.",
    services: [
      {
        title: "Airport transfers",
        text: "Elegant and punctual connections to and from airports, train stations, hotels and mountain resorts.",
      },
      {
        title: "Dolomites tours",
        text: "Private experiences through lakes, mountain passes, iconic scenery and curated stops.",
      },
      {
        title: "Business & VIP service",
        text: "Executive mobility for meetings, events, international guests and premium clientele.",
      },
    ],
    experiencesTitle: "Curated experiences with style.",
    experiencesText:
      "The journey becomes part of the experience: scenic routes, photo stops, onboard comfort and attention to detail.",
    experiences: [
      {
        title: "Lakes & viewpoints",
        text: "Panoramic tours with refined stops between alpine lakes and exclusive viewpoints.",
      },
      {
        title: "Iconic mountain passes",
        text: "Drive through the most famous Dolomite passes with an elegant and relaxed approach.",
      },
      {
        title: "Tailor-made day trips",
        text: "Custom itineraries for couples, families, small groups and luxury guests.",
      },
    ],
    fleetTitle: "Premium image, corporate presence.",
    fleetText:
      "Clean layout, sophisticated palette, service-first messaging and carefully designed sections for a distinctive online presence.",
    fleetPoints: [
      "Luxury and corporate design",
      "WhatsApp CTA and quote request",
      "Bilingual ITA / ENG version",
      "Ready for real photos, logo and domain",
    ],
    contactTitle: "Ready to go online with a premium image?",
    contactText:
      "This version is built to be deployed on Vercel and later customized with your final logo, real vehicle photos, final contact details and business domain.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Request",
    formButton: "Send request",
    footer: "DFP Travels · Chauffeur Service · Dolomites Tours",
  },
};

export default function Home() {
  const [lang, setLang] = useState("it");
  const t = useMemo(() => content[lang], [lang]);

  return (
    <>
      <Head>
        <title>DFP Travels</title>
        <meta
          name="description"
          content="DFP Travels - luxury chauffeur service and bespoke tours in the Dolomites."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="page-shell">
        <header className="header">
          <div className="container nav">
            <a href="#" className="brand">
              <div className="brandMark">
                <span>DFP</span>
                <small>TRAVELS</small>
              </div>
              <div>
                <div className="brandTitle">DFP TRAVELS</div>
                <div className="brandSub">Chauffeur Service</div>
              </div>
            </a>

            <nav className="navLinks">
              <a href="#services">{t.nav[0]}</a>
              <a href="#experiences">{t.nav[1]}</a>
              <a href="#fleet">{t.nav[2]}</a>
              <a href="#contact">{t.nav[3]}</a>
            </nav>

            <div className="headerActions">
              <div className="langSwitch">
                <button
                  className={lang === "it" ? "active" : ""}
                  onClick={() => setLang("it")}
                >
                  IT
                </button>
                <button
                  className={lang === "en" ? "active" : ""}
                  onClick={() => setLang("en")}
                >
                  EN
                </button>
              </div>
              <a
                className="btn btnPrimary desktopOnly"
                href="mailto:info@dfptravels.com?subject=DFP%20Travels%20Quote%20Request"
              >
                {t.ctaPrimary}
              </a>
            </div>
          </div>
        </header>

        <section className="hero">
          <div className="heroGlow glowOne"></div>
          <div className="heroGlow glowTwo"></div>
          <div className="container heroGrid">
            <div className="heroText">
              <div className="eyebrow">{t.badge}</div>
              <h1>{t.heroTitle}</h1>
              <p>{t.heroText}</p>

              <div className="heroButtons">
                <a
                  className="btn btnPrimary"
                  href="mailto:info@dfptravels.com?subject=DFP%20Travels%20Quote%20Request"
                >
                  {t.ctaPrimary}
                </a>
                <a className="btn btnGhost" href="https://wa.me/390000000000">
                  {t.ctaSecondary}
                </a>
              </div>

              <div className="statsRow">
                <div className="statChip">{t.stat1}</div>
                <div className="statChip">{t.stat2}</div>
                <div className="statChip">{t.stat3}</div>
              </div>
            </div>

            <div className="heroVisual">
              <div className="visualCard">
                <div className="visualTop">
                  <div>
                    <div className="visualLabel">DFP TRAVELS</div>
                    <div className="visualTitle">Luxury Dolomites Mobility</div>
                  </div>
                  <div className="visualPill">Premium</div>
                </div>

                <div className="scene">
                  <div className="sun"></div>
                  <div className="peak peakOne"></div>
                  <div className="peak peakTwo"></div>
                  <div className="peak peakThree"></div>
                  <div className="road"></div>
                  <div className="van">
                    <div className="window"></div>
                    <div className="wheel left"></div>
                    <div className="wheel right"></div>
                  </div>
                </div>

                <div className="visualInfoGrid">
                  <div className="miniInfo">
                    <span>Airport</span>
                    <strong>Transfers</strong>
                  </div>
                  <div className="miniInfo">
                    <span>Private</span>
                    <strong>Tours</strong>
                  </div>
                  <div className="miniInfo">
                    <span>Business</span>
                    <strong>VIP</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="sectionHeading">
              <div className="eyebrow">Services</div>
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesText}</p>
            </div>

            <div className="cardGrid">
              {t.services.map((item) => (
                <article className="card" key={item.title}>
                  <div className="cardIcon">✦</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experiences" className="section altSection">
          <div className="container">
            <div className="splitHeading">
              <div>
                <div className="eyebrow">Dolomites</div>
                <h2>{t.experiencesTitle}</h2>
              </div>
              <p>{t.experiencesText}</p>
            </div>

            <div className="experienceGrid">
              {t.experiences.map((item, index) => (
                <article className="experienceCard" key={item.title}>
                  <div className={`experienceImage variant${index + 1}`}>
                    <div className="experienceImageInner"></div>
                  </div>
                  <div className="experienceBody">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="fleet" className="section">
          <div className="container fleetGrid">
            <div>
              <div className="eyebrow">Premium positioning</div>
              <h2>{t.fleetTitle}</h2>
              <p className="fleetText">{t.fleetText}</p>

              <ul className="featureList">
                {t.fleetPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="fleetPanel">
              <div className="fleetPanelInner">
                <div className="fleetBadge">Corporate Luxury</div>
                <div className="fleetHeadline">Ready for logo, photos and real contact details.</div>
                <div className="fleetPreview">
                  <div className="previewTop"></div>
                  <div className="previewMiddle">
                    <div className="previewBlock"></div>
                    <div className="previewBlock short"></div>
                  </div>
                  <div className="previewBottom">
                    <div className="previewCard"></div>
                    <div className="previewCard"></div>
                    <div className="previewCard"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contactSection">
          <div className="container contactGrid">
            <div>
              <div className="eyebrow light">Contact</div>
              <h2>{t.contactTitle}</h2>
              <p className="contactText">{t.contactText}</p>

              <div className="contactMeta">
                <div><strong>Email:</strong> info@dfptravels.com</div>
                <div><strong>Phone:</strong> +39 000 000 0000</div>
                <div><strong>WhatsApp:</strong> +39 000 000 0000</div>
              </div>
            </div>

            <div className="contactCard">
              <div className="inputGroup">
                <label>{t.formName}</label>
                <div className="fakeInput">Your client name</div>
              </div>
              <div className="inputGroup">
                <label>{t.formEmail}</label>
                <div className="fakeInput">your@email.com</div>
              </div>
              <div className="inputGroup">
                <label>{t.formMessage}</label>
                <div className="fakeInput big">Transfer, tour, VIP service, hotel partnership...</div>
              </div>
              <a
                className="btn btnPrimary fullWidth"
                href="mailto:info@dfptravels.com?subject=DFP%20Travels%20Quote%20Request"
              >
                {t.formButton}
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footerInner">
            <span>{t.footer}</span>
            <a href="https://wa.me/390000000000">WhatsApp</a>
          </div>
        </footer>
      </main>
    </>
  );
}
