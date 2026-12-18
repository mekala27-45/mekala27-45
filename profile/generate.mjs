// Run with Node. Both headers are self-contained and start from a static frame.
import { writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const glyphs = {
  A: ['0011100','0110110','1100011','1100011','1100011','1111111','1111111','1100011','1100011','1100011'],
  J: ['001111','001111','000011','000011','000011','000011','000011','110011','111111','011110'],
  Y: ['1100011','1100011','1100011','0110110','0110110','0011100','0011100','0011100','0011100','0011100'],
  M: ['110000011','111000111','111000111','111101111','110111011','110111011','110010011','110000011','110000011','110000011'],
  E: ['111111','111111','110000','110000','111110','111110','110000','110000','111111','111111'],
  K: ['1100011','1100110','1101100','1111000','1110000','1111000','1101100','1100110','1100011','1100011'],
  L: ['110000','110000','110000','110000','110000','110000','110000','110000','111111','111111'],
}

const themes = {
  dark: {
    base: '#140A0B', edge: '#392022', ink: '#FBF3EC',
    scale: ['#24100F','#3B1719','#6F2026','#AC2D35','#DF4149','#FF5A5E'],
  },
  light: {
    base: '#FBF3EC', edge: '#EAD3CC', ink: '#1E0B0C',
    scale: ['#F3E5DF','#EAD3CC','#E8B0A8','#DA7772','#BF353D','#9A0B10'],
  },
}

const name = 'AJAY MEKALA'
const square = (x,y) => 'M'+x+' '+y+'h9v9h-9z'
const glyph = (letter,rows) => {
  assert(rows.length === 10 && rows.every(r => r.length === rows[0].length))
  const cells = rows.map((r,y) => [...r].map((v,x) => v === '1' ? square(x*10,y*10) : '').join('')).join('')
  return '<path id="'+letter+'" d="'+cells+'"/>'
}
const definitions = Object.entries(glyphs).map(([l,r])=>glyph(l,r)).join('\n')
let cursor = 0
const letters = [...name].map(l => {
  if (l === ' ') { cursor += 27; return '' }
  const x = cursor
  cursor += glyphs[l][0].length*10 + 15
  return '<use xlink:href="#'+l+'" x="'+x+'"/>'
}).join('')
assert(cursor-15 <= 870)

// Two crossing waves on a 25 by 15 contribution grid. Pulse only the
// accent cells in successive bands, leaving the wordmark completely still.
function field(colors) {
  const layers = new Map()
  for (let x=0; x<25; x++) {
    for (let y=0; y<15; y++) {
      const t = x/24
      const wave = 7 + 4.6*Math.cos(t*6.8-0.8)
      const depth = Math.min(Math.abs(y-wave), Math.abs(y+wave-14)+0.65)
      const jitter = ((x*53+y*77+x*y*23)%101)/101
      const weight = 5.1 - 1.5*depth + 2*(jitter-0.4)
      const level = Math.max(0, Math.min(5, Math.round(weight)))
      const phase = (level>=3) ? Math.floor(Math.hypot(x-16, y-7)/2) : -1
      const key = level+':'+phase
      layers.set(key,(layers.get(key) ?? '')+square(x*11,y*11))
    }
  }
  return [...layers].map(([key,d])=>{
    const [level,phase] = key.split(':').map(Number)
    const pulse = phase<0 ? '' : ' class="wave" style="animation-delay:'+(phase*0.19).toFixed(2)+'s"'
    return '<path'+pulse+' fill="'+colors[level]+'" d="'+d+'"/>'
  }).join('\n')
}

function header({base,edge,ink,scale}) {
  const slash = '<tspan fill="'+scale.at(-1)+'">/</tspan>'
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1280 250" width="1280" height="250" role="img" aria-labelledby="title">
<title id="title">Ajay Mekala, Software / Data / AI</title>
<style>@media (prefers-reduced-motion:no-preference){.wave{animation:ripple 6s ease-in-out infinite}}@keyframes ripple{0%,35%,100%{opacity:1}17%{opacity:.58}}</style>
<defs>
${definitions}
</defs>
<rect x="1" y="1" width="1278" height="248" rx="22" stroke="${edge}" stroke-width="2" fill="${base}"/>
<g fill="${ink}" transform="translate(55 49)">${letters}</g>
<text x="55" y="200" xml:space="preserve" fill="${ink}" font-family="Consolas,Menlo,monospace" font-size="36" font-weight="600" letter-spacing="4">SOFTWARE  ${slash}  DATA  ${slash}  AI</text>
<g transform="translate(958 44)">
${field(scale)}
</g>
</svg>\n`
}

for (const [theme,palette] of Object.entries(themes)) {
  const svg = header(palette)
  const file = 'header-'+theme+'.svg'
  writeFileSync(new URL(file, import.meta.url),svg)
  console.log(file,Buffer.byteLength(svg),'bytes')
}
