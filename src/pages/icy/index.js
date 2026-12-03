import "@inglorious/logo/style.css"

import { Logo } from "@inglorious/logo"
import { Card, Container, Flex, Select, Switch } from "@inglorious/ui"
import { html } from "@inglorious/web"

import { Layout } from "@/app/layout/index.js"
import { forLocale, pageMeta } from "@/common/i18n.js"
import page from "@/styles/page.module.css"

import styles from "./style.module.css"

const PATH = "/icy"
const LOGO_SIZE = 256
const DEFAULT_FACES = [
  { image: "I", reverse: false, eye: true },
  { image: "C", reverse: false, eye: false },
]
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")

const COPY = {
  en: {
    title: "Icy, the Inglorious Logo | Make Your Own",
    heading: "Icy",
    description:
      "Play with Icy, the 3D Inglorious Coderz logo, and make your own: pick the letters, flip them, give them an eye.",
    intro: [
      "Meet Icy, our Inglorious Logo! It's a CSS 3D cube with SVG faces that follows your mouse (or your finger on mobile). Its name is Icy because its faces are an “I” and a “C”. Also, its catchphrase is “I see…”",
      "Why don't you make your own Inglorious logo? You can give life to Amy, or Guy, or even Qzy!",
    ],
    yourOwn: "This is your own",
    hint: "Play with the parameters and see it change live.",
    left: "Left side",
    right: "Right side",
    letter: "Letter",
    reverse: "Reverse",
    eye: "Eye",
    builtWith: "Built with",
  },
  it: {
    title: "Icy, l'Inglorious Logo | Crea il tuo",
    heading: "Icy",
    description:
      "Gioca con Icy, il logo 3D di Inglorious Coderz, e crea il tuo: scegli le lettere, ribaltale, dagli un occhio.",
    intro: [
      "Ecco Icy, il nostro Inglorious Logo! È un cubo 3D in CSS con facce SVG che segue il tuo mouse (o il tuo dito su mobile). Si chiama Icy perché le sue facce sono una “I” e una “C”. E il suo tormentone è “I see…”",
      "Perché non crei il tuo Inglorious logo? Puoi dare vita ad Amy, a Guy o persino a Qzy!",
    ],
    yourOwn: "Questo è il tuo",
    hint: "Gioca con i parametri e guardalo cambiare dal vivo.",
    left: "Lato sinistro",
    right: "Lato destro",
    letter: "Lettera",
    reverse: "Ribalta",
    eye: "Occhio",
    builtWith: "Costruito con",
  },
}

/**
 * The page is the logo it customizes: it wraps Logo with the faces' state and
 * the form that changes them.
 */
export const Icy = {
  create(entity) {
    entity.size ??= LOGO_SIZE
    entity.faces ??= DEFAULT_FACES.map((face) => ({ ...face }))
    entity.isScrollPrevented = true
  },

  coordsChange: Logo.coordsChange,

  faceChange(entity, { index, field, value }) {
    entity.faces[index][field] = value
  },

  render(entity, api) {
    const { locale, faces } = entity
    const c = forLocale(COPY, locale)
    const [left, right] = faces
    const name = `${left.image}${right.image.toLowerCase()}y`
    const change = handleChange(entity.id, api)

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
              ${c.intro.map((p) => html`<p class=${page.pageIntro}>${p}</p>`)}
              ${Flex.render({
                className: styles.icy,
                wrap: "wrap",
                align: "center",
                gap: "xl",
                children: html`${Card.render({
                  className: styles.controls,
                  children: html`
                    <form @submit=${(event) => event.preventDefault()}>
                      <p class=${styles.name}>${c.yourOwn} ${name}</p>
                      <p>${c.hint}</p>

                      ${[c.left, c.right].map(
                        (legend, index) => html`
                          ${Flex.render({
                            element: "fieldset",
                            className: styles.face,
                            direction: "column",
                            gap: "md",
                            children: html`<legend>${legend}</legend>
                              ${Select.render({
                                id: `face-${index}-image`,
                                label: c.letter,
                                options: LETTERS,
                                value: faces[index].image,
                                onChange: change(index, "image"),
                              })}
                              ${Switch.render({
                                label: c.reverse,
                                isChecked: faces[index].reverse,
                                onChange: change(index, "reverse"),
                              })}
                              ${Switch.render({
                                label: c.eye,
                                isChecked: faces[index].eye,
                                onChange: change(index, "eye"),
                              })}`,
                          })}
                        `,
                      )}

                      <p class=${page.cardMeta}>
                        ${c.builtWith}
                        <a
                          href="https://www.npmjs.com/package/@inglorious/logo"
                          target="_blank"
                          rel="noopener"
                          >@inglorious/logo</a
                        >
                      </p>
                    </form>
                  `,
                })}
                ${Flex.render({
                  className: styles.stage,
                  justify: "center",
                  align: "center",
                  children: Logo.render(entity),
                })}`,
              })}
            `,
          })}
        `,
      },
      api,
    )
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

function handleChange(entityId, api) {
  return (index, field) => (value) => {
    api.notify(`#${entityId}:faceChange`, { index, field, value })
  }
}
