const fs=require('fs'),vm=require('vm')
let s=fs.readFileSync('dist/index.html','utf8')
let ctx=new Proxy({},{get:(o,k)=>o[k]||(()=>ctx)}),el=()=>({style:{},classList:{toggle(){}},getContext:()=>ctx,showModal(){this.open=true},close(){this.open=false},replaceChildren(){},append(){}})
let doc={documentElement:{outerHTML:s},getElementById:id=>test[id],querySelectorAll:()=>[el(),el(),el(),el()],querySelector:q=>q=='dialog[open]'?[test.album,test.settings,test.atlas,test.letter].find(o=>o.open):q=='#data'?{textContent:'{}'}:el(),createElement:el}
let test={document:doc,console,innerWidth:390,innerHeight:844,devicePixelRatio:2,Image:class{naturalWidth=1600;naturalHeight=900},Path2D:class{},requestAnimationFrame:()=>{}}
for(let id of s.matchAll(/id="(\w+)"/g))test[id[1]]=el()
vm.runInNewContext(s.split('<script>')[1].split('</script>')[0]+`
route.onclick();closeMap.onclick()
let tm=0;for(let i=0;i<3500;i++)frame(tm+=60)
console.log("完成自动游览",doneSet.size)
if(!letter.open||doneSet.size!==9)throw Error('autoplay')
letter.close();auto=false;innerWidth=1440;innerHeight=900;resize()
for(let j=0;j<9;j++){start(j);for(let z=0;z<goals[j];z++){frame(tm+=60);phase=j===0?2.3:1.55;act(j===0||j>=6?0:want())}if(score!==goals[j])throw Error(j);console.log(j,'ok')}
`,test)
