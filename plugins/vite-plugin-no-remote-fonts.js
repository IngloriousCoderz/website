// The Inglorious UI theme loads Orbitron and Oxanium from Google Fonts. This
// site self-hosts them (see src/styles/fonts.css): drop the remote import, so
// no request reaches Google before the visitor consents to anything.
const THEME = /@inglorious\/ui\/src\/styles\/themes\/[\w-]+\.css$/
const GOOGLE_FONTS_IMPORT =
  /@import\s+url\(["']?https:\/\/fonts\.googleapis\.com[^)]*\)\s*;?/g

export function noRemoteFontsPlugin() {
  return {
    name: "ic-no-remote-fonts",
    enforce: "pre",

    transform(code, id) {
      const [file] = id.split("?")
      if (!THEME.test(file)) return
      return { code: code.replace(GOOGLE_FONTS_IMPORT, ""), map: null }
    },
  }
}
