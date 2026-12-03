import "@inglorious/ui/base.css"
import "@inglorious/ui/themes/inglorious.css"
import "@inglorious/ui/app-bar.css"
import "@inglorious/ui/badge.css"
import "@inglorious/ui/button.css"
import "@inglorious/ui/card.css"
import "@inglorious/ui/consent-banner.css"
import "@inglorious/ui/container.css"
import "@inglorious/ui/flex.css"
import "@inglorious/ui/grid.css"
import "@inglorious/ui/select.css"
import "@inglorious/ui/switch.css"
import "@/styles/global.css"
import "@/styles/theme.css"

import { template } from "./template.js"

/**
 * The site shell: header, footer and consent banner around a page's content.
 * Pages call `Layout.render({ locale, path, content }, api)`.
 */
export const Layout = {
  ...template,

  render(props, api) {
    return this.renderLayout(
      {
        ...props,
        onConsentOpen: () => api.notify("#analytics:analyticsAsk"),
      },
      api,
    )
  },
}
