// Convert a production build to a file that can also be opened directly with file://.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (path) => readFileSync('dist/' + path, 'utf8')
const data = (path) => {
  const mime = { svg: 'image/svg+xml', woff2: 'font/woff2', jpg: 'image/jpeg' }[path.split('.').at(-1)]
  return 'data:' + mime + ';base64,' + readFileSync('dist/' + path).toString('base64')
}
// Standalone files never fetch icons or a web app manifest from a server.
const html = read('index.html')
  .replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]*>/g, '')
  .replace(
    '</head>',
    () =>
      '<script type="text/plain" id="licenses">' +
      read('NOTICES.txt').replace(/<\/script/gi, '<\\/script') +
      '</script>\n</head>',
  )
  .replace(
    /<script type="module" crossorigin src="(.*?)"><\/script>/,
    (_, path) => '<script type="module">' + read(path).replaceAll('</script', '<\\/script') + '</script>',
  )
  .replace(
    /<link rel="stylesheet" crossorigin href="(.*?)">/,
    (_, path) =>
      '<style>' +
      read(path).replace(/url\(\/?([^()]+?\.(?:woff2|jpg))\)/g, (_, asset) => 'url(' + data(asset) + ')') +
      '</style>',
  )
  .replaceAll('./v.svg', data('v.svg'))
writeFileSync('dist/Vortex.html', html)
