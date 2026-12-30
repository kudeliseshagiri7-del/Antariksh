
const photos=["photo/0.jpg", "photo/1.jpg", "photo/2.jpg", "photo/3.jpg", "photo/4.jpg", "photo/5.jpg", "photo/6.jpg", "photo/7.jpg", "photo/8.jpg", "photo/9.jpg", "photo/10.jpg", "photo/11.jpg", "photo/12.jpg", "photo/13.jpg", "photo/14.jpg", "photo/15.jpg", "photo/16.jpg", "photo/17.jpg", "photo/18.jpg", "photo/19.jpg", "photo/20.jpg", "photo/21.jpg", "photo/22.jpg", "photo/23.jpg", "photo/24.jpg"],links=["https://images-assets.nasa.gov/image/PIA03149/PIA03149~medium.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar-system/mercury/images/messenger_high_resolution_view_of_mercury_pia_13840.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar-system/venus/images/venus_from_mariner_10.jpg", "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/mars/resources/detail_files/7/7668_Mars-viking-2-orbiter-global-view-partial-valles-marinares-PIA04304-full2.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/4204/Jupiter_against_black_background_of_space.jpeg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/730/Saturn_and_its_rings.jpeg", "https://images-assets.nasa.gov/image/PIA18182/PIA18182~medium.jpg", "https://images-assets.nasa.gov/image/PIA01492/PIA01492~medium.jpg", "https://images-assets.nasa.gov/image/PIA00302/PIA00302~medium.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/phobosincolor_pia10369.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/435/Deimos732X520-1.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/carousel_io_4.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/2/204_PIA19048.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/2/PIA24681_Juno_Ganymede_Close-Up.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/5376/Callisto-1.jpeg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/49_PIA14909_768.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/394/PIA17184-1.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/PIA00036.jpg", "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/PIA00141.jpg", "https://images-assets.nasa.gov/image/PIA00317/PIA00317~medium.jpg", "https://cdn.esahubble.org/archives/images/screen/heic0516a.jpg", "https://cdn.esahubble.org/archives/images/screen/potw1343a.jpg", "https://cdn.eso.org/images/screen/eso1242a.jpg", "https://cdn.esahubble.org/archives/images/screen/heic1502a.jpg"],cloud="maps/clouds.png";const maps=["maps/sun.jpg", "maps/mercury.jpg", "maps/venus_atmosphere.jpg", "maps/earth_daymap.jpg", "maps/mars.jpg", "maps/jupiter.jpg", "maps/saturn.jpg", "maps/uranus.jpg", "maps/neptune.jpg", "maps/moon.jpg"]
const data=`Sun|సూర్యుడు|Star • 1.39 million km|సూర్యుడి గురుత్వాకర్షణ గ్రహాలను కక్ష్యల్లో ఉంచుతుంది. కేంద్రంలో హైడ్రోజన్ కలిసి హీలియంగా మారినప్పుడు శక్తి విడుదలవుతుంది. ఆ కాంతి భూమిని చేరడానికి దాదాపు 8 నిమిషాల 20 సెకన్లు పడుతుంది.
Mercury|బుధుడు|4,880 km • 88 రోజులు|సూర్యుడికి అత్యంత దగ్గరి గ్రహం. వేడిని నిలుపుకునే దట్టమైన వాతావరణం లేకపోవడంతో పగలు విపరీతమైన వేడి, రాత్రి తీవ్రమైన చలి ఉంటాయి.
Venus|శుక్రుడు|12,104 km • 225 రోజులు|కార్బన్ డయాక్సైడ్‌తో నిండిన వాతావరణం వేడిని బంధిస్తుంది. అందుకే బుధుడి కంటే దూరంగా ఉన్నా ఇదే అత్యంత వేడి గ్రహం. భూమితో పోలిస్తే వ్యతిరేక దిశలో తిరుగుతుంది.
Earth|భూమి|12,742 km • 365¼ రోజులు|భూమి తన అక్షంపై తిరగడం వల్ల పగలు, రాత్రి ఏర్పడతాయి. అక్షం సుమారు 23.5° వంగి ఉండటంతో సూర్యుడి చుట్టూ తిరిగేటప్పుడు రుతువులు మారుతాయి. ఉపరితలంలో సుమారు 71% నీటితో కప్పబడి ఉంది.
Mars|అంగారకుడు|6,779 km • 687 రోజులు|మట్టిలోని ఇనుము ఆక్సైడ్ల వల్ల ఎర్రగా కనిపిస్తుంది. ఎండిపోయిన నదీ మార్గాలు ఒకప్పుడు ఇక్కడ నీరు ప్రవహించిందని సూచిస్తాయి. ధ్రువాల వద్ద మంచు ఉంది.
Jupiter|బృహస్పతి|139,820 km • 11.86 ఏళ్లు|అతి పెద్ద గ్రహం. ప్రధానంగా హైడ్రోజన్, హీలియంతో ఏర్పడింది. రంగుల పట్టీలు వేర్వేరు దిశల్లో వీచే గాలులను చూపుతాయి. ఎర్రటి పెద్ద మచ్చ ఒక భారీ తుఫాను.
Saturn|శని|116,460 km • 29.5 ఏళ్లు|వలయాలు ఒకే ఘన పలకలా కనిపిస్తాయి. నిజానికి అవి వేర్వేరు వేగాలతో శని చుట్టూ తిరిగే అనేక మంచు ముక్కలు, రాతి కణాల సమూహాలు.
Uranus|యురేనస్|50,724 km • 84 ఏళ్లు|దీని అక్షం దాదాపు 98° వంగి ఉంటుంది. అందుకే పక్కకు ఒరిగి తిరుగుతున్నట్లు కనిపిస్తుంది. ధ్రువాల వద్ద ఎన్నో ఏళ్లపాటు నిరంతర వెలుతురు లేదా చీకటి ఉంటుంది.
Neptune|నెప్ట్యూన్|49,244 km • 165 ఏళ్లు|సూర్యుడికి అత్యంత దూరంలో ఉన్న గ్రహం. సూర్యకాంతి చాలా తక్కువగా అందినా గంటకు 2,000 కి.మీ. కంటే వేగంగా గాలులు వీస్తాయి. మీథేన్ ఎరుపు కాంతిని గ్రహిస్తుంది.
Moon|చంద్రుడు|3,475 km|చంద్రుడు తన అక్షంపై తిరిగే సమయం, భూమిని చుట్టే సమయం దాదాపు సమానం. అందుకే మనకు ఒకే వైపు కనిపిస్తుంది. సూర్యకాంతి పడిన భాగం మనకు కనిపించే తీరు మారడంతో చంద్రకళలు ఏర్పడతాయి.
Phobos|ఫోబోస్|22 km|అంగారకుడికి దగ్గరగా తిరుగుతుంది. ఒక్క కక్ష్య పూర్తి చేయడానికి ఎనిమిది గంటల కంటే తక్కువ పడుతుంది.
Deimos|డీమోస్|12 km|ఫోబోస్ కంటే చిన్నది, దూరంగా ఉంటుంది. ధూళి గుంతలను కప్పడంతో ఉపరితలం నునుపుగా కనిపిస్తుంది.
Io|ఐఓ|3,643 km|బృహస్పతి, ఇతర చంద్రుల గురుత్వ ప్రభావంతో లోపల వేడి పుడుతుంది. దీంతో అనేక అగ్నిపర్వతాలు చురుకుగా ఉంటాయి.
Europa|యూరోపా|3,122 km|పగుళ్లతో ఉన్న మంచు పొర కింద ఉప్పునీటి సముద్రం ఉండవచ్చని శాస్త్రవేత్తలు భావిస్తున్నారు.
Ganymede|గానిమీడ్|5,268 km|సౌర కుటుంబంలో అతి పెద్ద చంద్రుడు. బుధుడి కంటే పెద్దది. సొంత అయస్కాంత క్షేత్రం ఉంది.
Callisto|క్యాలిస్టో|4,821 km|పురాతన ఉపరితలంపై అనేక ఢీకొన్న గుంతలు ఉన్నాయి. అవి సౌర కుటుంబ ప్రారంభ చరిత్రకు ఆధారాలు.
Titan|టైటాన్|5,150 km|దట్టమైన నైట్రోజన్ వాతావరణం ఉంది. ద్రవ మీథేన్, ఈథేన్ సరస్సులు కనిపిస్తాయి.
Enceladus|ఎన్సెలడస్|504 km|దక్షిణ ధ్రువం దగ్గర పగుళ్ల నుంచి నీటి ఆవిరి, మంచు కణాలు బయటకు వస్తాయి. ఇవి లోపల సముద్రం ఉందని సూచిస్తాయి.
Titania|టైటానియా|1,578 km|యురేనస్‌కు అతి పెద్ద చంద్రుడు. పొడవైన లోయలు, పగుళ్లు దీని ఉపరితలంలో మార్పులను సూచిస్తాయి.
Miranda|మిరాండా|472 km|ఎత్తైన కొండ అంచులు, లోయలు, వేర్వేరు ఆకృతుల ప్రాంతాలు పక్కపక్కనే కనిపిస్తాయి.
Triton|ట్రైటన్|2,707 km|నెప్ట్యూన్ భ్రమణానికి వ్యతిరేక దిశలో చుట్టూ తిరుగుతుంది. నెప్ట్యూన్ గురుత్వాకర్షణ దీనిని పట్టుకుని ఉండవచ్చు.
Sirius A|సిరియస్ ఏ|8.6 light-years|రాత్రి ఆకాశంలో అత్యంత ప్రకాశవంతంగా కనిపించే నక్షత్ర వ్యవస్థలో పెద్ద నక్షత్రం. దీని జత సిరియస్ బీ ఒక తెల్ల మరుగుజ్జు నక్షత్రం.
Proxima Centauri|ప్రాక్సిమా సెంటారీ|4.25 light-years|సూర్యుడి తర్వాత మనకు అత్యంత దగ్గరి నక్షత్రం. ఇది ఎర్ర మరుగుజ్జు. దగ్గరగా ఉన్నా కాంతి తక్కువ కావడంతో కంటితో నేరుగా కనిపించదు.
Milky Way|పాలపుంత|Barred spiral|మన సౌర కుటుంబం ఈ గెలాక్సీలోని ఓరియన్ ప్రాంతంలో ఉంది. మనం లోపలి నుంచి చూస్తాం కాబట్టి చీకటి ఆకాశంలో నక్షత్రాల పట్టీలా కనిపిస్తుంది.
Andromeda|ఆండ్రోమెడా|~2.5 million light-years|పాలపుంతకు సమీపంలోని పెద్ద సర్పిల గెలాక్సీ. ఇప్పుడు మనకు కనిపించే కాంతి సుమారు 25 లక్షల సంవత్సరాల క్రితం బయలుదేరింది.`.split('\n').map(x=>x.split('|'))
const T=THREE,$=s=>document.querySelector(s),box=$('section'),r=(()=>{try{return new T.WebGLRenderer({alpha:true,antialias:true})}catch(e){
let domElement=document.createElement('canvas'),ctx=domElement.getContext('2d'),pics={}
return {domElement,basic:true,setPixelRatio(){},setSize(w,h){domElement.width=w;domElement.height=h},render(scene,cam){
scene.updateMatrixWorld();cam.updateMatrixWorld()
let w=domElement.width,h=domElement.height
ctx.clearRect(0,0,w,h)
function project(v){let p=v.project(cam);return [(1+p.x)*w/2,(1-p.y)*h/2]}
for(let obj of group.children){
if(obj.isLineLoop){ctx.beginPath();for(let k=0;k<160;k++)ctx.lineTo(...project(new T.Vector3().fromBufferAttribute(obj.geometry.attributes.position,k).applyMatrix4(obj.matrixWorld)));ctx.closePath();ctx.strokeStyle='#375271';ctx.stroke()}
if(obj.isPoints){ctx.fillStyle='#bdd6ff88';for(let k=0;k<34000;k+=4)ctx.fillRect(...project(new T.Vector3().fromBufferAttribute(obj.geometry.attributes.position,k).applyMatrix4(obj.matrixWorld)),1.6,1.6)}}
for(let {m,i,size} of [...items].sort((a,b)=>a.m.matrixWorld.elements[14]-b.m.matrixWorld.elements[14])){
let [x,y]=project(m.getWorldPosition(new T.Vector3())),d=size*h*cam.zoom/cam.top
if(stellar(i))continue;if(!pics[i]){pics[i]=new Image();pics[i].src=photos[i]}
let p=pics[i];ctx.save();ctx.beginPath();ctx.arc(x,y,d/2,0,7);ctx.clip();ctx.fillStyle='#50799e';ctx.fill();if(p.naturalWidth)ctx.drawImage(p,x-d/2,y-d/2,d,d);ctx.restore()}
}}}})(),scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.1,200),group=new T.Group(),light=new T.DirectionalLight(0xfff7ed,3),ray=new T.Raycaster(),tex=maps.map(m=>{let t=new T.TextureLoader().load(m);t.colorSpace=T.SRGBColorSpace;return t})
box.append(r.domElement);r.setPixelRatio(Math.min(2,devicePixelRatio));cam.position.z=60;light.position.set(-4,3,4);scene.add(group,light,new T.AmbientLight(0xbedaff,.42))
function dust(gal,id){
let pts=[],colors=[]
for(let j=0;j<(gal?34000:4000);j++){
let u=Math.random(),a=u*7+(j%(id===24?2:4))*Math.PI*(id===24?1:.5)+Math.random()*.55,d=u*4.2,w=()=>Math.random()-.5
pts.push(...gal?[d*Math.cos(a)+w()*.65,w()*(1-u+.15),d*Math.sin(a)+w()*.65]:[w()*80,w()*80,-30])
colors.push(...new T.Color(gal?(u<.23?0xffdfae:j%6?0x89baff:0xffadce):0xd6eaff).multiplyScalar(Math.random()))}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));return new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:gal?.026:.018,transparent:true,opacity:.85,blending:T.AdditiveBlending}))}
const skyPath='maps/eso0932a.jpg'
const skyUI=document.createElement('div')
skyUI.style.cssText='position:absolute;right:12px;top:12px;z-index:4;background:#040917cc;border-radius:14px;padding:7px 12px;font-size:12px'
skyUI.innerHTML='<a href="https://www.eso.org/public/images/eso0932a/" target="_blank">ESO/S. Brunier</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a><br><label style="all:unset;display:flex;align-items:center">Sky <input aria-label="Sky brightness" type="range" min="0" max="100" value="64" style="width:88px;accent-color:#85eadb"></label>'
box.append(skyUI)
const brightness=skyUI.querySelector('input')
const skin=document.createElement('style')
skin.textContent='section>label{background:#030712cc;border:1px solid #ffffff25;padding:3px 6px}section{background:#02050b}.bar{z-index:5}#hint{max-width:45%}'
document.head.append(skin)
let pano
if(!r.basic){
 const map=new T.TextureLoader().load(skyPath)
 map.wrapS=T.RepeatWrapping
 pano=new T.ShaderMaterial({
 uniforms:{clock:{value:0},blink:{value:1},sky:{value:map},rot:{value:new T.Matrix3()},aspect:{value:1},power:{value:.64}},
 vertexShader:'varying vec2 coord; void main(){coord=position.xy;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:`varying vec2 coord;uniform sampler2D sky;uniform mat3 rot;uniform float aspect,power,clock,blink;
 void main(){
 vec3 dir=normalize(rot*vec3(coord.x*aspect,coord.y,-1.48));
 vec2 uv=vec2(.5+atan(dir.x,-dir.z)/6.2831853,.5+asin(clamp(dir.y,-1.,1.))/3.14159265);
 vec3 col=texture2D(sky,uv).rgb;
 vec2 cell=uv*vec2(560.,280.);
 vec2 id=floor(cell);
 vec3 seed=fract(vec3(id.xyx)*vec3(.1031,.1030,.0973));
 seed+=dot(seed,seed.yzx+33.33);
 vec3 rnd=fract((seed.xxy+seed.yzz)*seed.zyx);
 vec2 off=fract(cell)-(.18+.64*rnd.xy);
 float d=length(off);
 float tw=.66+blink*(.36*sin(clock*(2.+rnd.y*4.)+rnd.x*23.)+.2*sin(clock*8.1+31.*rnd.z));
 float dotLight=(1.-smoothstep(0.,.115,d))+.24*(1.-smoothstep(0.,.31,d));
 col+=vec3(1.,1.,1.15)*step(.958,rnd.z)*dotLight*tw*1.9;
 gl_FragColor=vec4(col*power*(1.-.16*dot(coord,coord))+vec3(.003,.009,.023),1.);
 }`,depthWrite:false,depthTest:false})
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),pano)
 screen.frustumCulled=false;screen.renderOrder=-1000;scene.add(screen)
}
const baseSky=new T.Matrix4().makeRotationZ(-.38).multiply(new T.Matrix4().makeRotationX(-.15)).multiply(new T.Matrix4().makeRotationY(.22))
const invSky=new T.Matrix4()
function skyUpdate(){
 if(r.basic){
 box.style.background='linear-gradient(rgb(0 0 0 / '+(1-brightness.value/100)+'),rgb(0 0 0 / '+(1-brightness.value/100)+')),url('+skyPath+') '+(50+40*Math.sin(angle+skySeconds*.028))+'% center / cover'
 return}
 invSky.makeRotationFromEuler(group.rotation).invert()
 pano.uniforms.rot.value.setFromMatrix4(invSky.premultiply(baseSky).premultiply(driftMat.makeRotationY(-skySeconds*.027)).premultiply(rollMat.makeRotationX(.14*Math.sin(skySeconds*.047))).multiply(new T.Matrix4().makeRotationX(.53)))
 pano.uniforms.aspect.value=box.clientWidth/box.clientHeight
 pano.uniforms.power.value=brightness.value/100
}

let moons=[[],[],[],[9],[10,11],[12,13,14,15],[16,17],[18,19],[20]],cur,items=[],paused=false,angle=0,tilt=0
const btn=(i,name=data[i][0])=>'<button class="'+(cur===i?'on':'')+'" onclick="show('+i+')">'+name+'</button>'
function reset(){scale=1;px=py=0;transform();angle=0;tilt=cur>=23?.63:cur===0?.53:cur===3?.12:.31;cam.zoom=1;resize()}
function resize(){let w=box.clientWidth,h=box.clientHeight,k=w/h,v=(cur===0?11:cur>=23?5.4:4.65)/Math.min(1,k);cam.top=v;cam.bottom=-v;cam.left=-v*k;cam.right=v*k;cam.updateProjectionMatrix();r.setSize(w,h)}
new ResizeObserver(resize).observe(box)
function zoom(f){if(photographic){scale=Math.min(8,Math.max(1,scale*f));transform();return}cam.zoom=Math.max(.55,Math.min(7,cam.zoom*f));cam.updateProjectionMatrix()}
const astroTime={value:0},sunward={value:new T.Vector3()},extraMap=n=>{
 const m=new T.TextureLoader().load('maps/earth_'+n+'.jpg');m.wrapS=T.RepeatWrapping;return m}
const nightLights=extraMap('nightmap'),vapor=extraMap('clouds')
let solarFocus=false
const globeVertex=`varying vec2 st;varying vec3 norm;
void main(){st=uv;norm=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
function surface(m,uniforms,fragment){
 m.material.dispose()
 m.material=new T.ShaderMaterial({uniforms:{...uniforms,seconds:astroTime},vertexShader:globeVertex,fragmentShader:
 'varying vec2 st;varying vec3 norm;uniform float seconds;'+fragment})
}
function earthModel(m,size){
 surface(m,{day:{value:tex[3]},clouds:{value:vapor},night:{value:nightLights},sun: sunward},`
 uniform sampler2D day,clouds,night;uniform vec3 sun;
 void main(){
 vec3 n=normalize(norm);
 float d=dot(n,sun),lit=smoothstep(-.12,.27,d);
 vec3 base=pow(texture2D(day,st).rgb,vec3(.45455));
 float sea=smoothstep(.045,.18,base.b-base.r);
 float spec=pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),65.)*sea;
 vec2 uvC=st+vec2(-seconds*.0017,0.);
 float cloudAmt=smoothstep(.055,.93,texture2D(clouds,uvC).r);
 float shadow=texture2D(clouds,uvC+vec2(.002,.002)).r;
 vec3 terrain=base*(1.-shadow*.33)+vec3(.52,.54,.49)*spec;
 vec3 daylight=mix(terrain,vec3(.99,.995,1.),cloudAmt*.96)*(.22+.83*sqrt(max(0.,d)));
 vec3 lights=texture2D(night,st).rgb*vec3(2.3,1.65,.94)*(1.-.55*cloudAmt);
 vec3 col=mix(lights+base*.045,daylight,lit);
 float rim=pow(1.-max(0.,n.z),2.8);
 col+=vec3(.16,.48,.94)*rim*(.16+.95*lit);
 col+=vec3(.21,.065,.012)*exp(-abs(d)*16.)*rim;
 gl_FragColor=vec4(col,1.);
 }`)
 const air=new T.Mesh(new T.SphereGeometry(size*1.045,96,64),new T.ShaderMaterial({uniforms:{sun:sunward},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:globeVertex,fragmentShader:`
 varying vec3 norm;uniform vec3 sun;
 void main(){vec3 n=normalize(norm);float a=(1.-smoothstep(.28,.34,n.z))*pow(clamp(n.z/.29,0.,1.),3.)*(.11+.8*smoothstep(-.35,.45,dot(n,sun)));
 gl_FragColor=vec4(.16,.54,1.,a);}`}))
 m.add(air);m.rotation.y=-2.68;m.rotation.z=-.23
}
function solarModel(m,size){
 surface(m,{plasma:{value:tex[0]}},`
 uniform sampler2D plasma;
 void main(){
 float t=seconds*.48;
 vec2 q=st+.0028*vec2(sin(st.y*95.+t*2.+sin(st.x*37.)),cos(st.x*118.-t*2.));
 vec3 a=texture2D(plasma,q).rgb;
 float noise=texture2D(plasma,fract(q*3.+vec2(.002*t,-.007*t))).g;
 float heat=clamp(.19+.91*a.g+.19*noise+.32*a.b,0.,1.);
 vec3 col=mix(vec3(.83,.105,.008),vec3(1.,.68,.065),heat);
 col=mix(col,vec3(1.,.99,.74),smoothstep(.67,1.,heat));
 col+=vec3(.17,.35,.14)*pow(1.-abs(normalize(norm).z),3.);
 gl_FragColor=vec4(col,1.);
 }`)
 const halo=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{seconds:astroTime,radius:{value:size}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 v;uniform float radius;void main(){v=position.xy*2.35;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=v*radius;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 v;uniform float seconds;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 i=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(i),hash(i+vec2(1,0)),b.x),mix(hash(i+vec2(0,1)),hash(i+1.),b.x),b.y);}
 void main(){
 float h=length(v)-1.;if(h<-.006||h>1.34)discard;
 vec2 u=normalize(v);float t=seconds*.52;
 vec2 p=u*(13.-h*7.)+vec2(t*.35,-t*.2);
 float f=noise(p+noise(p*2.-t));
 float strand=noise(u*76.+vec2(f*5.,-h*22.+t));
 float reach=.025+.22*pow(f,2.)+.066*strand;
 float flame=(1.-smoothstep(.0,reach,h))*(.57+strand*.65);
 float arc=0.;
 for(int j=0;j<6;j++){
 float k=float(j),a=k*2.4+.045*sin(t+k);
 vec2 dir=vec2(cos(a),sin(a));vec2 w=v-dir*.981;
 float r=.048+.106*(.5+.5*sin(k*12.3+t));
 float z=abs(length(w)+.013*(strand-.5)-r);
 arc+=exp(-z*115.)*(.3+.7*f);
 }
 vec3 col=vec3(1.,.24,.025)*(flame+arc+.35*exp(-h*7.))+vec3(1.,.62,.14)*exp(-h*35.)+vec3(.26,.065,.008)*exp(-h*2.8);
 gl_FragColor=vec4(col,1.-smoothstep(.95,1.34,h));}`}))
 halo.frustumCulled=false;m.add(halo)
}

function body(i,size,dist=0,a=0){
let star=!i||i>=21,mat=star?T.MeshBasicMaterial:T.MeshStandardMaterial,m=new T.Mesh(new T.SphereGeometry(size,64,48),new mat({map:i<=9?tex[i]:null,color:i===21?0xbfeaff:i===22?0xff5934:i===16?0xffbd60:i===12?0xffdb77:i>9?0xb8b2a8:0xffffff}))
if(i===3)earthModel(m,size)
if(i===0)solarModel(m,size)
if(stellar(i)&&!r.basic){
 solarModel(m,size)
 const shade=new T.Color(i===21?'#8dcaff':i===22?'#ff613b':extraStars[i-25][5]).convertLinearToSRGB()
 const halo=m.children[0]
 for(const material of [m.material,halo.material]){
  material.uniforms.tint={value:shade}
  material.uniforms.pulse={value:1}
  material.fragmentShader='uniform vec3 tint;uniform float pulse;'+material.fragmentShader
 }
 m.material.fragmentShader=m.material.fragmentShader.replace('gl_FragColor=vec4(col,1.);',`
 float energy=clamp(.08+.68*heat+.2*noise+.15*pow(1.-abs(normalize(norm).z),3.),0.,1.);
 vec3 color=mix(tint*tint*.58,tint,energy);
 color=mix(color,vec3(1.),smoothstep(.60,1.,energy)*.87);
 gl_FragColor=vec4(color*pulse,1.);`)
 halo.material.fragmentShader=halo.material.fragmentShader.replace('vec4(col,1.-smoothstep','vec4(tint*col.r*pulse,1.-smoothstep')
 m.rotation.y=i*1.31
}
if(i===10||i===11)m.scale.set(1.2,.81,.9)
if(i===21){m.material.map=null}
if(i===6)for(let [x,y,o] of [[1.19,1.48,.38],[1.49,1.84,.88],[1.91,2.13,.65],[2.14,2.24,.3]]){let ring=new T.Mesh(new T.RingGeometry(size*x,size*y,120),new T.MeshBasicMaterial({color:0xe2c395,side:T.DoubleSide,transparent:true,opacity:o}));ring.rotation.x=Math.PI/2;m.add(ring)}
if(dist){let p=Array.from({length:160},(_,j)=>new T.Vector3(dist*Math.cos(j*Math.PI/80),0,dist*Math.sin(j*Math.PI/80)));group.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(p),new T.LineBasicMaterial({color:0x365274,transparent:true,opacity:.65})))}
let l=document.createElement('label');l.textContent=data[i][0];l.onclick=()=>show(i);l.hidden=photographic;box.append(l);items.push({m,l,i,size,dist,a});group.add(m)}

let photographic=false,scale=1,px=0,py=0
const photo=$('#photo'),img=$('#photo img')
function transform(){px=Math.max(-box.clientWidth*scale*.45,Math.min(box.clientWidth*scale*.45,px));py=Math.max(-box.clientHeight*scale*.45,Math.min(box.clientHeight*scale*.45,py));img.style.transform='translate('+px+'px,'+py+'px) scale('+scale+')'}
function mode(value){photographic=value;show(cur,true,true)}
const extraStars=[
['Vega','వేగా','25','Lyra','నీలి తెలుపు రంగులో కనిపిస్తుంది. దీని చుట్టూ ధూళి కణాల వలయం ఉంది.','#96caff'],
['Arcturus','ఆర్క్టూరస్','37','Boötes','ఇది నారింజ రంగు దిగ్గజ నక్షత్రం. దీని ఉపరితలం సూర్యుడి కంటే చల్లగా ఉంటుంది.','#ffae61'],
['Altair','ఆల్టెయిర్','17','Aquila','అత్యంత వేగంగా తిరుగుతుంది. అందువల్ల ధ్రువాల దగ్గర కొద్దిగా చదునుగా ఉంటుంది.','#d3e6ff'],
['Aldebaran','ఆల్డెబరాన్','65','Taurus','వృషభ రాశిలో ఎద్దు కన్నులా కనిపించే నారింజ రంగు దిగ్గజ నక్షత్రం.','#ff9653'],
['Pollux','పోలక్స్','34','Gemini','మిథున రాశిలో కాస్టర్ పక్కన కనిపిస్తుంది. దీని చుట్టూ ఒక భారీ గ్రహం తిరుగుతోంది.','#ffce82'],
['Capella','కపెల్లా','43','Auriga','మన కంటికి ఒకే నక్షత్రంలా కనిపించినా ఇది అనేక నక్షత్రాల వ్యవస్థ. రెండు ప్రకాశవంతమైన దిగ్గజాలు ఇందులో ఉన్నాయి.','#ffe198'],
['Fomalhaut','ఫోమల్‌హాట్','25','Piscis Austrinus','ఈ తెల్లని నక్షత్రం చుట్టూ రాతి వస్తువుల ఢీకొనడం వల్ల ఏర్పడే ధూళి వలయం ఉంది.','#e2eeff'],
['Regulus','రెగ్యులస్','79','Leo','సింహ రాశిలో ప్రకాశవంతమైన నక్షత్ర వ్యవస్థ. ప్రధాన నక్షత్రం వేగంగా తిరుగుతుంది.','#99bfff'],
['Antares','అంటారెస్','550','Scorpius','వృశ్చిక రాశిలో కనిపించే ఎర్రని మహాదిగ్గజం. దీని ఎరుపు రంగుకు కారణం తక్కువ ఉపరితల ఉష్ణోగ్రత.','#ff7644'],
['Spica','స్పైకా','250','Virgo','కన్యా రాశిలో కనిపించే దగ్గరి జంట. ఇవి ఒకదాని చుట్టూ మరొకటి దాదాపు నాలుగు రోజుల్లో తిరుగుతాయి.','#8caeff']]
for(const [n,t,d,k,f] of extraStars)data.push([n,t,'≈ '+d+' light-years · '+k,f])
const starIDs=[0,21,22,...extraStars.map((_,j)=>25+j)]
const stellar=i=>i===21||i===22||i>=25
const gleam=document.createElement('canvas'),pen=gleam.getContext('2d')
gleam.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
box.append(gleam)
const toggle=document.createElement('button')
toggle.style.cssText='display:block;font-size:12px;margin:4px auto;padding:4px 10px'
skyUI.append(toggle)
let flicker=!matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0
function syncTwinkle(){toggle.textContent='✦ Twinkle '+(flicker?'On':'Off');toggle.setAttribute('aria-pressed',flicker)}
toggle.onclick=()=>{flicker=!flicker;syncTwinkle()};syncTwinkle()
function shine(dt){
 if(!paused&&flicker)elapsed+=dt
 if(pano){pano.uniforms.clock.value=elapsed;pano.uniforms.blink.value=Number(flicker)}
 if(!stellar(cur)||!r.basic)return
 let w=box.clientWidth,h=box.clientHeight
 if(gleam.width!==w||gleam.height!==h){gleam.width=w;gleam.height=h}
 pen.clearRect(0,0,w,h)
 let t=elapsed+cur*1.72,b=flicker?1+.17*Math.sin(t*5)+.11*Math.sin(t*8.7)+.06*Math.sin(t*13.4):1
 let color=cur===22?'#ff7446':cur===21?'#93cdff':extraStars[cur-25][5]
 let rad=Math.min(w,h)*.26*Math.sqrt(cam.zoom)*b
 pen.save();pen.translate(w/2+w*.04*Math.sin(starAge*.65),h/2+h*.025*Math.sin(starAge*.86));pen.globalCompositeOperation='lighter'
 let g=pen.createRadialGradient(0,0,0,0,0,rad)
 for(let [x,a] of [[0,'ff'],[.045,'ff'],[.10,'bf'],[.22,'50'],[.52,'19'],[1,'00']])g.addColorStop(x,color+a)
 pen.fillStyle=g;pen.fillRect(-rad,-rad,2*rad,2*rad)
 for(let i=0;i<8;i++){pen.rotate(Math.PI/4);let len=rad*(i%2?.64:.28),s=pen.createLinearGradient(0,0,len,0);s.addColorStop(0,'#ffffffdf');s.addColorStop(1,color+'00');pen.fillStyle=s;pen.beginPath();pen.moveTo(0,-1.6);pen.lineTo(len,0);pen.lineTo(0,1.6);pen.fill()}
 pen.fillStyle='white';pen.beginPath();pen.arc(0,0,rad*.049,0,7);pen.fill();pen.restore()
}

// Animated sky. The camera drift and transient events illustrate accelerated time.
const fx=document.createElement('canvas'), ink=fx.getContext('2d')
fx.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
box.insertBefore(fx,gleam)
let skySeconds=0,skyRate=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1
const drift=document.createElement('button')
drift.style.cssText='display:block;font-size:12px;padding:4px 10px;margin:auto'
skyUI.append(drift)
function setDrift(rate){
 skyRate=rate
 drift.textContent=['Sky · Still','Sky · Drift','Sky · Fast'][rate]
 drift.title='Change sky speed'
}
setDrift(skyRate)
drift.onclick=()=>setDrift((skyRate+1)%3)
const driftMat=new T.Matrix4(),rollMat=new T.Matrix4()
function glow(x,y,size,c){
 const g=ink.createRadialGradient(x,y,0,x,y,size)
 for(let [p,a] of [[0,'ff'],[.08,'ee'],[.24,'70'],[.6,'18'],[1,'00']])g.addColorStop(p,c+a)
 ink.fillStyle=g;ink.fillRect(x-size,y-size,size*2,size*2)
}
function tail(len,width,bend,color,opacity){
 const g=ink.createLinearGradient(0,0,len,bend)
 g.addColorStop(0,'#ffffff');g.addColorStop(.14,color+'cb');g.addColorStop(.55,color+'49');g.addColorStop(1,color+'00')
 ink.fillStyle=g;ink.globalAlpha=opacity
 ink.beginPath();ink.moveTo(0,0);ink.quadraticCurveTo(len*.5,-width*.19,len,bend-width)
 ink.lineTo(len,bend+width);ink.quadraticCurveTo(len*.5,width*.19,0,0);ink.fill()
}
const panel=$('aside'), stage=$('main')
skin.textContent+=`
body{height:100dvh;display:flex;flex-direction:column;overflow:hidden}
header,footer{flex:none}main{flex:1;min-height:0;height:auto}
main.wide{grid-template-columns:100%;grid-template-rows:100%}
main.wide aside{display:none}main.wide section{height:100%}
section,aside{min-height:0}
#dismiss{float:right;margin:0 0 4px 4px;font-size:19px;padding:4px 12px}
@media(max-width:800px){main:not(.wide) section{height:50%}main.wide section{flex:1}}
`
function notes(open){
 stage.classList.toggle('wide',!open)
 panel.hidden=!open;resize()
 if(open)panel.insertAdjacentHTML('afterbegin','<button id="dismiss" aria-label="Close details" title="Close (Esc)" onclick="notes(false)">×</button>')
}
addEventListener('keydown',e=>{if(e.key==='Escape')notes(false)})
$('header>button').onclick=()=>{photographic=false;show(0,false)}
// A diffuse dust plume and a narrow ion filament sampled from smooth density fields.
function plume(dust){
 const layer=document.createElement('canvas');layer.width=700;layer.height=240
 const ctx=layer.getContext('2d'),im=ctx.createImageData(700,240)
 let seed=351
 for(let x=0;x<700;x++){
  const u=x/700,sigma=dust?5+32*Math.pow(u,.78):3+7*u,mid=120+(dust?74*u*u:2*Math.sin(11*u))
  for(let y=0;y<240;y++){
   const k=(y*700+x)*4,v=(y-mid)/sigma
   seed=seed*16807%2147483647
   const grain=.87+.23*seed/2147483647+.06*Math.cos(6*v+3*u)
   const density=Math.exp(-.5*v*v)*Math.pow(1-u,2.4)*grain
   im.data.set(dust?[255,223,178,146*density]:[136,202,255,115*density],k)
  }
 }
 ctx.putImageData(im,0,0);return layer
}
const dustLayer=plume(true),gasLayer=plume(false)
let cometPos=null
function drawComet(w,h,t,light){
 const cycle=Math.floor((t+8)/38),u=((t+8)%38)/27
 if(u>=1)return
 const p=u-.045*Math.sin(2*Math.PI*u),side=cycle%2?-1:1
 const x=w*(.5+side*1.34*(p-.5)),y=h*(.36-.19*Math.sin(Math.PI*p)+.05*Math.sin(cycle*2.4)+.13*p)
 const size=Math.min(w*.24,h*.38,320)*(.65+.42*Math.sin(Math.PI*p))
 const a=light*Math.min(1,p*8,(1-p)*6)
 cometPos={x,y}
 ink.save();ink.translate(x,y)
 ink.rotate(Math.atan2(y-h*.5,x-w*.5))
 ink.globalAlpha=a*.72
 ink.drawImage(gasLayer,0,-size*120/700,size,size*240/700)
 ink.scale(1,-side)
 ink.rotate(-.08)
 ink.globalAlpha=a
 ink.drawImage(dustLayer,0,-size*.86*120/700,size*.86,size*.86*240/700)
 for(let j=0;j<86;j++){
  let q=(t*.14+j*.618034)%1
  ink.globalAlpha=a*.45*(1-q)**2
  ink.fillStyle='#ffe5bf'
  ink.fillRect(q*size*.84,size*(.093*q*q+(.006+.038*q)*Math.sin(j*71.2)),1.2,1.2)
 }
 ink.globalAlpha=a*.62;glow(0,0,size*.098,'#a7dfce')
 ink.globalAlpha=a;glow(0,0,Math.max(6,size*.031),'#fffae7')
 ink.fillStyle='#fffcf0';ink.beginPath();ink.arc(0,0,1.35,0,7);ink.fill();ink.restore()
}

function eventsSky(){
 cometPos=null
 const w=box.clientWidth,h=box.clientHeight,t=skySeconds
 if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
 ink.clearRect(0,0,w,h)
 if(!skyRate||!Number(brightness.value))return
 const light=Math.min(1,brightness.value/58)
 ink.save();ink.globalCompositeOperation='lighter'
 drawComet(w,h,t,light)
 for(let j=0;j<3;j++){
  const cycle=9.7+j*3.2,sec=t+1.1+j*4.3,epoch=Math.floor(sec/cycle),u=(sec%cycle)/1.38
  if(u>1)continue
  const seed=epoch*7.43+j*2.4
  ink.save();ink.translate(w*(.5+.31*Math.sin(seed)+(.5-u)*.32),h*(.24+.2*Math.cos(seed*1.3)+u*.29))
  ink.rotate(-Math.atan2(h*.29,w*.32))
  const a=light*Math.sin(u*Math.PI)
  tail(Math.min(155,w*.19)*a,1.5,0,'#a8ceff',a)
  ink.globalAlpha=a;glow(0,0,7,'#c8e6ff');ink.restore()
 }
 ink.restore()
 ink.save();ink.globalCompositeOperation='destination-out'
 for(const obj of items){
  if(!obj.m.visible)continue
  const pt=obj.m.getWorldPosition(new T.Vector3()).project(cam)
  ink.beginPath();ink.arc((1+pt.x)*w/2,(1-pt.y)*h/2,obj.size*cam.zoom*h/(2*cam.top),0,7);ink.fill()
 }
 ink.restore()
}

let starAge=0
function show(i,open=true,explicit=false){
 if(!explicit&&(stellar(i)||i===0))photographic=false
 solarFocus=i===0&&open
 if(i>=25)photographic=false
 gleam.style.display=photographic||!stellar(i)||!r.basic?'none':'block'
 starAge=0

fx.hidden=photographic;cur=i;skyUI.hidden=photographic;reset();photo.hidden=!photographic;if(i<25)img.src=photos[i];img.alt=data[i][0];items.forEach(x=>x.l.remove());items=[];group.traverse(x=>{x.geometry?.dispose();x.material?.dispose()});group.clear()
let [name,title,fact,desc]=data[i],parent=moons.findIndex(m=>m.includes(i)),tab=(i===23||i===24)?2:i>=21?1:0,ids=tab===2?[23,24]:tab?starIDs:[0,1,2,3,4,5,6,7,8]
$('nav').innerHTML=['Planets','Stars','Galaxies'].map((n,j)=>'<button class="'+(j===tab?'on':'')+'" onclick="show('+[3,21,23][j]+',false)">'+n+'</button>').join('')
$('footer').innerHTML=ids.map(j=>btn(j)).join('')
$('footer .on')?.scrollIntoView({block:'nearest',inline:'center'})
$('aside').innerHTML='<small>'+(!i?'SOLAR SYSTEM':parent>0?data[parent][0].toUpperCase()+' / MOON':tab===2?'GALAXY':tab?'STAR':'PLANET 0'+i+' / 08')+'</small><h1>'+name+'</h1><h2>'+title+'</h2><article>'+(i>0&&i<9?'సగటు వ్యాసం • పరిభ్రమణ కాలం<br>':parent>0?'సగటు వ్యాసం · ':'')+fact+'</article><p>'+desc+'</p>'+(parent>0?btn(parent,'← '+data[parent][0]):i>0&&i<9?'<small>సహజ ఉపగ్రహాలు · SELECTED</small><br>'+(moons[i].map(j=>btn(j)).join('')||'సహజ ఉపగ్రహాలు లేవు'):!i?'<p>గ్రహాల పేర్లపై క్లిక్ చేసి వాటి చంద్రులను చూడండి.</p>':'')+'<details><summary>Model notes & credits</summary>Illustrative orbits and spins. Selected moons only. Other moons reuse the lunar map as a visual placeholder. Stars and galaxies are artistic models. Light-year = కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరం.<br><a target="_blank" href="https://science.nasa.gov/">NASA Science</a> · <a href="https://www.solarsystemscope.com/textures/" target="_blank">Solar System Scope textures</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, mapped and shaded) · Three.js MIT · Earth clouds from Three.js examples · ESA/Hubble and ESO images CC BY 4.0</details>'
let credit=['NASA / ESA Hubble · H. Bond & M. Barstow','ESA / Hubble & NASA · D. Froelich','ESO / VVV Consortium · I. Toledo, M. Kornmesser','NASA / ESA Hubble · J. Dalcanton, B. F. Williams, L. C. Johnson & PHAT'][i-21]||'NASA · Mission imagery'
let note=['Solar observation','Mercury','Mariner 10 · UV','Apollo 17 · Blue Marble','Viking','Jupiter','Saturn','Voyager','Voyager','Moon','Phobos','Deimos','Io','Europa','Juno','Callisto','Titan & Saturn','South polar plumes','Titania','Surface detail','Triton','Sirius system','Proxima Centauri','Milky Way · Central region · Infrared','Andromeda · Partial mosaic'][i]
$('aside').insertAdjacentHTML('afterbegin','<div id="switch"><button onclick="mode(true)" class="'+(photographic?'on':'')+'">Photo</button><button onclick="mode(false)" class="'+(!photographic?'on':'')+'">'+(r.basic?'Orbit view':'3D model')+'</button></div><div id="credit">'+(photographic?note+' · <a target="_blank" href="'+links[i]+'">'+credit+' ↗</a><br>కొన్ని చిత్రాల్లో రంగులు ప్రాసెస్ చేశారు.':'Simulation · Accelerated sky, comet and meteors. Sizes and orbits are illustrative.')+'</div>')
$('#hint').innerHTML=photographic?'PHOTO &nbsp; / &nbsp; '+name+' · Drag to pan · Zoom ±':(r.basic?'Orbit view · WebGL unavailable':'3D MODEL · Drag to rotate')
$('.bar button:nth-child(3)').hidden=photographic
if(i>=25)$('#switch button').remove()
if(stellar(i)){
 $('#switch').insertAdjacentHTML('afterend','<select aria-label="Choose star" style="width:100%;padding:9px;background:#162338;color:white;border-radius:10px;margin-bottom:12px" onchange="show(Number(this.value))">'+starIDs.map(j=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+data[j][0]+'</option>').join('')+'</select>')
 if(!photographic)$('#credit').textContent=r.basic?'భూమి వాతావరణం గుండా కాంతి ప్రయాణించినప్పుడు నక్షత్రాలు మిణుకుమంటాయి. ఇక్కడ ఆ ప్రభావాన్ని నమూనాగా చూపిస్తున్నాం.':'ఇది నక్షత్రం ఎలా కనిపించవచ్చో చూపించే యానిమేషన్. రంగు, భ్రమణం, వెలుగు మార్పులు సూచన కోసం మాత్రమే.'
}
if(!photographic&&(i===0||i===3))$('#credit').textContent=i===0?'సూర్యుడు వేడి ప్లాస్మాతో ఏర్పడిన నక్షత్రం. అంచుల వెంట కనిపించే వెలుగులు, వంపులు యానిమేషన్.':'మేఘాలు, నగర వెలుగులు మ్యాప్‌ల ఆధారంగా చూపించాం. ఇది ప్రత్యక్ష వాతావరణ చిత్రం కాదు.'
notes(open);resize();$('aside').scrollTop=0
if(solarFocus){body(0,5.8)}else if(!i){body(0,1.15);for(let j=1;j<=8;j++)body(j,[0,.22,.32,.37,.28,.73,.55,.45,.44][j],1+j*1.12,j*2.4)}
else if(stellar(i)){body(i,r.basic?.58:(i>=25?2.48:2.13));items[0].m.visible=!r.basic}
else if(i>=23)group.add(dust(true,i))
else{body(i,i===3?2.23:i===6?1.19:moons[i]?.length?1.68:2.32);moons[i]?.forEach((j,k)=>body(j,j===9?.42:.24,(i===3?3.48:i===6?3.07:2.55)+k*.51,k*2.4+.23))}
}
let pointers={},start,span
const cloudTex=new T.TextureLoader().load(cloud),c=r.domElement,delta=()=>{let [a,b]=Object.values(pointers);return Math.hypot(a.x-b.x,a.y-b.y)}
photo.onpointerdown=c.onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);pointers[e.pointerId]=e;start=e;if(Object.keys(pointers).length>1){span=delta();start=null}}
photo.onpointermove=c.onpointermove=e=>{let p=pointers[e.pointerId];if(!p)return;pointers[e.pointerId]=e;if(Object.keys(pointers).length>1){let d=delta();if(span&&d)zoom(d/span);span=d}else if(photographic){px+=e.x-p.x;py+=e.y-p.y;transform()}else{angle+=(e.x-p.x)*.009;tilt+=(e.y-p.y)*.009}}
photo.onpointerup=photo.onpointercancel=c.onpointercancel=e=>{delete pointers[e.pointerId];start=null}
c.onpointerup=e=>{delete pointers[e.pointerId];if(!start||Math.hypot(e.x-start.x,e.y-start.y)>6)return;let b=c.getBoundingClientRect();ray.setFromCamera({x:2*(e.x-b.left)/b.width-1,y:1-2*(e.y-b.top)/b.height},cam);let hit=ray.intersectObjects(items.map(x=>x.m),false)[0];if(hit)show(items.find(x=>x.m===hit.object).i)
else if(cometPos&&Math.hypot(e.x-b.left-cometPos.x,e.y-b.top-cometPos.y)<19){
 panel.innerHTML='<small>COMET</small><h1>తోకచుక్క</h1><p>మంచు, ధూళి, రాతితో ఏర్పడిన చిన్న ఖగోళ వస్తువు. సూర్యుడికి దగ్గరగా వచ్చినప్పుడు మంచు ఆవిరై కేంద్రం చుట్టూ మసక పొర ఏర్పడుతుంది. సౌర గాలి వల్ల అయాన్ల తోక సూర్యుడికి వ్యతిరేక దిశలో సాగుతుంది. ధూళి తోక కొద్దిగా వంగి కనిపిస్తుంది.</p><p>ఇక్కడ కనిపించేది వేగం పెంచిన నమూనా.</p>'
 notes(true)
}else if((cur===23||cur===24)&&Math.hypot(e.x-b.left-b.width/2,e.y-b.top-b.height/2)<.35*Math.min(b.width,b.height))show(cur)
else notes(false)}
photo.onwheel=c.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))}
skin.textContent+='@media(max-width:700px){section>div[style*="right: 12px"]{transform:scale(.76);transform-origin:top right}}'
show(0,false)
let prev=0
function frame(t){
let dt=paused?0:Math.min(.05,(t-prev)/1000);prev=t
if(photographic){requestAnimationFrame(frame);return}group.rotation.set(tilt,angle,0,'XYZ')
if(cur===23||cur===24)group.children[0].rotation.y+=dt*.06
for(let x of items){x.a+=dt*(x.i===20?-1:1)*.32/(x.dist||1);x.m.position.set(x.dist*Math.cos(x.a),0,x.dist*Math.sin(x.a));x.m.rotation.y+=dt*(x.i===3?.039:x.i===0?.023:.12)*(x.i===2||x.i===7?-1:1)}
astroTime.value+=dt
if(stellar(cur)){
 starAge+=dt
 const m=items[0].m
 const t=astroTime.value+cur*2.03
 m.position.x=.22*Math.sin(starAge*.65)
 m.position.y=.12*Math.sin(starAge*.86)
 if(!r.basic){
  m.rotation.y+=dt*.18
  const pulse=flicker?1+.09*Math.sin(t*3.7)+.045*Math.sin(t*6.1):1
  m.material.uniforms.pulse.value=pulse
  m.children[0].material.uniforms.pulse.value=pulse
  m.scale.setScalar(1-.61*Math.exp(-starAge*3.6))
 }
}
if(cur===0&&!solarFocus){
 group.updateMatrixWorld(true)
 items[3].m.getWorldPosition(sunward.value).negate().normalize()
}else sunward.value.set(-.9,.24,.39).normalize()
skySeconds+=dt*[0,1,2.4][skyRate];shine(dt);skyUpdate();r.render(scene,cam);eventsSky()
for(let x of items){let p=x.m.getWorldPosition(new T.Vector3()).project(cam);x.l.style.left=(1+p.x)*box.clientWidth/2+'px';x.l.style.top=(1-p.y+x.size*cam.zoom/cam.top)*box.clientHeight/2+4+'px'}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)
