import fs from 'fs'

const content = fs.readFileSync('c:/Users/navy1/Downloads/tradesite-studio (1).jsx', 'utf8')
const start = content.indexOf('const CSS = `') + 'const CSS = `'.length
const end = content.indexOf('`;', start)
fs.writeFileSync('src/styles/studio.css', content.slice(start, end))
