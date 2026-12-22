const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),mem={},elements={}
const old='luf19-season1-v1',source=JSON.stringify({days:[],fav:[1,78],colors:{1:'#ffffff'},rivals:{'1-78':[[0,2]]}})
const context={assert,console,URL,Blob,old,source,mem,confirm:()=>true,document:{getElementById:id=>elements[id]??={showModal(){},close(){}},createElement:()=>({click(){}})},localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},setTimeout}
const html=read('index.html')
vm.createContext(context)
for(const s of [read('base.js'),html.split('<script>')[1].split('</script>')[0],read('sedes.js'),read('motor.js'),read('mercado.js'),read('economia.js'),read('panel.js'),read('registro.js'),read('direccion.js'),read('banco22.js'),read('tecnicos22.js'),read('temporada22.js')])vm.runInContext(s,context)
vm.runInContext(`(async()=>{
 mem[old]=source
 // El almacenamiento se sustituye por una copia en memoria para probar la migración.
 storeLarge=async(data,badges)=>{mem[key]=data}
 init();await boot()
 assert.equal(mem[old],source)
 assert.equal(state.fav.join(','),'1,78')
 assert.equal(state.colors[1],'#ffffff')
 assert.equal(level(1,78,0),2)
 assert.ok(app.innerHTML.includes('Inicio'))
 assert.equal(pro().j,0)
 let [x,y]=pairs(0)[0],home=lineup(x,'L'),away=lineup(y,'L')
 pro().details['L-0-0']=[{xi:home,events:[['gol',home[10],35,home[9]],['roja',home[3],63,null]],fixed:true},{xi:away,events:[],fixed:true}]
 let r=pairs(0).map(()=>[0,0,0,null]);r[0]=[1,0,1,null]
 apply(0,r);state.days.push(r)
 assert.equal(P()[home[10]].g,1);assert.equal(P()[home[9]].a,1);assert.equal(P()[home[3]].min,63)
 assert.equal(P()[home[3]].r,1)
 await save()
 await boot()
 assert.equal(pro().j,1);assert.equal(mem[old],source)
 assert.equal(P()[home[10]].g,1)
 for(let page=26;page<=30;page++)go(page)
 profile20(home[10]);export20()
 console.log("OK · Preferencias, acta, menú, restauración y exportación")
})()`,context).catch(e=>{console.error(e);process.exitCode=1})
