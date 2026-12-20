global.window=global;let ctx=new Proxy({},{get:()=>()=>ctx});global.document={querySelector:()=>({style:{},getContext:()=>ctx}),createElement:()=>({getContext:()=>ctx})};global.requestAnimationFrame=()=>{}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
draw();state='choose';draw()
for(let j=0;j<3;j++){
init(j);inventory();draw();inventory()
for(let i=0;i<24000;i++){
if(state=='camp'){draw();load();route(2)}
if(state!='play')break
let m=nearest(p);if(m){target=m;mouse=m;if(dist(m,p)<(j?370:190))action('q');if(m.wind>0&&m.wind<.15&&dist(p,m)<m.rad)action(' ')}
if(p.hp<p.max*.58)action('e')
tick(.02);if(i%25==0)draw()
}
draw();console.log(j,state,p.room,p.hp,p.lv,p.kills)}
init(0);for(let i=0;i<2400&&state=='play';i++)tick(.02);console.log(state);load();console.log(state,p.hp)`)
