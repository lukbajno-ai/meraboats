const models = {
 aurora: {
  name:'Aurora', line:'Łódź, która płynie tam, gdzie kończą się drogi.',
  intro:'Najbardziej kompaktowa i najlżejsza w transporcie łódź we flocie. Mieści się w bagażniku, a do wodowania nie potrzebujesz slipu. Tam, gdzie kończą się drogi, zaczyna się Aurora.',
  ideal:'Jeziora i ukryte zatoczki, wyprawy solo i we dwoje, podróże z lekkim bagażem.',
  values:['4,60 m','2,00 m','do 4 osób / 500 kg','62 kg','1 torba, 110 × 55 × 35 cm','ok. 12 min','Silnik elektryczny, wiosła lub własny silnik zaburtowy'],
  photos:['side-profile','bow-detail','swim-ladder','couple-relax']
 },
 serenite: {
  name:'Sérénité', line:'Cisza, którą można zabrać ze sobą.',
  intro:'Pikowane leżanki, cichy napęd elektryczny i nic poza wodą dookoła. Zacumuj w spokojnej zatoce, wyłącz silnik i posłuchaj wody. Po powrocie na brzeg spakuj łódź do dwóch toreb.',
  ideal:'Spokojne rejsy z napędem elektrycznym, wieczory we dwoje i odpoczynek na wodzie.',
  values:['5,20 m','2,20 m','do 6 osób / 750 kg','80 kg','2 torby, 115 × 58 × 38 cm','ok. 16 min','Silnik elektryczny'],
  photos:['side-profile','arch-detail','deck-detail','couple-relax']
 }
}
export const nav = active => '<header><a class="logo" href="#studio">MERABOATS</a><div class="fleetNav">'+['vela','aurora','serenite'].map(slug=>`<a href="#${slug}" ${active===slug?'aria-current="page"':''}>${models[slug]?.name||'Vela'}</a>`).join('')+'</div><a class="collection" href="#fleet">← Flota</a></header>'
export function catalog(slug){
 const model=models[slug]
 if(!Object.hasOwn(models,slug))return ''
 const labels=['Długość po napompowaniu','Szerokość po napompowaniu','Liczba osób / obciążenie','Masa całkowita','Po spakowaniu','Czas pompowania pompą elektryczną','Napęd','Materiał','Ciśnienie robocze','W zestawie']
 const values=[...model.values,'Fusion drop-stitch, PVC 0,5 + 0,9 mm, tapicerka Silvertex','0,8–1,0 bar','Pompa wysokociśnieniowa, '+(slug==='aurora'?'torba transportowa':'torby transportowe')+', zestaw naprawczy, pokład z imitacją teaku']
 const next=slug==='aurora'?'serenite':'vela'
 const alt={'side-profile':'Profil burty','bow-detail':'Pokład z góry','swim-ladder':'Drabinka kąpielowa','couple-relax':'Odpoczynek na pokładzie','arch-detail':'Detal podpory','deck-detail':'Wykończenie pokładu'}
 return nav(slug)+`<section class="catalog"><img src="media/model-${slug}.jpg" alt="Mera ${model.name} na wodzie"><div><div class="eyebrow">Flota　/　${slug==='aurora'?'02':'03'}</div><h1>Mera ${model.name}</h1><p><strong>${model.line}</strong></p><p>${model.intro}</p><p>${model.ideal}</p><a class="pill solid" href="#contact">Zapytaj o model ↗</a></div></section>
 <section class="catalogSpecs"><h2>Specyfikacja</h2><dl>${labels.map((label,i)=>'<dt>'+label+'</dt><dd>'+values[i]+'</dd>').join('')}</dl><small>Dane są orientacyjne i mogą się różnić w zależności od konfiguracji.</small>
 <div class="grid">${model.photos.map(photo=>'<a href="media/'+photo+'.jpg" target="_blank" rel="noopener"><img loading="lazy" src="media/'+photo+'.jpg" alt="'+alt[photo]+'"></a>').join('')}</div></section>
 <footer><a class="logo" href="#studio">MERABOATS</a><a href="#contact">Rozpocznij rozmowę ↗</a><a href="#${next}">Mera ${models[next]?.name||'Vela'} →</a></footer>`
}
