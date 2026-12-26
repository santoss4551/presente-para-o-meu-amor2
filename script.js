const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const LOVE_TEXT=[
 'Muitos conhecem a Duda, a “preto”, ou até mesmo a Maria, mas eu conheço a Maria Eduarda. Uma menina linda, companheira, alegre, espontânea, parceira e que simplesmente deu a louca de amar loucamente e está comigo até hoje.',
 'Muitos conhecem você por fora, mas eu conheço sua beleza por dentro. Muitos já te viram maquiada, mas eu te vi descabelada, desarrumada e até mesmo de pijama, e posso admitir que essa visão que tenho é mil vezes melhor que a dos outros.',
 'Conheço uma menina que batalha todos os dias e se esforça para dar o seu melhor. Essa é a minha namorada, a menina mais linda e perfeita que já conheci no universo inteiro.',
 'Posso afirmar que estamos crescendo juntos, amadurecendo e fortalecendo nosso relacionamento todos os dias. Hoje não é só você quem ganha um presente, mas eu também.',
 'Posso te afirmar que às vezes não teremos momentos felizes, mas eu prefiro muito mais passar por momentos difíceis com você do que viver momentos felizes com outra pessoa. Você é a pessoa que me ensinou a amadurecer, crescer, não só de altura, mas em tantas outras coisas.',
 'Eu posso afirmar que vivi momentos incríveis juntinhos. Já te vi de várias formas e você sabe muito bem akakaka. Tive a oportunidade de me apaixonar por várias Marias diferentes, e o melhor de tudo é que essas Marias são apenas uma. Foram todas essas versões que se moldaram na menina que namora hoje.',
 'Hoje é só mais um dia entre tantos outros que ainda virão pela frente. Hoje pode ser um dia especial para você, mas, com você na minha vida, todos os dias se tornam especiais. Recebendo seu carinho, amor, abraços, beijos e tendo ao meu lado essa menina incrível que não desiste de mim até hoje.',
 'Hoje você faz 16, mas quero te ver fazendo 17, 18, 20 ou até mesmo 70 anos. Quero poder participar de todos os momentos felizes da sua vida e, se houver momentos difíceis, quero estar aqui para te apoiar e te ajudar em tudo.',
 'Muito obrigado pela menina que você é. Continue sendo incrível, perfeita do jeitinho que você é. E não, eu não mudaria nada em você. Tenho muito orgulho de ter você na minha vida.',
 'Passaremos por tudo juntos, mas o importante é não desistir e tentar sempre. E não falo só sobre nosso relacionamento, mas também sobre seus objetivos, suas conquistas e tantas outras coisas.'
];
const state={items:JSON.parse(localStorage.getItem('maria_hogwarts_items')||'[]'),house:localStorage.getItem('maria_hogwarts_house')||''};
function save(){localStorage.setItem('maria_hogwarts_items',JSON.stringify(state.items));localStorage.setItem('maria_hogwarts_house',state.house)}
function particles(){const box=$('#particles');for(let i=0;i<18;i++){const p=document.createElement('i');p.style.cssText=`position:absolute;width:${1+Math.random()*2}px;height:${p.style.width};left:${Math.random()*100}%;top:${100+Math.random()*30}%;border-radius:50%;background:#d8c49a;opacity:${.15+Math.random()*.35};animation:rise ${8+Math.random()*12}s linear ${Math.random()*-12}s infinite`;box.append(p)}const style=document.createElement('style');style.textContent='@keyframes rise{to{transform:translateY(-110svh) translateX(30px);opacity:0}}';document.head.append(style)}particles();
function show(id){$$('.screen').forEach(s=>s.classList.remove('active'));$(id)&&$(id).classList.add('active')}
function toast(text){const t=$('#toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function updateInventory(){const count=state.items.length;[$('#inventoryCount'),$('#gameCount'),$('#panelCount')].forEach(el=>el&&(el.textContent=count+(el.id==='panelCount'?'':el.id==='inventoryCount'||el.id==='gameCount'?'/5':'')));$$('.item').forEach(el=>el.classList.toggle('unlocked',state.items.includes(el.dataset.item)));$('#secretDoor')?.classList.toggle('hidden',count<5)}
function reward(key,name){if(!state.items.includes(key)){state.items.push(key);save();toast(`Item conquistado: ${name}`)}updateInventory();}
function openPanel(open){const p=$('#inventoryPanel');p.classList.toggle('open',open);p.setAttribute('aria-hidden',String(!open))}
$('#openLetter').onclick=()=>{$('#letter').classList.add('opened');$('#openLetter').classList.add('hidden');$('#acceptInvite').classList.remove('hidden')};
$('#acceptInvite').onclick=()=>show('#ticketScreen');$$('[data-go]').forEach(b=>b.onclick=()=>{const id='#'+b.dataset.go;if(id==='#journeyScreen'){show(id);setTimeout(()=>show('#arrivalScreen'),4200)}else show(id)});
$('#inventoryButton').onclick=()=>openPanel(true);$('#gameInventory').onclick=()=>openPanel(true);$('#closeInventory').onclick=()=>openPanel(false);
$('#backToMap').onclick=()=>show('#mapScreen');$('#secretDoor').onclick=()=>showFinalIntro();
updateInventory();

$$('.location').forEach(b=>b.onclick=()=>{show('#gameScreen');startGame(b.dataset.game)});
function startGame(type){const area=$('#gameArea'),title=$('#gameTitle');area.innerHTML='';if(type==='hat')hatGame(area,title);if(type==='spells')memoryGame(area,title);if(type==='library')riddleGame(area,title);if(type==='quidditch')quidditchGame(area,title);if(type==='maze')mazeGame(area,title)}
function gameCard(html){return `<div class="game-card">${html}</div>`}
function hatGame(area,title){title.textContent='O Chapéu Seletor';const questions=[['Qual qualidade combina mais com você?',[['Coragem','Grifinória'],['Sabedoria','Corvinal'],['Lealdade','Lufa-Lufa'],['Ambição','Sonserina']]],['Qual cenário escolheria?',[['Aventura','Grifinória'],['Biblioteca','Corvinal'],['Campo florido','Lufa-Lufa'],['Torre secreta','Sonserina']]],['Qual poder mágico prefere?',[['Proteger amigos','Grifinória'],['Descobrir segredos','Corvinal'],['Curar feridas','Lufa-Lufa'],['Mudar o destino','Sonserina']]],['O que você levaria?',[['Espada','Grifinória'],['Pergaminho','Corvinal'],['Presente','Lufa-Lufa'],['Chave antiga','Sonserina']]],['Qual é seu maior talento?',[['Atuar','Grifinória'],['Questionar','Corvinal'],['Ajudar','Lufa-Lufa'],['Planejar','Sonserina']]]];let i=0,scores={Grifinória:0,Corvinal:0,'Lufa-Lufa':0,Sonserina:0};function render(){const q=questions[i];area.innerHTML=gameCard(`<p class="subtitle">Pergunta ${i+1} de 5</p><h2>${q[0]}</h2><div class="hat-options">${q[1].map((o,n)=>`<button data-option="${n}">${o[0]}</button>`).join('')}</div>`);$$('button[data-option]',area).forEach(b=>b.onclick=()=>{scores[q[1][+b.dataset.option][1]]++;i++;i<questions.length?render():finish()})}function finish(){const house=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];state.house=house;save();const colors={Grifinória:'linear-gradient(135deg,#7f2026,#b99a5f)',Corvinal:'linear-gradient(135deg,#263c58,#a8874f)','Lufa-Lufa':'linear-gradient(135deg,#b58b31,#3d3421)',Sonserina:'linear-gradient(135deg,#2f6141,#1c2620)'};area.innerHTML=gameCard(`<div class="house-result"><p class="subtitle">O Chapéu decidiu</p><div class="house-crest" style="background:${colors[house]}">H</div><h2>${house}</h2><p>Este brasão pertence a Maria agora.</p><button class="gold-button" id="claimHat">GUARDAR BRASÃO</button></div>`);$('#claimHat').onclick=()=>{reward('hat','Brasão de '+house);show('#mapScreen')}}render()}
function memoryGame(area,title){
 title.textContent='Aula de Feitiços';
 const cards=[['✦','Lumus'],['⌁','Nox'],['✦','Lumus'],['⌁','Nox'],['◆','Accio'],['◆','Accio']].sort(()=>Math.random()-0.5);
 let open=[],matched=0;
 area.innerHTML=gameCard(`<p class="subtitle">Encontre os três pares mágicos</p><h2>Memória dos Feitiços</h2><div class="memory-grid">${cards.map((c,i)=>`<button class="memory-card" data-index="${i}" data-symbol="${c[0]}">${c[0]}</button>`).join('')}</div>`);
 $$('.memory-card',area).forEach(card=>{
  card.onclick=()=>{
   if(card.classList.contains('open')||card.classList.contains('matched')||open.length===2)return;
   card.classList.add('open');
   open.push(card);
   if(open.length===2){
    if(open[0].dataset.symbol===open[1].dataset.symbol){
     open.forEach(c=>c.classList.add('matched')); open=[]; matched++;
     if(matched===3)setTimeout(()=>{reward('spells','Varinha mágica');show('#mapScreen')},600);
    }else{
     setTimeout(()=>{open.forEach(c=>c.classList.remove('open'));open=[]},700);
    }
   }
  };
 });
}
function riddleGame(area,title){title.textContent='O Segredo da Biblioteca';const riddles=[['Sou longa e tenho muitas páginas. Viajo sem pés e guardo mundos. O que sou?','Um livro','Uma lâmpada','Uma capa'],['Quanto mais seca fica, mais molhada fica. O que é?','Uma toalha','Uma tocha','Uma nuvem'],['Sempre está à sua frente, mas nunca pode ser visto. O que é?','O futuro','O mapa','A lua']];let i=0;function render(){const r=riddles[i];area.innerHTML=gameCard(`<p class="subtitle">Enigma ${i+1} de 3</p><h2>${r[0]}</h2><div class="riddle-options">${r.length>2?r.slice(1).map((o,n)=>`<button data-answer="${n}">${o}</button>`).join(''):`<input>`}</div><button class="hint-button">Dica</button><p class="riddle-feedback"></p>`);let options=$$('.riddle-options button',area);options.forEach((b,n)=>b.onclick=()=>{const correct=r[1];if(b.textContent===correct){i++;i<riddles.length?setTimeout(render,300):setTimeout(finish,300)}else $('.riddle-feedback',area).textContent='Ainda não... tente outra vez.'});$('.hint-button',area).onclick=()=>{$('.riddle-feedback',area).textContent=['Procure a resposta entre estes símbolos: letras e histórias.','Pense em algo usado depois de lavar.','Não tem corpo, mas todo mundo fala dele.'][i]}}function finish(){area.innerHTML=gameCard(`<p class="subtitle">Dentro do livro secreto</p><h2>“Cada novo segredo se torna mais precioso quando é revelado ao lado de quem amamos.”</h2><button class="gold-button" id="claimBook">GUARDAR LIVRO</button>`);$('#claimBook').onclick=()=>{reward('library','Livro secreto');show('#mapScreen')}}render()}
function quidditchGame(area,title){title.textContent='Capturando o Pomo de Ouro';let captures=0;area.innerHTML=`<div class="quidditch-field"><div class="game-progress">Pomos: <b id="snitchCount">0</b>/5</div><button class="snitch" aria-label="Capturar o pomo"></button></div>`;const field=$('.quidditch-field',area),snitch=$('.snitch',area);function move(){const w=field.clientWidth-90,h=field.clientHeight-90;snitch.style.left=(20+Math.random()*w)+'px';snitch.style.top=(20+Math.random()*h)+'px'}move();snitch.onclick=()=>{captures++;$('#snitchCount').textContent=captures;move();if(captures===5)setTimeout(()=>{reward('quidditch','Pomo de Ouro');show('#mapScreen')},400)}}
function mazeGame(area,title){
 title.textContent='O Mapa do Maroto';
 const places=[
  {name:'Entrada',x:50,y:88,links:[1,2]},
  {name:'Biblioteca',x:20,y:68,links:[0,3,4],relic:'✦'},
  {name:'Escadaria',x:78,y:68,links:[0,4,5]},
  {name:'Corredor dos retratos',x:14,y:43,links:[1,6]},
  {name:'Torre do relógio',x:49,y:43,links:[1,2,6,7],relic:'✧'},
  {name:'Pátio interno',x:86,y:43,links:[2,7]},
  {name:'Estufa antiga',x:25,y:18,links:[3,4,8],relic:'❖'},
  {name:'Galeria norte',x:73,y:18,links:[4,5,8]},
  {name:'Porta secreta',x:50,y:8,links:[6,7],exit:true}
 ];
 const clues=[
  'A primeira marca dorme entre livros e histórias. Siga para a Biblioteca.',
  'A segunda marca está onde os ponteiros guardam o tempo. Procure a Torre do relógio.',
  'A última marca floresce atrás dos vidros antigos. Encontre a Estufa antiga.',
  'As três marcas estão reunidas. O caminho até a Porta secreta está aberto.'
 ];
 const relics=new Set([1,4,6]);
 let current=0,found=new Set(),steps=0,complete=false;
 area.innerHTML=`
  <div class="game-card marauder-card">
   <p class="subtitle">Siga as pistas, explore os corredores e encontre três marcas</p>
   <h2>O Mapa do Maroto</h2>
   <div class="marauder-clue" id="marauderClue" aria-live="polite"></div>
   <div class="marauder-map" id="marauderMap" role="group" aria-label="Mapa interativo de Hogwarts"></div>
   <div class="marauder-footer"><span id="marauderProgress">Marcas: 0/3</span><span id="marauderSteps">Passos: 0</span></div>
   <p class="marauder-feedback" id="marauderFeedback" aria-live="polite">Você está na Entrada. Toque em um corredor conectado para avançar.</p>
  </div>`;
 const map=$('#marauderMap',area);
 const clue=$('#marauderClue',area);
 const feedback=$('#marauderFeedback',area);
 const progress=$('#marauderProgress',area);
 const stepCount=$('#marauderSteps',area);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 1000 700');
 svg.setAttribute('class','marauder-paths');
 svg.setAttribute('aria-hidden','true');
 places.forEach((place,index)=>place.links.forEach(link=>{
  if(link<=index)return;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M ${place.x*10} ${place.y*7} Q ${(place.x+places[link].x)*5} ${(place.y+places[link].y)*3.5} ${places[link].x*10} ${places[link].y*7}`);
  path.setAttribute('class','marauder-path');
  svg.append(path);
 }));
 map.append(svg);
 const nodes=places.map((place,index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='marauder-node';
  button.style.left=place.x+'%';
  button.style.top=place.y+'%';
  button.setAttribute('aria-label',place.name+(relics.has(index)?', marca mágica':''));
  button.innerHTML=`<span class="node-symbol">${place.exit?'⌑':relics.has(index)?place.relic:'·'}</span><span class="node-label">${place.name}</span>`;
  button.addEventListener('click',()=>moveTo(index));
  map.append(button);
  return button;
 });
 const marker=document.createElement('span');
 marker.className='marauder-marker';
 marker.setAttribute('aria-hidden','true');
 map.append(marker);
 function render(){
  nodes.forEach((node,index)=>{
   node.classList.toggle('current',index===current);
   node.classList.toggle('visited',index===0||places[index].visited);
   node.classList.toggle('collected',found.has(index));
  });
  marker.style.left=places[current].x+'%';
  marker.style.top=places[current].y+'%';
  const nextGoal=[...relics].find(id=>!found.has(id));
  clue.textContent=clues[found.size]||clues[clues.length-1];
  progress.textContent=`Marcas: ${found.size}/3`;
  stepCount.textContent=`Passos: ${steps}`;
  if(places[current].exit&&found.size===3&&!complete){
   complete=true;
   feedback.textContent='Você encontrou a saída e revelou o caminho secreto!';
   setTimeout(()=>{reward('maze','Mapa do Maroto');show('#mapScreen')},900);
  }else if(relics.has(current)&&found.has(current)){
   feedback.textContent='Esta marca já foi encontrada. Continue seguindo as pistas.';
  }else if(nextGoal!==undefined){
   feedback.textContent=`Você está em ${places[current].name}. Toque em um dos caminhos ligados a este ponto.`;
  }
 }
 function moveTo(index){
  if(complete)return;
  if(!places[current].links.includes(index)){
   feedback.textContent='Esse caminho não está ligado ao corredor onde você está. Escolha um ponto conectado.';
   return;
  }
  current=index;
  places[index].visited=true;
  steps++;
  if(relics.has(index)&&!found.has(index)){
   found.add(index);
   feedback.textContent=`Marca encontrada em ${places[index].name}!`;
  }else{
   feedback.textContent=`Você chegou a ${places[index].name}.`;
  }
  render();
 }
 render();
}
function showFinalIntro(){const card=gameCard(`<p class="subtitle">Todos os objetos foram encontrados</p><h2>Existe um último segredo em Hogwarts esperando por você...</h2><button class="gold-button" id="openSecret">ABRIR A PORTA SECRETA</button>`);$('#gameArea').innerHTML=card;$('#gameTitle').textContent='O Último Segredo';show('#gameScreen');$('#openSecret').onclick=()=>{show('#finalScreen');$('#finalEnvelope').classList.remove('hidden');$('#loveLetter').classList.add('hidden')}}
const couplePhotos=[
 {src:'fotos/WhatsApp%20Image%202026-10-29%20at%2010.05.53%20PM.jpeg',alt:'Maria e seu namorado juntos em uma loja'},
 {src:'fotos/WhatsApp%20Image%202026-12-25%20at%205.27.26%20PM.jpeg',alt:'Maria e seu namorado abraçados diante do espelho'},
 {src:'fotos/WhatsApp%20Image%202026-12-25%20at%205.27.26%20PM2.jpeg',alt:'Maria e seu namorado tirando uma foto juntos'}
];
let currentPhoto=0;
function showCouplePhoto(index){
 currentPhoto=(index+couplePhotos.length)%couplePhotos.length;
 const photo=couplePhotos[currentPhoto];
 $('#couplePhoto').src=photo.src;
 $('#couplePhoto').alt=photo.alt;
 $('#photoCount').textContent=`${currentPhoto+1} / ${couplePhotos.length}`;
}
$('#previousPhoto').onclick=()=>showCouplePhoto(currentPhoto-1);
$('#nextPhoto').onclick=()=>showCouplePhoto(currentPhoto+1);
$('#openEnvelope').onclick=()=>{$('#finalEnvelope').classList.add('hidden');$('#loveLetter').classList.remove('hidden');typeLoveText()};
function typeLoveText(){const el=$('#typedLoveText');el.replaceChildren();LOVE_TEXT.forEach((text,index)=>{setTimeout(()=>{const paragraph=document.createElement('p');paragraph.textContent=text;el.append(paragraph)},index*550)})}
$('#resetProgress').onclick=()=>{if(confirm('Deseja apagar o progresso e recomeçar a aventura?')){localStorage.removeItem('maria_hogwarts_items');localStorage.removeItem('maria_hogwarts_house');location.reload()}};
