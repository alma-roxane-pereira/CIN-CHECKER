import {chromium} from 'playwright'
import { preview } from 'vite'
import bundle from '../node_modules/playwright-core/lib/utilsBundle.js'
const lum = ([r,g,b]) => [r,g,b].reduce((sum,byte,i) => {
  const x = byte/255
  return sum+[0.2126,0.7152,0.0722][i]*(x<=.04045? x/12.92 : ((x+.055)/1.055)**2.4)
},0)
async function contrast(p) {
  await p.mouse.move(0,0)
  await p.evaluate(async()=>{ await document.fonts.ready; window.scrollTo(0,0); await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))) })
  const rects=await p.evaluate(()=>{
    const items=[]
    const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
    let node
    while(node=walk.nextNode()){
      const el=node.parentElement
      if(!node.textContent.trim() || el.closest('.sr-only,script,style,textarea'))continue
      const range=new Range()
      range.selectNodeContents(node)
      const style=getComputedStyle(el)
      // The virtual line margin renders a spare row for partial scrolls.
      // Only sample pixels inside its clip, never the footer underneath.
      const clip=el.closest('.gutter')?.getBoundingClientRect()
      for(const rect of range.getClientRects()){
        const {x,width}=rect
        const y=Math.max(rect.top,clip?.top ?? rect.top)
        const height=Math.min(rect.bottom,clip?.bottom ?? rect.bottom)-y
        if(width>0 && height>0)items.push({x:x+scrollX,y:y+scrollY,width,height,large:parseFloat(style.fontSize)>=24,
           color:style.color.match(/\d+/g).map(Number),label:el.tagName+'.'+el.className})
      }
    }
    return items
  })
  // A line box can include decorations such as the stroke below the title.
  // Only sample backgrounds under glyphs. Changing text fill isolates those
  // pixels even when the actual text colour matches the background.
  const capture=async fill=>bundle.PNG.sync.read(await p.screenshot({
    fullPage:true, style:'*{-webkit-text-fill-color:'+fill+'!important}'
  }))
  const {width,data}=await capture('transparent')
  const black=(await capture('black')).data
  const white=(await capture('white')).data
  for(const r of rects){
    const fg=lum(r.color)
    r.ratio=22
    for(let x=Math.ceil(r.x);x<Math.floor(r.x+r.width);x++)for(let y=Math.ceil(r.y);y<Math.floor(r.y+r.height);y++){
      const pos=4*(x+width*y)
      if(black[pos]===white[pos])continue
      const bg=lum(data.subarray(pos,pos+3))
      r.ratio=Math.min(r.ratio,(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05))
    }
  }
  for(const large of [false,true]) {
    const sorted=rects.filter(r=>r.large===large && r.ratio<=21).sort((a,b)=>a.ratio-b.ratio)
    console.log(large?'large':'normal',sorted.length,sorted[0].label,sorted[0].ratio.toFixed(3),'below',sorted.filter(r=>r.ratio<(large?3:4.5)).length)
    console.log(sorted.filter(r=>r.ratio<(large?3:4.5)).map(r=>[r.label,r.ratio.toFixed(2)]).slice(0,6))
  }
}
const server=await preview({preview:{host:'127.0.0.1',port:4187}})
const b=await chromium.launch({channel:'chrome'})
try{
 // Measure settled colours even when a section has just entered the viewport.
 const p=await b.newPage({reducedMotion:'reduce'})
 await p.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
 await p.addScriptTag({path:'test-results/qa-tools/node_modules/axe-core/axe.min.js'})
 async function scan(state) {
   const result=await p.evaluate(async()=>{
     const r=await axe.run()
     return {axe:axe.version,pass:r.passes.length,review:r.incomplete.map(t=>t.id),violations:r.violations.map(x=>[x.id,x.nodes.length,x.nodes[0].target,x.nodes[0].failureSummary])}
   })
   console.log(state,JSON.stringify(result))
 }
 for (const width of [1440,360]){
   await p.setViewportSize({width,height:900})
   await p.click('.clear')
   await scan(width+' empty')
   await contrast(p)
   if (width===360) {
     await p.click('.nav-link.current')
     await scan('360 menu')
     await p.keyboard.press('Escape')
     await p.click('.preview-toggle')
     await p.click('.switch button:last-child')
     await scan('360 LLPIN example')
     await p.click('.guide-toggle')
     await scan('360 field guide')
     await p.click('.guide-toggle')
     await p.click('.preview-toggle')
   }
   await p.click('.primary')
   await scan(width+' error')
   await p.click('.sample')
   await scan(width+' sample')
   await p.click('.company-lookup')
   await scan(width+' lookup consent')
   await p.route('**/api/company', route => route.fulfill({json:{company:{
     cin:'L17110MH1973PLC019786', name:'Example Company', roc:'RoC Test', status:'Active',
   }}}))
   await p.click('.company-dialog .primary')
   await p.waitForSelector('.company-dialog h3')
   await scan(width+' company details')
   await p.keyboard.press('Escape')
   await p.unroute('**/api/company')
   await p.route('**/api/company', route => route.fulfill({status:404, json:{error:'not_found'}}))
   await p.click('.company-lookup')
   await p.click('.company-dialog .primary')
   await p.getByText(/No exact match/).waitFor()
   await scan(width+' company not found')
   await p.keyboard.press('Escape')
   await p.unroute('**/api/company')
   if (width===360) {
     await p.click('.export-toggle')
     await scan('360 export')
     await p.click('.export-toggle')
   }
   await p.click('.row-toggle')
   await scan(width+' expanded')
   await p.click('.row-edit')
   await scan(width+' editor')
   await p.keyboard.press('Escape')
   await contrast(p)
   console.log('min control height',await p.evaluate(()=>Math.min(...[...document.querySelectorAll('button')].filter(b=>b.checkVisibility()).map(b=>b.getBoundingClientRect().height))))
   if(width===1440){
     console.log('rendered fg/bg',await p.evaluate(()=>['.primary','h1 span','.success','.error','.warning','#hint','textarea','.filters [aria-pressed=true]'].map(s=>{
       const el=document.querySelector(s);const style=getComputedStyle(el)
       return [s,style.fontSize,style.color,style.backgroundColor]
     })))
     const session=await p.context().newCDPSession(p)
     const {nodes}=await session.send('Accessibility.getFullAXTree')
     console.log('AX',nodes.filter(n=>n.name?.value==='Sample results'||n.name?.value==='Enter identifiers'||n.role.value==='table'||n.role.value==='status').map(n=>[n.role.value,n.name.value,n.description?.value,n.properties?.find(v=>v.name==='live')?.value.value]))
   }
   await p.fill('#identifiers','AAA-0000')
   await p.click('.primary')
   await scan(width+' single')
   await p.click('.row-toggle')
   await scan(width+' LLPIN breakdown')
   await p.fill('#identifiers','AAA-0000\nAAA-1234')
   await p.click('.primary')
   await scan(width+' LLPIN batch')
   if (width===360) await p.selectOption('.filter-select select','invalid')
   else await p.click('.filters button:nth-child(3)')
   await scan(width+' no matches')
 }
 for(const width of [390,768,1024]) {
   await p.setViewportSize({width,height:900})
   await p.click('.clear')
   await p.click('.sample')
   console.log('contrast',width)
   await contrast(p)
 }
}finally{await b.close();await server.close()}
