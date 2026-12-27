const VERSION='32ca2612272147'
const PREFIX='fiszka-offline-'
const CACHE=PREFIX+VERSION
const pages=['','kolej/','angielski/','wloski/','hiszpanski/','motocykl/','samochod/','stopnie/','chemia/','biologia/','pierwiastki/','wedkarstwo/','myslistwo/','patent/','pomoc/','konie/','po/','pielegniarstwo/','prowadzacy/','instruktor/','telefon/']
const files=['itBasics.png','esBasics.png','enBasics.png','itWords.png','esWords.png','enWords.png','prowadzacy/kurs.json','instruktor/kurs.json','pielegniarstwo/kurs.json','po/kurs.json','konie/kurs.json','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
const url=path=>new URL(path,self.registration.scope).href
const complete=url('offline-ready')
const stored=new Set([...pages,...files,...["A15.webp", "A7.webp", "B2.webp", "B20.webp", "B21.webp", "B25.webp", "B3.webp", "B35.webp", "B36.webp", "B4.webp", "C12.webp", "C2.webp", "D1.webp", "aidKit.webp", "auto.webp", "bioCell.webp", "bioChain.webp", "bioCross.webp", "bioFish.webp", "bioFlow.webp", "bioFlower.webp", "bioLeaf.webp", "bioLegs.webp", "bioPulse.webp", "bioStepCross.webp", "bioStepDiversity.webp", "bioStepForms.webp", "bioStepFrog.webp", "bioStepGlucose.webp", "bioStepGrowth.webp", "bioStepInsect.webp", "bioStepKey.webp", "bioStepLeaf.webp", "bioStepLungs.webp", "bioStepPots.webp", "bioStepPulse.webp", "bioStepReflex.webp", "bioStepRoot.webp", "bioStepStages.webp", "bioStepTemp.webp", "bioStepTendon.webp", "bioStepTransport.webp", "bioStepTree.webp", "bioStepWeb.webp", "chAtom.webp", "chEthanol.webp", "chEthene.webp", "chLab.webp", "chMix.webp", "chPH.webp", "chReaction.webp", "chStepAcid.webp", "chStepAir.webp", "chStepBalance.webp", "chStepBase.webp", "chStepBracket.webp", "chStepChain.webp", "chStepEster.webp", "chStepGraph.webp", "chStepIon.webp", "chStepPeptide.webp", "chStepSalt.webp", "chStepVolume.webp", "chVolume.webp", "chWater.webp", "droga1.webp", "droga10.webp", "droga11.webp", "droga12.webp", "droga13.webp", "droga14.webp", "droga15.webp", "droga16.webp", "droga17.webp", "droga18.webp", "droga19.webp", "droga2.webp", "droga20.webp", "droga21.webp", "droga22.webp", "droga23.webp", "droga24.webp", "droga3.webp", "droga4.webp", "droga5.webp", "droga6.webp", "droga7.webp", "droga8.webp", "droga9.webp", "elTable.webp", "fishAsp.webp", "fishBalance.webp", "fishBarbel.webp", "fishBream.webp", "fishBurbot.webp", "fishCarp.webp", "fishCatfish.webp", "fishChub.webp", "fishDepth.webp", "fishEel.webp", "fishGrayling.webp", "fishLake.webp", "fishLures.webp", "fishMeasure.webp", "fishPerch.webp", "fishPike.webp", "fishRig.webp", "fishRoach.webp", "fishRudd.webp", "fishTench.webp", "fishTrout.webp", "fishZander.webp", "fuji.webp", "giza.webp", "huntAntlers.webp", "huntBadger.webp", "huntBoar.webp", "huntFallow.webp", "huntFox.webp", "huntHare.webp", "huntHoof.webp", "huntJump.webp", "huntMallard.webp", "huntMarten.webp", "huntMoose.webp", "huntPartridge.webp", "huntPaw.webp", "huntPheasant.webp", "huntPigeon.webp", "huntRabbit.webp", "huntRam.webp", "huntRoe.webp", "huntStag.webp", "huntTeal.webp", "huntWood.webp", "london.webp", "moto.webp", "motoDroga1.webp", "motoDroga10.webp", "motoDroga11.webp", "motoDroga12.webp", "motoDroga13.webp", "motoDroga14.webp", "motoDroga15.webp", "motoDroga16.webp", "motoDroga17.webp", "motoDroga18.webp", "motoDroga19.webp", "motoDroga2.webp", "motoDroga20.webp", "motoDroga21.webp", "motoDroga22.webp", "motoDroga23.webp", "motoDroga24.webp", "motoDroga3.webp", "motoDroga4.webp", "motoDroga5.webp", "motoDroga6.webp", "motoDroga7.webp", "motoDroga8.webp", "motoDroga9.webp", "patentTarget.webp", "rio.webp", "rn01.webp", "rn02.webp", "rn03.webp", "rn04.webp", "rn05.webp", "rn06.webp", "rn07.webp", "rn08.webp", "rn09.webp", "rn10.webp", "rn11.webp", "rn12.webp", "rn13.webp", "rn14.webp", "rn15.webp", "rn16.webp", "rn17.webp", "rn18.webp", "rn19.webp", "rn20.webp", "rn21.webp", "rn22.webp", "rome.webp", "rp01.webp", "rp02.webp", "rp03.webp", "rp04.webp", "rp05.webp", "rp06.webp", "rp07.webp", "rp08.webp", "rp09.webp", "rp10.webp", "rp11.webp", "rp12.webp", "rp13.webp", "rp14.webp", "rp15.webp", "rp16.webp", "rp17.webp", "rs01.webp", "rs02.webp", "rs03.webp", "rs04.webp", "rs05.webp", "rs06.webp", "rs07.webp", "rs08.webp", "rs09.webp", "rs10.webp", "rs11.webp", "rs12.webp", "rs13.webp", "rs14.webp", "rs15.webp", "rs16.webp", "rs17.webp", "rs18.webp", "rs19.webp", "rw01.webp", "rw02.webp", "rw03.webp", "rw04.webp", "rw05.webp", "rw06.webp", "rw07.webp", "rw08.webp", "rw09.webp", "rw10.webp", "rw11.webp", "rw12.webp", "rw13.webp", "rw14.webp", "rw15.webp", "rw16.webp", "rw17.webp", "rw18.webp", "rw19.webp", "rw20.webp", "rw21.webp", "rw22.webp", "rw23.webp", "sevilla.webp", "ie1/r100a.png", "ie1/r101a.png", "ie1/r101b.png", "ie1/r102a.png", "ie1/r107a.png", "ie1/r107b.png", "ie1/r111b.png", "ie1/r111c.png", "ie1/r111f.png", "ie1/r111k.png", "ie1/r112b.png", "ie1/r112c.png", "ie1/r112d.png", "ie1/r113b.png", "ie1/r113d.png", "ie1/r113g.png", "ie1/r113h.png", "ie1/r114c.png", "ie1/r114d.png", "ie1/r114e.png", "ie1/r114f.png", "ie1/r115a.png", "ie1/r117a.png", "ie1/r117b.png", "ie1/r117c.png", "ie1/r118c.png", "ie1/r119a.png", "ie1/r120a.png", "ie1/r121a.png", "ie1/r122a.png", "ie1/r124a.png", "ie1/r125a.png", "ie1/r126a.png", "ie1/r126b.png", "ie1/r128a.png", "ie1/r128b.png", "ie1/r128c.png", "ie1/r128d.png", "ie1/r129a.png", "ie1/r129b.png", "ie1/r129c.png", "ie1/r129d.png", "ie1/r12a.png", "ie1/r12b.png", "ie1/r132a.png", "ie1/r132b.png", "ie1/r133a.png", "ie1/r134a.png", "ie1/r135a.png", "ie1/r13a.png", "ie1/r13b.png", "ie1/r140a.png", "ie1/r140b.png", "ie1/r141a.png", "ie1/r142a.png", "ie1/r143a.png", "ie1/r143b.png", "ie1/r144a.png", "ie1/r144b.png", "ie1/r145a.png", "ie1/r146a.png", "ie1/r149a.png", "ie1/r14a.png", "ie1/r14b.png", "ie1/r150b.png", "ie1/r152a.png", "ie1/r154a.png", "ie1/r154b.png", "ie1/r155a.png", "ie1/r156a.png", "ie1/r157a.png", "ie1/r157b.png", "ie1/r158a.png", "ie1/r160a.png", "ie1/r161a.png", "ie1/r162c.png", "ie1/r162f.png", "ie1/r163a.png", "ie1/r165a.png", "ie1/r167a1.png", "ie1/r167a2.png", "ie1/r169a1.png", "ie1/r169a2.png", "ie1/r169a3.png", "ie1/r16a.png", "ie1/r170a1.png", "ie1/r170a2.png", "ie1/r170a3.png", "ie1/r172a1.png", "ie1/r172a2.png", "ie1/r172a3.png", "ie1/r173a1.png", "ie1/r173a2.png", "ie1/r173a3.png", "ie1/r175a1.png", "ie1/r175a2.png", "ie1/r175a3.png", "ie1/r176a1.png", "ie1/r176a2.png", "ie1/r176a3.png", "ie1/r177a.png", "ie1/r178a.png", "ie1/r178b.png", "ie1/r179a.png", "ie1/r179b.png", "ie1/r17a.png", "ie1/r17b.png", "ie1/r180a.png", "ie1/r182a.png", "ie1/r183a.png", "ie1/r184a.png", "ie1/r185a.png", "ie1/r186a.png", "ie1/r187a.png", "ie1/r188a.png", "ie1/r189a.png", "ie1/r190a.png", "ie1/r192a.png", "ie1/r194a.png", "ie1/r197a.png", "ie1/r198a.png", "ie1/r199a.png", "ie1/r19a.png", "ie1/r19b.png", "ie1/r200a.png", "ie1/r200b.png", "ie1/r200c.png", "ie1/r201a.png", "ie1/r202a.png", "ie1/r205a.png", "ie1/r20a.png", "ie1/r20b.png", "ie1/r213a.png", "ie1/r213b.png", "ie1/r218a.png", "ie1/r218b.png", "ie1/r22a.png", "ie1/r22b.png", "ie1/r231a.png", "ie1/r232a.png", "ie1/r238a1.png", "ie1/r238a2.png", "ie1/r238a3.png", "ie1/r239a1.png", "ie1/r239a2.png", "ie1/r239a3.png", "ie1/r239b1.png", "ie1/r239b2.png", "ie1/r239b3.png", "ie1/r23a.png", "ie1/r23b.png", "ie1/r240a1.png", "ie1/r240a2.png", "ie1/r240a3.png", "ie1/r241a1.png", "ie1/r241a2.png", "ie1/r241a3.png", "ie1/r241b1.png", "ie1/r241b2.png", "ie1/r241b3.png", "ie1/r242a.png", "ie1/r242b.png", "ie1/r243a.png", "ie1/r244a.png", "ie1/r244b.png", "ie1/r244c.png", "ie1/r246a.png", "ie1/r246b.png", "ie1/r247a.png", "ie1/r249a.png", "ie1/r249b.png", "ie1/r24a.png", "ie1/r24b.png", "ie1/r250a.png", "ie1/r251a.png", "ie1/r252a.png", "ie1/r253a.png", "ie1/r253b.png", "ie1/r25a.png", "ie1/r25b.png", "ie1/r27a.png", "ie1/r27b.png", "ie1/r28a.png", "ie1/r29a.png", "ie1/r32a.png", "ie1/r32b.png", "ie1/r33a.png", "ie1/r33b.png", "ie1/r35a.png", "ie1/r35b.png", "ie1/r36a.png", "ie1/r36b.png", "ie1/r37a.png", "ie1/r37b.png", "ie1/r37c.png", "ie1/r37d.png", "ie1/r38a.png", "ie1/r38b.png", "ie1/r39a.png", "ie1/r40a.png", "ie1/r40b.png", "ie1/r40c.png", "ie1/r40d.png", "ie1/r42a.png", "ie1/r43a.png", "ie1/r44a.png", "ie1/r44b.png", "ie1/r45a.png", "ie1/r45b.png", "ie1/r45c.png", "ie1/r45d.png", "ie1/r46a.png", "ie1/r46b.png", "ie1/r48a.png", "ie1/r48c.png", "ie1/r48d.png", "ie1/r48f.png", "ie1/r49a.png", "ie1/r49c.png", "ie1/r50a.png", "ie1/r50b.png", "ie1/r54a.png", "ie1/r54b.png", "ie1/r56a.png", "ie1/r56b.png", "ie1/r56c.png", "ie1/r56d.png", "ie1/r57a.png", "ie1/r57b.png", "ie1/r58a.png", "ie1/r60a.png", "ie1/r60b.png", "ie1/r61a.png", "ie1/r61b.png", "ie1/r67a.png", "ie1/r67d.png", "ie1/r71a.png", "ie1/r71c.png", "ie1/r74a.png", "ie1/r74c.png", "ie1/r75b.png", "ie1/r76a.png", "ie1/r77a.png", "ie1/r77c.png", "ie1/r83a.png", "ie1/r84a.png", "ie1/r85a.png", "ie1/r86a.png", "ie1/r86b.png", "ie1/r87a.png", "ie1/r87c.png", "ie1/r88a.png", "ie1/r88c.png", "ie1/r89a.png", "ie1/r90a.png", "ie1/r91a.png", "ie1/r91d.png", "ie1/r92a.png", "ie1/r92b.png", "ie1/r93b.png", "ie1/r94c.png", "ie1/r95a.png", "ie1/r97a.png", "ie1/r98a.png", "ie1/r99a.png"]].map(url))

async function precache(){
 const cache=await caches.open(CACHE)
 async function save(path){
  const res=await fetch(url(path),{cache:'reload',redirect:'error'})
  if(!res.ok)throw Error(path)
  if(pages.includes(path)){
   const markup=await res.clone().text()
   if(!markup.includes('name="fiszka-build" content="'+VERSION+'"'))throw Error('Strona niedostępna')
  }
  if(files.includes(path)&&!/(manifest|json|image\/png)/i.test(res.headers.get('content-type')))throw Error(path)
  await cache.put(url(path),res)
 }
 await Promise.all([...pages,...files].map(save))
 // Transfer all illustrations in a few requests, then serve each independently.
 for(const path of ["pakiet-0.json", "pakiet-1.json", "pakiet-2.json", "pakiet-3.json", "pakiet-4.json", "pakiet-5.json", "pakiet-6.json", "pakiet-7.json", "pakiet-8.json", "pakiet-9.json"]){
  const res=await fetch(url(path),{cache:'reload',redirect:'error'})
  if(!res.ok)throw Error(path)
  const pack=await res.json()
  if(pack.version!==VERSION)throw Error('Nieaktualne ilustracje')
  const entries=Object.entries(pack.assets)
  for(let i=0;i<entries.length;i+=10){
   await Promise.all(entries.slice(i,i+10).map(([name,data])=>{
    if(!stored.has(url(name))||!name.match(/\.(png|webp)$/))throw Error(name)
    const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
    return cache.put(url(name),new Response(bytes,{headers:{'Content-Type':name.endsWith('.png')?'image/png':'image/webp'}}))
   }))
  }
 }
 const keys=new Set((await cache.keys()).map(req=>req.url))
 if([...stored].some(u=>!keys.has(u)))throw Error('Brak plików')
 await cache.put(complete,new Response(VERSION))
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(precache()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const old=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE)
 await Promise.all(old.map(k=>caches.delete(k)))
})()))
self.addEventListener('message',e=>{
 if(e.data==='repair'&&e.ports[0]){e.waitUntil(precache().then(()=>e.ports[0].postMessage({ready:true}),()=>e.ports[0].postMessage({ready:false})));return}
 if(e.data!=='status'||!e.ports[0])return
 e.waitUntil((async()=>{
  const keys=new Set((await (await caches.open(CACHE)).keys()).map(r=>r.url))
  e.ports[0].postMessage({ready:keys.has(complete)&&[...stored].every(u=>keys.has(u)),version:VERSION})
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const target=new URL(event.request.url)
 if(target.origin!==self.location.origin)return
 target.search=''; target.hash=''
 if(!stored.has(target.href))return
 event.respondWith((async()=>{
  const cached=await (await caches.open(CACHE)).match(target.href)
  return cached||fetch(event.request)
 })())
})
