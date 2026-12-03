import { AppBar, Flex } from "@inglorious/ui"
import { html, nothing } from "@inglorious/web"

import { forLocale, localize, otherLocale } from "@/common/i18n.js"
import page from "@/styles/page.module.css"

import styles from "./style.module.css"

const LOGO_SIZE = 32

const NAV = [
  { path: "/work", label: { en: "Work", it: "Lavori" } },
  { path: "/talks", label: { en: "Talks", it: "Talk" } },
  { path: "/blog", label: { en: "Blog", it: "Blog" } },
  { path: "/community", label: { en: "Community", it: "Community" } },
]

const LABELS = {
  en: {
    switchTo: "Leggi in italiano",
    contact: "Contact",
    skip: "Skip to content",
    rss: "RSS feed",
    privacy: "Privacy",
    cookies: "Cookie preferences",
    icy: "Make your own logo",
  },
  it: {
    switchTo: "Read in English",
    contact: "Contatti",
    skip: "Vai al contenuto",
    rss: "Feed RSS",
    privacy: "Privacy",
    cookies: "Preferenze cookie",
    icy: "Crea il tuo logo",
  },
}

export const template = {
  render(props, api) {
    return this.renderLayout(props, api)
  },

  /**
   * @param {Object} props
   * @param {string} props.locale
   * @param {string} props.path - Locale-agnostic path of the page, e.g. "/talks".
   * @param {import("lit-html").TemplateResult} props.content
   * @param {() => void} props.onConsentOpen
   * @param {Object} api - Only to render the consent banner.
   */
  renderLayout(props, api) {
    // The body is SSX's: the theme classes go on the outermost element here.
    return html`
      <div class="iw-theme-inglorious">
        ${this.renderHeader(props)}
        <div id="content">${props.content}</div>
        ${this.renderFooter(props)} ${api.render("analytics")}
      </div>
    `
  },

  renderHeader({ locale, path }) {
    const labels = forLocale(LABELS, locale)
    const alt = otherLocale(locale)

    return AppBar.render({
      className: styles.header,
      position: "sticky",
      isElevated: false,
      leading: html`<a class=${styles.skipLink} href="#content" data-external
          >${labels.skip}</a
        >
        ${Flex.render({
          element: "a",
          className: styles.brand,
          href: localize("/", locale),
          align: "center",
          gap: "sm",
          children: html`<img
              src="/images/logo.png"
              alt=""
              width=${LOGO_SIZE}
              height=${LOGO_SIZE}
            />
            <span>Inglorious Coderz</span>`,
        })}`,
      children: Flex.render({
        element: "nav",
        className: styles.nav,
        "aria-label": "Main",
        wrap: "wrap",
        gap: "md",
        children: html`${NAV.map((item) =>
            this.renderNavItem({
              ...item,
              locale,
              isActive: isActive(path, item.path),
            }),
          )} <a href="mailto:info@ingloriouscoderz.it">${labels.contact}</a>`,
      }),
      trailing: html`<a
        class=${styles.langSwitch}
        href=${localize(path, alt)}
        hreflang=${alt}
        lang=${alt}
        title=${labels.switchTo}
        >${alt.toUpperCase()}</a
      >`,
    })
  },

  renderNavItem({ path, label, locale, isActive }) {
    return html`<a
      href=${localize(path, locale)}
      class=${isActive ? styles.active : nothing}
      aria-current=${isActive ? "page" : "false"}
      >${forLocale(label, locale)}</a
    >`
  },

  renderFooter({ locale, onConsentOpen }) {
    const labels = forLocale(LABELS, locale)

    return html`
      <footer class=${styles.footer}>
        <p class=${styles.footerLinks}>
          <a
            href="https://github.com/IngloriousCoderz"
            target="_blank"
            rel="noopener"
            >GitHub</a
          >
          ·
          <a href="https://inglorious.dev" target="_blank" rel="noopener"
            >inglorious.dev</a
          >
          ·
          <a href="/feed.xml" data-external>${labels.rss}</a>
          ·
          <a href=${localize("/icy", locale)}>${labels.icy}</a>
        </p>
        <p class=${styles.footerLinks}>
          <a href=${localize("/privacy", locale)}>${labels.privacy}</a>
          ·
          <button
            type="button"
            class=${page.linkButton}
            @click=${onConsentOpen}
          >
            ${labels.cookies}
          </button>
        </p>
        <p>INGLORIOUS CODERZ SRL</p>
        <p>Corso Traiano 3, 10135 Torino TO, Italy</p>
        <p>VAT Code IT12862900011</p>
        <p>SdI Code 10ZKECO</p>
        <p>
          PEC
          <a href="mailto:ingloriouscoderz@legalmail.it"
            >ingloriouscoderz@legalmail.it</a
          >
        </p>
      </footer>
    `
  },
}

function isActive(currentPath, itemPath) {
  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`)
}
