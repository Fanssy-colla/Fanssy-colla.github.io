const works=[
 ['我的海盐小岛','在线试玩','title','https://clever-dango-74c822.netlify.app/'],
 ['游戏角色原画作品集','原画 · PDF','art','assets/art.pdf'],
 ['我的海盐小岛','游戏策划案','title','SeHKwqMSFi4Rfnk4OmhcRzb9nzh',2],
 ['星露谷物语','农业生产与资源循环','01','LrOEw4y4ziZyy4kR7ndcnG1Qnvd',0],
 ['舒舒服服小岛时光','海岛场景与整体体验','02','XoWAwOM4riMi6ak8ziEc9c6pnhg',1],
 ['双模式实机演示','游戏视频','title','https://b23.tv/9ZIIsL7']]

const nav=document.querySelector('nav'),sections=[...document.querySelectorAll('section')]
const icons=['M3 8h18v12H3z M8 8V4h8v4 M3 13h18 M12 12v3','M2 9l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6 M22 9v8','M3 5h7l2 3h9v12H3z','M8 6h8q4 0 5 7l1 5q-1 4-5-1l-1-2H8l-2 3q-4 4-4-1l1-5q1-6 5-6z M6 11h4 M8 9v4 M15 12h1 M18 10h1','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z']
icons.push('M7 3h10v6a5 5 0 0 1-10 0z M7 5H3q0 6 4 6 M17 5h4q0 6-4 6 M12 14v6 M7 21h10')
icons.splice(3,0,icons.pop())
icons.splice(1,0,'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z')
icons.splice(3,0,'M4 4h16v16H4z M8 2v4 M16 2v4 M4 9h16 M8 14l3 3 5-5')
sections.forEach((s,i)=>{
 s.dataset.index=String(i+1).padStart(2,"0")
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
 nav.insertAdjacentHTML('beforeend','<a href="#'+s.id+'">'+icon+s.querySelector('h2').textContent+'</a>')
 s.querySelector('h2').insertAdjacentHTML('afterbegin',icon)
})
document.querySelectorAll('[data-link]').forEach(a=>{
 const w=works[a.dataset.link];a.href=w[4]==null?w[3]:'https://my.feishu.cn/wiki/'+w[3];a.target='_blank';a.rel='noopener'
})
const fourPointStar='M0 -24 C3 -6 6 -3 24 0 C6 3 3 6 0 24 C-3 6 -6 3 -24 0 C-6 -3 -3 -6 0 -24Z'
for(const link of nav.children) link.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" class="berry" viewBox="-28 -28 56 56" style="transform:none"><path d="${fourPointStar}" fill="#002fa7" stroke="none"/></svg>`)
const menu=document.querySelector('#menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰';if(open)highlight()}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
function highlight(){
 let current=sections.filter(s=>s.getBoundingClientRect().top<=110).pop()||sections[0]
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2){
  const linked=sections.find(s=>'#'+s.id===location.hash)
  current=linked && linked.getBoundingClientRect().top>=-1 ? linked : sections.at(-1)
 }
 for(const a of nav.children){
  const active=a.hash==='#'+current.id
  a.classList.toggle('active',active)
  if(active){
   a.setAttribute('aria-current','location')
   if(a.offsetHeight)nav.style.setProperty('--y',a.offsetTop+'px')
  }else a.removeAttribute('aria-current')
 }
}
onhashchange=onscroll=onresize=highlight;highlight()
const modal=document.querySelector('dialog')

for(const button of document.querySelectorAll('.shot')){
 button.onclick=()=>{
  const source=button.querySelector('img'),target=modal.querySelector('img')
  target.src=source.src;target.alt=source.alt

  modal.showModal()
 }
}
modal.onclick=()=>modal.close()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380});reveal.unobserve(target)}
 }))
 sections.forEach(s=>reveal.observe(s))
}

// B03-06, original 1440 × 900 coordinates
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const waves=(x,y)=>`<g fill="#fff">${repeat(88,i=>{let t=i/87;return `<rect x="${x+i*3}" y="${y+32*Math.sin(i/11)-i*.7}" width="${1.5+1.4*Math.sin(i/8)}" height="${65+35*Math.cos(i/8)+t*80}"/>`})}</g>`
document.body.insertAdjacentHTML('afterbegin',`<svg class="painting" aria-hidden="true">
<g id="sphere"><defs><pattern id="lines" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M1 0v4" stroke="#002fa7" stroke-width="1"/></pattern></defs>
<g transform="translate(300 50) scale(.75)"><defs><clipPath id="cut"><rect x="1015" width="365" height="395" rx="182"/></clipPath></defs>
<g clip-path="url(#cut)">
<rect x="1015" width="365" height="395" fill="#002fa7"/>
<image href="assets/orbit.png" x="1012" y="18" width="380" height="380" style="filter:grayscale(1) invert(1) contrast(1.35);mix-blend-mode:screen"/>
<defs>
<radialGradient id="blank" cx=".6" cy=".33" r=".74"><stop stop-color="#fff"/><stop offset=".7" stop-color="#f7faff"/><stop offset="1" stop-color="#b5c8f0"/></radialGradient>
</defs>
<path fill="url(#blank)" d="M1088 80 Q1094 62 1106 55 C1122 69 1139 50 1147 28 L1160 27 Q1195 31 1212 68 Q1228 112 1195 140 Q1175 157 1151 157 Q1110 156 1093 119 Q1085 102 1088 80Z"/>
<rect x="1015" width="365" height="395" fill="url(#lines)" opacity=".8"/>
</g>
<ellipse cx="1197" cy="195" rx="237" ry="52" transform="rotate(-26 1197 195)" stroke="#151515" fill="none"/>
<circle cx="1391" cy="85" r="7"/>
<path d="${fourPointStar}" transform="translate(1352 310) scale(1.14)" fill="#002fa7" stroke="white" stroke-width="3.5" stroke-linejoin="round"/>
</g></g>
<g id="paperclip"><g transform="rotate(-10) scale(.92)"><g stroke="#123bcd" fill="none" stroke-width="3" stroke-linejoin="round"><path d="M-23 1l2-24 42 2 2 21z M-11 -3Q-5 10-14 24Q-16 33 1 32T14 23Q6 8 12-4Z"/></g></g></g>
</svg>`)
document.querySelector('aside').insertAdjacentHTML('beforeend',`<svg class="waves" aria-hidden="true" viewBox="0 600 280 200">${waves(9,684)}</svg>`)
const work=document.querySelector('#work'),header=document.querySelector('header')
const paperPanels = document.querySelectorAll('#work,#projects,#games')
for(const panel of paperPanels){
 panel.insertAdjacentHTML('beforeend', '<svg class="paper-divider" aria-hidden="true" viewBox="280 533 1160 64" preserveAspectRatio="none"><path d="M397 560 C348 522 317 547 334 566 C381 617 1357 517 1383 553 C1390 563 1346 582 1324 586 L1343 564 L1379 580 L1350 549" stroke="#143dbe" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>')
}
function positionArt(){
 const rect=work.getBoundingClientRect(),width=rect.width
 const top=work.offsetTop,bottom=top+work.offsetHeight
 const small=width<820
 const scale=small ? Math.min(.41,width/1000) : Math.min(.65,(width-610)/710,top/340)
 const x=small ? rect.left+width/2 : rect.right-240*scale
 const y=small ? top-190*scale-12 : Math.max(105*scale,top*.50)
 document.querySelector('#sphere').setAttribute('transform',`translate(${x} ${y}) scale(${scale}) translate(-1200 -200)`)
 document.querySelector('#paperclip').setAttribute('transform',`translate(${small?rect.right-48:rect.left+width*646/1160} ${top}) scale(${small?.72:1})`)
 const height = 64*Math.min(1,width/700)
 for(const divider of document.querySelectorAll('.paper-divider')){
   divider.style.height=height+'px'
   divider.style.bottom=-(height/2+1)+'px'
 }
 document.querySelector('.painting').style.height=(bottom+34)+'px'
}
const resizeArt=new ResizeObserver(()=>{positionArt();highlight()})
resizeArt.observe(work);resizeArt.observe(header);positionArt()


// 使用原轨道的弧长生成匀速循环，切换减少动态效果时恢复静态稿。
const track = document.querySelector('#sphere ellipse')
const satellite = track.nextElementSibling
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
const motion = []
function setArtworkMotion() {
  motion.splice(0).forEach(animation => animation.cancel())
  if (motionPreference.matches) return
  const length = track.getTotalLength()
  const rotation = track.transform.baseVal.getItem(0).matrix
  const point = distance => track.getPointAtLength(distance % length).matrixTransform(rotation)
  const x = satellite.cx.baseVal.value, y = satellite.cy.baseVal.value
  let start = 0, best = Infinity
  for (let i = 0; i < length; i++) {
    const p = point(i), delta = Math.hypot(p.x-x, p.y-y)
    if (delta < best) { best = delta; start = i }
  }
  const orbit = Array.from({length:721}, (_, i) => {
    const p = point(start + length*i/720)
    return {transform:'translate('+(p.x-x)+'px,'+(p.y-y)+'px)'}
  })
  motion.push(satellite.animate(orbit,{duration:20000,iterations:Infinity}))
  document.querySelectorAll('.waves rect').forEach((bar,i)=>{
    const frames = Array.from({length:49}, (_,n)=>{
      const phase = n*Math.PI/24
      const dy = 9*(Math.sin(i/14-phase)-Math.sin(i/14))
      return {transform:'translateY('+dy+'px)'}
    })
    motion.push(bar.animate(frames,{duration:9500,iterations:Infinity}))
  })
}
motionPreference.addEventListener('change',setArtworkMotion)
setArtworkMotion()

// 沿用格纸、长尾夹和手绘线条，在标题留白中放置装饰。
const sketches = {
  projects:'M5 37 Q45 9 99 24 T198 15 L179 10 M198 15 L186 31',
  awards:'M45 31 Q79 24 106 28 L115 4 L122 24 L148 17 L128 33 L139 51 L116 39 L99 49 L105 32 Q69 30 28 41',
  games:'',
  skills:'M48 8 L25 28 L50 45 M80 48 L103 5 M130 10 L156 25 L132 44 M15 50 Q96 44 191 50'
}
for(const [id,path] of Object.entries(sketches)){
  const panel=document.getElementById(id)
  if(path) panel.querySelector('h2').insertAdjacentHTML('beforeend',
    '<svg aria-hidden="true" class="sketch" viewBox="0 0 205 56"><path d="'+path+'"/></svg>')
  if(id==='projects'||id==='games'){
    panel.insertAdjacentHTML('beforeend','<svg aria-hidden="true" class="margin-clip" viewBox="-30 -30 60 70">'+document.querySelector('#paperclip g g').outerHTML+'</svg>')
  }
}

// Use the two original embedded JPEG streams in the portfolio, without recompression.
async function renderPortfolio(){
 const panel=document.querySelector('.art-preview')
 try{
  const response=await fetch('assets/art.pdf')
  if(!response.ok)throw Error()
  const file=await response.blob()
  for(const [i,[start,size]] of [[287,3842620],[3843070,6103275]].entries()){
   const img=panel.querySelectorAll('img')[i]
   img.src=URL.createObjectURL(file.slice(start,start+size,'image/jpeg'))
   await img.decode()
   URL.revokeObjectURL(img.src)
  }
 }catch{panel.hidden=true}
}
renderPortfolio()
