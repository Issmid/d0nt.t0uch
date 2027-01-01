
const $=id=>document.getElementById(id),pic=$('pic'),ctx=pic.getContext('2d',{willReadFrequently:true})
let src,base,seq=0
function render(){
 $('amount').textContent=$('alpha').value+'%'
 $('save').disabled=true
 if(!src)return
 const name=$('owner').value.trim(),scale=$('limit').checked?Math.min(1,1600/Math.max(src.width,src.height)):1
 pic.width=Math.max(1,Math.round(src.width*scale));pic.height=Math.max(1,Math.round(src.height*scale))
 const w=pic.width,h=pic.height
 ctx.imageSmoothingQuality='high';ctx.drawImage(src,0,0,w,h)
 $('info').textContent=base+'  ·  '+src.width+' × '+src.height+' → '+w+' × '+h+' px'
 if(!name){$('info').textContent+='  ·  Isi nama kreator';return}
 if(!$('visible').checked&&!$('secret').checked){$('info').textContent+='  ·  Pilih tanda kreator';return}
 if($('visible').checked){
 ctx.save();ctx.globalCompositeOperation='source-atop';ctx.translate(w/2,h/2);ctx.rotate(-.38)
 const size=Math.max(1,Math.min(w,h)/23),step=size*10
 ctx.font='bold '+size+'px Segoe UI';ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=$('alpha').value/100;ctx.fillStyle='white';ctx.lineWidth=size*.07;ctx.strokeStyle='black'
 const n=Math.min(60,Math.ceil(Math.hypot(w,h)/step))
 for(let i=-n;i<=n;i++)for(let j=-n*2;j<=n*2;j++){let args=['© '+name,step*(i+(j%2)*.5),step*j/2,step*.82];ctx.strokeText(...args);ctx.fillText(...args)}
 ctx.restore()
 }
 try{if($('secret').checked){const frame=ctx.getImageData(0,0,w,h);mark(frame.data,name);ctx.putImageData(frame,0,0)}
 $('save').disabled=false}catch(e){$('info').textContent=e.message}
}
async function openImage(f){
 if(!f)return
 const id=++seq
 src?.close();src=null;$('save').disabled=true;pic.hidden=true;$('hint').hidden=false;$('read').textContent=''
 try{
 if(!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error()
 const img=await createImageBitmap(f)
 if(id!==seq){img.close();return}
 if(img.width*img.height>32000000||Math.max(img.width,img.height)>16384){img.close();$('info').textContent='Batas gambar 32 MP dan 16384 px per sisi.';return}
 pic.width=img.width;pic.height=img.height;ctx.drawImage(img,0,0)
 const tag=mark(ctx.getImageData(0,0,img.width,img.height).data)
 $('read').textContent=tag?'Nama pada file masukan: '+tag:'Tanda d0nt.T0uch tidak terdeteksi pada file masukan.'
 base=f.name.replace(/\.[^.]+$/,'');src=img;pic.hidden=false;$('hint').hidden=true;render()
 }catch{if(id===seq)$('info').textContent='Gagal membaca gambar. Pilih PNG, JPG atau WebP.'}
}
$('choose').onclick=$('stage').onclick=()=>$('file').click()
$('file').onchange=e=>{openImage(e.target.files[0]);e.target.value=''}
window.ondragover=e=>e.preventDefault();window.ondrop=e=>{e.preventDefault();openImage(e.dataTransfer.files[0])}
for(const k of ['owner','visible','alpha','limit','secret'])$(k).oninput=render
$('save').onclick=()=>{const a=document.createElement('a');a.download=base+'-publik.png';pic.toBlob(blob=>{if(!blob){$('info').textContent='Ekspor gagal';return}a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)},'image/png')}
async function check(){
 if($('check').disabled)return
 $('check').disabled=true;$('news').textContent='Memeriksa…'
 const rows=await Promise.all(releaseSources.map(async repo=>{
 try{
 const r=await fetch('https://api.github.com/repos/'+repo+'/releases/latest',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 const v=(await r.json()).tag_name
 if(!v)throw Error()
 let status='Versi terbaru'
 try{const prev=localStorage.getItem(repo);if(prev&&prev!==v)status='Berubah dari '+prev;localStorage.setItem(repo,v)}catch{}
 const a=document.createElement('a');a.href='https://github.com/'+repo+'/releases/latest';a.target='_blank';a.rel='noreferrer';a.textContent=repo+' · '+status+' → '+v;return a
 }catch{return document.createTextNode(repo+' · Gagal mengecek rilis. Coba lagi nanti.')}
 }))
 $('news').replaceChildren(...rows.flatMap(row=>[row,document.createElement('br')]));$('check').disabled=false
}
$('check').onclick=check
try{$('auto').checked=localStorage.getItem('auto')==='yes'}catch{}
$('auto').onchange=()=>{try{localStorage.setItem('auto',$('auto').checked?'yes':'no')}catch{$('news').textContent='Preferensi tidak dapat disimpan.'}if($('auto').checked)check()}
if($('auto').checked)check()
setInterval(()=>{if($('auto').checked)check()},86400000)

const repoLink = document.querySelector('meta[name="repository"]').content
if(/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repoLink)){
 const url='https://github.com/'+repoLink
 $('repo').href=url
 $('ideas').href=url+'/issues/new'
 $('join').hidden=false
}
