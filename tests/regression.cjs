const fs=require('fs'),assert=require('assert'),window={},innerWidth=844,innerHeight=390,devicePixelRatio=1,requestAnimationFrame=()=>{},localStorage={getItem(){},setItem(k,s){this.data=s}},noop=()=>{},dummy=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get(t,k){return t[k]||noop}}),Path2D=class{constructor(){return dummy}},nodes={},document={getElementById(id){return nodes[id]??={getContext:()=>dummy,style:{}}},querySelectorAll(){return []}}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+String.raw`
;console.log(Object.keys(ART52.hulls));resume();chart();resume();render()
function run(t){for(let n=0;n<Math.round(t*60)&&mode==='fly';n++)tick(1/60)}
function at(o){p.x=o.x;p.y=o.y;p.vx=p.vy=0;discover();render()}
for(let seed=1;seed<=20;seed++){
generate(seed*1240951);resume();assert(!sites[3].known&&!sites[1].known);assert(dist(p,sites[3])>10000)
let q=sites[1];for(let n=0;n<1200;n++){
let a=angle(p,q);let brake=dist(p,q)<speed(p)*1.8+65;stick=brake?{x:0,y:0}:{x:Math.cos(a),y:Math.sin(a)};held.brake=brake;tick(1/60);if(dist(p,q)<225&&speed(p)<54)break}
if(context()?.[2]==='dock'){interact();assert.equal(g.dock,1)}else console.log('approach retry',seed,Math.round(dist(p,q)))
}
console.log(CAREER_SHOP.filter(x=>tier(x.id)<0),g.shelves,grades.flat().length,CAREER_SHOP.length)
generate(1);resume();at(sites[1]);interact();for(portTab=0;portTab<=3;portTab++){for(filter of slots){station();assert(!nodes.panel.innerHTML.includes('undefined'));for(let m of nodes.panel.innerHTML.matchAll(/onclick="([^"]+)"/g))new Function(m[1])}}
console.log(stats,CAREER_SHOP.length)
portTab=2;filter='drive';preset(0,true);purchase('standard',false);adjust('standard');assert.equal(g.fit.drive,'standard');preset(0,false);assert.equal(g.fit.drive,'balanced')
launch();let fuel=p.fuel,x0=rocks[1].x;g.time=1200;let count=g.enemies.length;run(1);assert.equal(g.enemies.length,count);assert.equal(p.fuel,fuel);assert.notEqual(rocks[1].x,x0);assert.equal(p.hp,30);hunt();resume();assert(bearing());at(sites[3]);g.permits=2;interact();assert.equal(g.sector,1)
for(let sector=1;sector<10;sector++){let start=g.seed;g.enemies=[];updateBlockade();g.permits=2;p.fuel=100;at(sites[3]);g.stock[1]=0;interact();if(sector<9){assert.equal(g.sector,sector+1);assert.equal(g.permits,0);assert(!sites[3].known);assert(g.enemies.length>0);let n=g.seed;interact();assert.equal(g.seed,start);assert.equal(g.stock[1],0);assert.equal(g.enemies.length,0);interact();assert.equal(g.seed,n);assert.equal(g.sector,sector+1)}}
console.log(g.end,localStorage.data.length)
for(let i=-1;i<3;i++){generate(1);startFit(i);assert.equal(g.fit.weapon,'laser');assert(!g.owned.trackingLaser);assert(!g.shelves.flat().includes('trackingLaser'));assert(stats.legal)}
toggleAim();let f0=p.fuel;held.s=true;run(1);assert.equal(p.fuel,f0);assert(p.a>1);toggleAim();clearKeys()
generate(124);resume();let pirate=g.enemies[0];g.enemies=[pirate];Object.assign(pirate,{x:p.x-190,y:p.y,hp:1,weapon:'trackingLaser',salvaged:'trackingLaser'});held.fire=true;shoot(.01,null);assert.equal(pirate.hp,1);p.a=Math.PI;p.cd=0;shoot(.01,null);let loot=sites.at(-1);assert.equal(loot.part,'trackingLaser');at(loot);held.fire=false;interact();run(2.2);assert.equal(mode,'salvage');collect(2);assert(!g.owned.trackingLaser);at(sites[1]);interact();assert(g.owned.trackingLaser);filter='weapon';adjust('trackingLaser');assert.equal(g.fit.weapon,'trackingLaser');purchase('trackingLaser',true);assert(g.owned.trackingLaser)
generate(55);resume();at(sites[1]);interact();purchase('trackingLaser',false);assert(!g.owned.trackingLaser);launch();arrive();at(sites[2]);interact();assert(available('trackingLaser'));purchase('trackingLaser',false);assert(!available('trackingLaser'));assert(g.owned.trackingLaser);launch();arrive(true);arrive();at(sites[2]);interact();assert(!available('trackingLaser'));save();bind(JSON.parse(localStorage.data));seedEconomy();refresh();assert(!available('trackingLaser'))
let counts=[0,0,0,0,0,0]
for(let seed=0;seed<1000;seed++){
g.seed=seed;for(let n=1;n<=9;n++){g.sector=n;for(let i of [1,2]){let a=shelves(i);assert(a.every(marketable));assert.equal(a.length,new Set(a).size);assert(!a.includes('driftLance'));if(i===2&&n===2)assert(a.includes('trackingLaser'))}}
g.sector=1;for(let i=0;i<10;i++){let id=findPart('wreck/'+i);if(id)counts[tier(id)]++}}
console.log('Loot distribution',counts)
assert(CAREER_SHOP.every(x=>tier(x.id)>=0))
assert(!new RegExp('instability|collapse','i').test(fs.readFileSync('index.html','utf8')))
console.log('PASS')
generate(42);startFit(-1);g.rocks.length=0;g.enemies.length=0;held.fire=true;p.a=0
shoot(0,null);assert.equal(gun().range,600);assert.equal(shots.length,1);assert.equal(shots[0].to.x,p.x+600);assert(p.cd>0);shoot(0,null);assert.equal(shots.length,1)
let ship={x:p.x+584,y:p.y,hp:16};g.enemies.push(ship)
let rock={x:p.x+300,y:p.y,r:35,phase:0};rocks.push(rock);gunLock=ship
p.cd=0;shoot(0,null);assert.equal(rock.durability,4);assert.equal(ship.hp,16);assert.equal(shots.at(-1).impact,true);render()
p.cd=0;shoot(0,null);assert.equal(rocks.length,0);assert.equal(ship.hp,16);assert(shots.at(-1).burst)
p.cd=0;shoot(0,null);assert.equal(ship.hp,12)
ship.y+=60;p.cd=0;shoot(0,null);assert.equal(ship.hp,12)
ship.y=p.y;ship.x=p.x+630;p.cd=0;shoot(0,null);assert.equal(ship.hp,12)
g.enemies=[];for(let weapon of Object.keys(laserRanges)){p.cd=0;g.fit.weapon=weapon;let n=shots.length;shoot(0,null);assert.equal(shots.length,n+1);assert.equal(dist(p,shots.at(-1).to),laserRanges[weapon]);assert(spec(weapon).includes(String(laserRanges[weapon])))}
for(let weapon of ['long','heavy','trackingLaser']){let n=shots.length;g.fit.weapon=weapon;p.cd=0;shoot(0,null);assert.equal(shots.length,n)}
for(let id of [1,12,0]){generate(31);resume();accept(id);let q=target();if(id===12){q.disabled=true;g.enemies=g.enemies.filter(e=>e.mark!==23)}
at(q);interact();assert(g.job.link);let calls=0;dummy.setLineDash=()=>calls++;drawCable();assert.equal(calls,id===0?0:2);render();save();bind(JSON.parse(localStorage.data));refresh();calls=0;drawCable();assert.equal(calls,id===0?0:2)
if(id!==0){target().x=p.x+320;tick(.01);assert(!g.job.link)}else finish(false);calls=0;drawCable();assert.equal(calls,0)}
console.log('Beam and tow cases PASS')
function fresh(i){
 generate(74521);startFit(-1);rocks.length=0;g.enemies=g.enemies.filter(e=>e.mark)
 if(i!=null)accept(i)
}
fresh();let initial=JSON.stringify(g);pause();let backup=localStorage.data
for(let i=-1;i<16;i++){
 practice(i);run(.1);render();save();assert.equal(localStorage.data,backup);leavePractice();assert.equal(JSON.stringify(g),initial)
}
assert.deepEqual(readRun(JSON.stringify({gateRun:version5,run:g})),JSON.parse(initial))
assert.throws(()=>readRun('{"run":{}}'))
fresh(3);at(target());interact();assert.equal(g.job.saved,1);dropBox(0);assert(g.manifest[0].sealed)
at(sites[1]);interact();assert.equal(g.cr,225);assert(!g.job);assert(!g.manifest.length)
fresh(3);for(let n=1;n<=3;n++){at(target());interact();run(.1);assert.equal(g.job.saved,n)}
at(sites[1]);interact();assert.equal(g.cr,355)
fresh(1);at(target());interact();p.vx=125;run(.25);assert(target().vx>0);assert(g.job.peakTension>0)
fresh(12);let runner=g.enemies.find(e=>e.mark===23);strike(runner,50);assert(target().disabled);g.job.restart=0;tick(.01);assert(!target().disabled);assert.equal(g.enemies.filter(e=>e.mark===23).length,1)
fresh(2);at(target());tick(.01);for(let n=1;n<=2;n++){assert.equal(g.job.wave,n);g.enemies=g.enemies.filter(e=>!e.raid);tick(.01)}assert(!g.job);assert.equal(g.permits,1)
fresh();g.enemies=[];addFoe({x:p.x+300,y:p.y});let foe=g.enemies[0];p.a=0;g.fit.weapon='long';held.fire=true
shoot(.01);assert.equal(g.rounds.length,1);assert.equal(foe.hp,12);held.fire=false;for(let n=0;n<50;n++)flightRounds(1/60);assert(foe.hp<12);assert.equal(foe.screen,0)
g.time+=8;contacts(foe,.01);assert(foe.screen>0)
g.fit.aux='rocketPod';held.aux=true;shoot(.01);assert.equal(g.rounds.length,1);assert.equal(g.rockets,2)
fresh();at(sites[12]);interact();p.vx=130;tick(.01);assert(!g.scan);at(sites[12]);interact();run(2.2);assert.equal(mode,'salvage');collect(1);assert.equal(loadedMass(),stats.mass+2);dropBox(0);assert.equal(loadedMass(),stats.mass)
fresh();at(sites[1]);interact();portTab=2;g.cr=1000;retrofit(0);assert.equal(stats.capacity,14)
for(let i=0;i<5;i++){nextPaint('hull');render()}
launch();arrive();assert(g.retrofits.hold);assert(readRun(JSON.stringify({gateRun:version5,run:g})).bank[1])
console.log('Restoration tests passed')

// The last three ships cross a real sector to the exit without exposing its location.
generate(4187);startFit(-1)
g.enemies=g.enemies.filter(enemy=>!enemy.mark).slice(0,4)
const exit=sites[3],balance=g.cr
assert(!exit.known)
assert(!rallyActive())
strike(g.enemies[0],100)
tick(1/60)
assert.equal(g.enemies.length,3)
assert(rallyActive())
assert.equal(g.cr,balance)
assert(g.rallyAnnounced)
addFoe({x:sites[1].x,y:sites[1].y},true)
assert(rallyActive())
g.enemies=g.enemies.filter(enemy=>!enemy.raid)
save();bind(JSON.parse(localStorage.data));refresh()
assert(rallyActive())
assert(g.rallyAnnounced)
for(let n=0;n<90*30;n++)tick(1/30)
assert.equal(g.enemies.length,3)
assert(g.enemies.every(enemy=>dist(enemy,sites[3])<620))
assert(!sites[3].known)
hunt()
assert(g.contact&&g.enemies.some(enemy=>dist(enemy,g.contact)<1))
resume()
at(sites[3])
g.permits=2
interact()
assert.equal(g.sector,1)
assert.equal(context()[2],'gate')
assert.equal(context()[0],'Inspect gate')
track()
assert.equal(g.way,3)
resume()
run(1.5)
assert(g.enemies.some(enemy=>enemy.last&&dist(enemy.last,p)<120))
assert(g.bolts.length||p.shield<stats.maxShield)
g.enemies.slice().forEach(enemy=>strike(enemy,100))
tick(1/60)
assert.equal(g.cr,balance)
assert.equal(context()[0],'Transit')

// Defense waves and active captures keep their own behavior during clearance.
fresh(2);g.enemies=[]
at(sites[1]);tick(1/60)
assert(g.enemies.every(enemy=>enemy.raid))
assert(!rallyActive())
g.enemies=[];tick(1/60)
assert.equal(g.job.wave,2)
assert(!g.cleared)
assert(!sites[3].known)
fresh(12)
g.enemies=g.enemies.filter(enemy=>enemy.mark===g.job.id)
assert(!rallyActive())
strike(g.enemies[0],100);tick(1/60)
assert(target().disabled)
assert(!g.cleared)
g.job.restart=g.time
tick(1/60)
assert(!target().disabled)
assert.equal(g.enemies.length,1)

// Pirate wrecks still give 2 fuel and carry equipment; hulks give 7 fuel.
fresh();g.enemies=[];addFoe({x:p.x+180,y:p.y})
const credits=g.cr
strike(g.enemies[0],100)
tick(1/60)
const wreck=sites.at(-1)
p.fuel=50
at(wreck);interact();run(2.1)
assert.equal(mode,'salvage')
assert(!nodes.panel.innerHTML.includes('Scrap · 2 mass'))
collect(1)
assert(!wreck.used)
collect(0)
assert.equal(p.fuel,52)
assert.equal(g.cr,credits)
assert.equal(g.manifest.length,0)
at(sites[12]);interact();run(2.1)
assert(nodes.panel.innerHTML.includes('Scrap · 2 mass · 30 cr'))
collect(1)
assert.equal(p.fuel,59)
assert.equal(g.cr,credits)
assert.equal(g.manifest[0].cash,30)
at(sites[13]);interact();run(2.1);collect(0)
assert.equal(p.fuel,66)
assert.equal(g.permits,1)
at(sites[1]);interact()
assert.equal(g.cr,credits+30)
assert.deepEqual(g.stock,[0,3,2])
trade('fuel',48)
assert.equal(p.fuel,91)
assert.equal(g.stock[1],2)
g.fit.utility='salvageRig'
assert.equal(scrapValue(sites[14]),38)
assert.equal(scrapValue(wreck),0)

fresh()
for(const site of sites)site.known=true
g.jobs[5].part=null
assert(!contract(5).includes('bonus'))
accept(5);at(target());interact()
assert.equal(g.cr,160+200)
assert.equal(g.permits,1)
assert(!note.includes('bonus'))
assert.equal(readRun(JSON.stringify({gateRun:'0.5.6',run:g})).cr,g.cr)
console.log('Gate rally, credit and fuel tests passed')
`)
