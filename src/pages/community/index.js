import { Card, Container, Flex, Grid } from "@inglorious/ui"
import { html } from "@inglorious/web"
import { when } from "@inglorious/web/directives/when"

import { Layout } from "@/app/layout/index.js"
import { forLocale, formatDate, pageMeta } from "@/common/i18n.js"
import { hackathons } from "@/content/hackathons.js"
import page from "@/styles/page.module.css"

import styles from "./style.module.css"

const PATH = "/community"

const INITIATIVES = [
  {
    title: "Inglorious Forge",
    meta: { en: "Open source", it: "Open source" },
    text: {
      en: "Inglorious Web, SSX, the Inglorious Store and friends: a family of open-source tools for building web apps with simple, predictable, entity-based architecture. This site is built with them.",
      it: "Inglorious Web, SSX, l'Inglorious Store e compagnia: una famiglia di strumenti open source per costruire web app con un'architettura a entità semplice e prevedibile. Questo sito è costruito con loro.",
    },
    links: [
      { label: "inglorious.dev", href: "https://inglorious.dev" },
      {
        label: "GitHub",
        href: "https://github.com/IngloriousCoderz/inglorious-forge",
      },
    ],
  },
  {
    title: "Inglorious Academy",
    meta: {
      en: "Free live-coding school",
      it: "Scuola gratuita di live coding",
    },
    text: {
      en: "Born during the 2020 pandemic: a free, six-month live-coding bootcamp on Twitch teaching HTML, CSS and JavaScript — and the mindset to build a career in IT. Students learn to learn, to question everything (including themselves), and to keep a playful, experimental attitude.",
      it: "Nata durante la pandemia del 2020: un bootcamp gratuito di sei mesi in live coding su Twitch, per insegnare HTML, CSS e JavaScript — e la mentalità giusta per costruirsi una carriera nell'IT. Gli studenti imparano a imparare, a mettere in discussione tutto (anche sé stessi) e a mantenere un approccio giocoso e sperimentale.",
    },
    links: [
      { label: "Twitch", href: "https://twitch.tv/ingloriouscoderz" },
      {
        label: "YouTube",
        href: "https://www.youtube.com/channel/UCBwo1pwwUtGi_BqsDYE03CA",
      },
    ],
  },
  {
    title: "Powercoders",
    meta: { en: "Teaching Lead · 2019–2020", it: "Teaching Lead · 2019–2020" },
    text: {
      en: "Powercoders gives refugees a second chance with a free coding bootcamp followed by a paid internship. For the Italian pilot program we led the teaching: classes, assignments, and a team of volunteer trainers from companies such as IBM and Accenture. Not even COVID-19 could stop it — the last weeks moved online.",
      it: "Powercoders offre ai rifugiati una seconda possibilità con un bootcamp di programmazione gratuito seguito da uno stage retribuito. Nel programma pilota italiano abbiamo guidato la didattica: lezioni, esercitazioni e un team di formatori volontari da aziende come IBM e Accenture. Nemmeno il COVID-19 lo ha fermato — le ultime settimane si sono spostate online.",
    },
    links: [{ label: "powercoders.org", href: "https://powercoders.org/" }],
  },
  {
    title: "Les Jeunes Leaders du Burundi",
    meta: { en: "Volunteering", it: "Volontariato" },
    text: {
      en: "A non-profit founded by a young engineering student from Bujumbura to promote sustainable development and youth employment in Burundi. We remotely supported the association's website and online presence, and connected it with advisors for crowdfunding and design.",
      it: "Un'associazione no profit fondata da un giovane studente di ingegneria di Bujumbura per promuovere lo sviluppo sostenibile e l'occupazione giovanile in Burundi. Abbiamo supportato da remoto il sito e la presenza online dell'associazione, mettendola in contatto con consulenti per crowdfunding e design.",
    },
    links: [],
  },
  {
    title: "Lampedusa Turtle Group",
    meta: { en: "Volunteering", it: "Volontariato" },
    text: {
      en: "Two weeks at the sea turtle rescue center in Lampedusa: cleaning pools and patients, assisting veterinary surgeons, and guiding visitors through the museum to raise awareness about what fishing nets, hooks, plastic and global warming do to these animals.",
      it: "Due settimane al centro di recupero tartarughe marine di Lampedusa: pulizia delle vasche e dei pazienti, assistenza ai chirurghi veterinari e visite guidate al museo per sensibilizzare su ciò che reti da pesca, ami, plastica e riscaldamento globale fanno a questi animali.",
    },
    links: [],
  },
]

const COPY = {
  en: {
    title: "Community & Hackathons | Inglorious Coderz",
    heading: "Community",
    description:
      "Hackathons, open source, free coding schools and volunteering by Inglorious Coderz — including the Byte-Sized Hackathon at SAIT, powered by Inglorious Forge.",
    intro:
      "The purpose of Inglorious Coderz is to build a better world. Code alone won't do it, so we also teach, organize, open-source and volunteer.",
    hackathons: "Hackathons",
    hackathonText:
      "Small teams of 2–4, open to every experience level, one creative challenge and a few hours to explore new tools. Participants vote for the People's Choice Award; the Founder's Choice project is picked by Antony and featured right here, and winners can book a one-on-one tech coaching session.",
    poweredBy: "Powered by",
    organizedBy: "organized by",
    announcement: "Announcement",
    founderChoice: "Founder's Choice",
    tbd: "To be announced after the event. Stay tuned!",
    peoplesChoice: "People's Choice",
    honorableMentions: "Honorable mentions",
    by: "by",
    initiatives: "Giving Back",
  },
  it: {
    title: "Community e hackathon | Inglorious Coderz",
    heading: "Community",
    description:
      "Hackathon, open source, scuole di programmazione gratuite e volontariato di Inglorious Coderz — incluso il Byte-Sized Hackathon al SAIT, powered by Inglorious Forge.",
    intro:
      "Lo scopo di Inglorious Coderz è costruire un mondo migliore. Il codice da solo non basta, quindi insegniamo, organizziamo, rilasciamo open source e facciamo volontariato.",
    hackathons: "Hackathon",
    hackathonText:
      "Piccoli team da 2 a 4 persone, aperti a ogni livello di esperienza, una sfida creativa e qualche ora per esplorare nuovi strumenti. I partecipanti votano il People's Choice Award; il progetto Founder's Choice viene scelto da Antony e presentato proprio qui, e i vincitori possono prenotare una sessione individuale di tech coaching.",
    poweredBy: "Powered by",
    organizedBy: "organizzato da",
    announcement: "Annuncio",
    founderChoice: "Founder's Choice",
    tbd: "Sarà annunciato dopo l'evento. Restate sintonizzati!",
    peoplesChoice: "People's Choice",
    honorableMentions: "Menzioni d'onore",
    by: "di",
    initiatives: "Restituire",
  },
}

export const Community = {
  render(entity, api) {
    const { locale } = entity
    const c = forLocale(COPY, locale)

    return Layout.render(
      {
        locale,
        path: PATH,
        content: html`
          ${Container.render({
            element: "section",
            maxWidth: "xl",
            className: `${page.section} ${page.page}`,
            children: html`
              <h1 class=${page.pageTitle}>${c.heading}</h1>
              <p class=${page.pageIntro}>${c.intro}</p>

              <h2>${c.hackathons}</h2>
              ${hackathons.map((event) =>
                Card.render({
                  className: `${page.highlight} ${styles.hackathon}`,
                  isHoverable: true,
                  title: event.name,
                  subtitle: html`<time datetime=${event.date}
                      >${formatDate(event.date, locale)}</time
                    >
                    · ${event.time} · ${event.place}`,
                  children: html`
                    <p>${c.hackathonText}</p>
                    <p class=${page.cardMeta}>
                      ${c.poweredBy} ${this.renderCredit(event.poweredBy)} ·
                      ${c.organizedBy} ${this.renderCredit(event.organizer)} ·
                      <a
                        href=${event.announcement}
                        target="_blank"
                        rel="noopener"
                        >${c.announcement} →</a
                      >
                    </p>

                    <div class=${styles.winner}>
                      <h4>🏆 ${c.founderChoice}</h4>
                      ${when(
                        event.winner,
                        () => this.renderWinner(event.winner, locale),
                        () => html`<p>${c.tbd}</p>`,
                      )}
                    </div>

                    ${when(
                      event.peoplesChoice,
                      () =>
                        html`<div class=${styles.awards}>
                          <h4>🗳️ ${c.peoplesChoice}</h4>
                          <p>${this.renderEntry(event.peoplesChoice, c)}</p>
                        </div>`,
                    )}
                    ${when(
                      event.honorableMentions?.length,
                      () =>
                        html`<div class=${styles.awards}>
                          <h4>🎖️ ${c.honorableMentions}</h4>
                          <ul>
                            ${event.honorableMentions.map(
                              (entry) =>
                                html`<li>
                                  ${this.renderEntry(entry, c)}${when(
                                    entry.reason,
                                    () =>
                                      html`, ${forLocale(entry.reason, locale)}`,
                                  )}${when(
                                    entry.links?.length,
                                    () =>
                                      html` ·
                                      ${entry.links.map(
                                        (link, i) =>
                                          html`${i ? " · " : ""}<a
                                              href=${link.href}
                                              target="_blank"
                                              rel="noopener"
                                              >${link.label} →</a
                                            >`,
                                      )}`,
                                  )}
                                </li>`,
                            )}
                          </ul>
                        </div>`,
                    )}
                  `,
                }),
              )}

              <h2>${c.initiatives}</h2>
              ${Grid.render({
                minColumnWidth: "20rem",
                gap: "xl",
                children: INITIATIVES.map((item) =>
                  Card.render({
                    isHoverable: true,
                    title: item.title,
                    subtitle: forLocale(item.meta, locale),
                    children: html`<p>${forLocale(item.text, locale)}</p>`,
                    footer: item.links.length
                      ? this.renderLinks(item.links)
                      : undefined,
                  }),
                ),
              })}
            `,
          })}
        `,
      },
      api,
    )
  },

  renderWinner(
    { project, teamName, team = [], description, links = [], images = [] },
    locale,
  ) {
    return html`
      <p>
        <strong>${project}</strong>${when(
          teamName,
          () =>
            html` ${forLocale({ en: "by", it: "di" }, locale)}
              <em>${teamName}</em>`,
        )}${when(team.length, () => html` (${team.join(", ")})`)}
      </p>
      ${when(description, () => html`<p>${forLocale(description, locale)}</p>`)}
      ${when(
        images.length,
        () =>
          html`<div class=${styles.gallery}>
            ${images.map(
              (image) =>
                html`<a href=${image.src} target="_blank" rel="noopener"
                  ><img
                    src=${image.src}
                    alt=${forLocale(image.alt, locale)}
                    loading="lazy"
                    width="1600"
                    height="1200"
                /></a>`,
            )}
          </div>`,
      )}
      ${when(links.length, () => this.renderLinks(links))}
    `
  },

  renderCredit({ name, href }) {
    return html`<a
      class=${styles.credit}
      href=${href}
      target="_blank"
      rel="noopener"
      >${name}</a
    >`
  },

  renderEntry({ project, teamName }, c) {
    return html`<strong>${project}</strong>${when(
        teamName,
        () => html` ${c.by} <em>${teamName}</em>`,
      )}`
  },

  renderLinks(links) {
    return Flex.render({
      element: "p",
      wrap: "wrap",
      gap: "md",
      children: links.map(
        (link) =>
          html`<a href=${link.href} target="_blank" rel="noopener"
            >${link.label} →</a
          >`,
      ),
    })
  },
}

export const metadata = (entity) => {
  const c = forLocale(COPY, entity.locale)
  return pageMeta({
    path: PATH,
    locale: entity.locale,
    title: c.title,
    description: c.description,
  })
}
