// Generate GitHub-ready image links in both themes. Link each <picture>
// from the README so the whole tile remains clickable on GitHub.
import { writeFileSync } from 'node:fs'

const themes = {
  dark: {
    base: '#140A0B', edge: '#392022', ink: '#FBF3EC', secondary: '#DDC3C0',
    scale: ['#24100F','#3B1719','#6F2026','#AC2D35','#DF4149','#FF5A5E'],
  },
  light: {
    base: '#FBF3EC', edge: '#EAD3CC', ink: '#1E0B0C', secondary: '#624244',
    scale: ['#F3E5DF','#EAD3CC','#E8B0A8','#DA7772','#BF353D','#9A0B10'],
  },
}

// Each decorative field consists of a distance function and a wave direction.
const projects = [
  {
    name: 'Frontdesk', field: 'BACKEND',
    result: '50 requests, 1 booking', detail: 'Local concurrency test',
    pattern: (x,y) => {
      const branches = Math.max(0, Math.round((2-x)*0.6))
      return [Math.min(Math.abs(y)+0.4, Math.abs(Math.abs(y)-branches)), x+6]
    },
  },
  {
    name: 'Northstar', field: 'ANALYTICS',
    result: '99,433 orders', detail: 'Olist sales dashboard',
    pattern: (x,y) => {
      const arms = Math.min(Math.abs(x), Math.abs(y))
      const diagonal = Math.abs(Math.abs(x)-Math.abs(y))
      const r = Math.hypot(x,y)
      return [Math.min(arms+0.13*r, diagonal+0.23*r),r]
    },
  },
  {
    name: 'Hardcase', field: 'MACHINE LEARNING',
    result: '300 test queries', detail: 'Scientific search',
    pattern: (x,y) => {
      const r = Math.hypot(x,y)
      return [Math.min(r*1.45, Math.abs(r-4.75)),9-r]
    },
  },
  {
    name: 'Trajectory', field: 'AI EVALUATION',
    result: '120 agent runs', detail: '5 models, 12 tasks',
    pattern: (x,y) => {
      const bend = 2.25*Math.sin(x*0.69)
      return [Math.min(Math.abs(y-bend-2.3), Math.abs(y-bend+2.3)+0.4),x+6]
    },
  },
]

function mosaic(pattern,colors) {
  const areas = new Map()
  for (let x=-6; x<=6; x++) {
    for (let y=-6; y<=6; y++) {
      const [distance,travel] = pattern(x,y)
      const level = Math.max(0,Math.min(5,Math.round(5.3-2.61*distance)))
      const band = level<3 ? -1 : Math.round(travel/2)
      const key = level+':'+band
      const square = 'M'+(x+6)*13+' '+(y+6)*13+'h11v11h-11z'
      areas.set(key,(areas.get(key) ?? '')+square)
    }
  }
  return [...areas].map(([key,d])=>{
    const [level,band] = key.split(':').map(Number)
    const motion = band<0 ? '' : ' class="wave" style="animation-delay:'+(band*0.22).toFixed(2)+'s"'
    return '<path'+motion+' fill="'+colors[level]+'" d="'+d+'"/>'
  }).join('\n')
}

function tile({name,field,result,detail,pattern},{base,edge,ink,secondary,scale}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 230" width="630" height="230" role="img" aria-labelledby="title">
<title id="title">${name}, ${field}. ${result}. ${detail}.</title>
<style>@media (prefers-reduced-motion:no-preference){.wave{animation:ripple 6s ease-in-out infinite}}@keyframes ripple{0%,35%,100%{opacity:1}17%{opacity:.54}}</style>
<rect x="1" y="1" width="628" height="228" rx="22" stroke="${edge}" stroke-width="2" fill="${base}"/>
<g font-family="Segoe UI,Arial,Helvetica,sans-serif" fill="${ink}">
<text x="31" y="66" font-size="44" letter-spacing="-1" font-weight="700">${name}</text>
<text x="33" y="103" font-family="Consolas,Menlo,monospace" font-size="24" font-weight="600" letter-spacing="1.75" fill="${secondary}">${field}</text>
<text x="31" y="156" font-size="32" font-weight="700" fill="${scale.at(-1)}">${result}</text>
<text x="32" y="194" font-size="27" fill="${secondary}">${detail}</text>
</g>
<g transform="translate(431 31)">${mosaic(pattern,scale)}</g>
</svg>\n`
}

for (const project of projects) {
  for (const [theme,palette] of Object.entries(themes)) {
    const out = project.name.toLowerCase()+'-'+theme+'.svg'
    const svg = tile(project,palette)
    writeFileSync(new URL(out, import.meta.url),svg)
    console.log(out,Buffer.byteLength(svg),'bytes')
  }
}
