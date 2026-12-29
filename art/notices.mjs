// Include the original notices for the libraries, icons and fonts distributed with the game.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (path) => readFileSync(path, 'utf8').trim()
const { dependencies } = JSON.parse(read('package.json'))
const notices = ['VORTEX\n\n' + read('LICENSE')]
for (const name of Object.keys(dependencies)) {
  const root = 'node_modules/' + name
  const { version } = JSON.parse(read(root + '/package.json'))
  notices.push(name + ' ' + version + '\n\n' + read(root + '/LICENSE'))
}
writeFileSync('dist/NOTICES.txt', notices.join('\n\n========================================\n\n') + '\n')
