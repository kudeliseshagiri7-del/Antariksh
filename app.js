// Image paths, credits and Telugu lessons
const photos = [
    "photo/0.jpg",
    "photo/1.jpg",
    "photo/2.jpg",
    "photo/3.jpg",
    "photo/4.jpg",
    "photo/5.jpg",
    "photo/6.jpg",
    "photo/7.jpg",
    "photo/8.jpg",
    "photo/9.jpg",
    "photo/10.jpg",
    "photo/11.jpg",
    "photo/12.jpg",
    "photo/13.jpg",
    "photo/14.jpg",
    "photo/15.jpg",
    "photo/16.jpg",
    "photo/17.jpg",
    "photo/18.jpg",
    "photo/19.jpg",
    "photo/20.jpg",
    "photo/21.jpg",
    "photo/22.jpg",
    "photo/23.jpg",
    "photo/24.jpg",
  ],
  links = [
    "https://images-assets.nasa.gov/image/PIA03149/PIA03149~medium.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar-system/mercury/images/messenger_high_resolution_view_of_mercury_pia_13840.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar-system/venus/images/venus_from_mariner_10.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/mars/resources/detail_files/7/7668_Mars-viking-2-orbiter-global-view-partial-valles-marinares-PIA04304-full2.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/4204/Jupiter_against_black_background_of_space.jpeg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/730/Saturn_and_its_rings.jpeg",
    "https://images-assets.nasa.gov/image/PIA18182/PIA18182~medium.jpg",
    "https://images-assets.nasa.gov/image/PIA01492/PIA01492~medium.jpg",
    "https://images-assets.nasa.gov/image/PIA00302/PIA00302~medium.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/phobosincolor_pia10369.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/435/Deimos732X520-1.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/carousel_io_4.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/2/204_PIA19048.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/09/p/i/a/2/PIA24681_Juno_Ganymede_Close-Up.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/5376/Callisto-1.jpeg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/49_PIA14909_768.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/internal_resources/394/PIA17184-1.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/PIA00036.jpg",
    "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/solar/2023/07/PIA00141.jpg",
    "https://images-assets.nasa.gov/image/PIA00317/PIA00317~medium.jpg",
    "https://cdn.esahubble.org/archives/images/screen/heic0516a.jpg",
    "https://cdn.esahubble.org/archives/images/screen/potw1343a.jpg",
    "https://cdn.eso.org/images/screen/eso1242a.jpg",
    "https://cdn.esahubble.org/archives/images/screen/heic1502a.jpg",
  ],
  cloud = "maps/clouds.png";
const maps = [
  "maps/sun.jpg",
  "maps/mercury.jpg",
  "maps/venus_atmosphere.jpg",
  "maps/earth_daymap.jpg",
  "maps/mars.jpg",
  "maps/jupiter.jpg",
  "maps/saturn.jpg",
  "maps/uranus.jpg",
  "maps/neptune.jpg",
  "maps/moon.jpg",
];
const data = [
  [
    "Sun",
    "సూర్యుడు",
    "Star • 1.39 million km",
    "సూర్యుడి గురుత్వాకర్షణ గ్రహాలను కక్ష్యల్లో ఉంచుతుంది. కేంద్రంలో హైడ్రోజన్ కలిసి హీలియంగా మారినప్పుడు శక్తి విడుదలవుతుంది. ఆ కాంతి భూమిని చేరడానికి దాదాపు 8 నిమిషాల 20 సెకన్లు పడుతుంది.",
  ],
  [
    "Mercury",
    "బుధుడు",
    "4,880 km • 88 రోజులు",
    "సూర్యుడికి అత్యంత దగ్గరి గ్రహం. వేడిని నిలుపుకునే దట్టమైన వాతావరణం లేకపోవడంతో పగలు విపరీతమైన వేడి, రాత్రి తీవ్రమైన చలి ఉంటాయి.",
  ],
  [
    "Venus",
    "శుక్రుడు",
    "12,104 km • 225 రోజులు",
    "కార్బన్ డయాక్సైడ్‌తో నిండిన వాతావరణం వేడిని బంధిస్తుంది. అందుకే బుధుడి కంటే దూరంగా ఉన్నా ఇదే అత్యంత వేడి గ్రహం. భూమితో పోలిస్తే వ్యతిరేక దిశలో తిరుగుతుంది.",
  ],
  [
    "Earth",
    "భూమి",
    "12,742 km • 365¼ రోజులు",
    "భూమి తన అక్షంపై తిరగడం వల్ల పగలు, రాత్రి ఏర్పడతాయి. అక్షం సుమారు 23.5° వంగి ఉండటంతో సూర్యుడి చుట్టూ తిరిగేటప్పుడు రుతువులు మారుతాయి. ఉపరితలంలో సుమారు 71% నీటితో కప్పబడి ఉంది.",
  ],
  [
    "Mars",
    "అంగారకుడు",
    "6,779 km • 687 రోజులు",
    "మట్టిలోని ఇనుము ఆక్సైడ్ల వల్ల ఎర్రగా కనిపిస్తుంది. ఎండిపోయిన నదీ మార్గాలు ఒకప్పుడు ఇక్కడ నీరు ప్రవహించిందని సూచిస్తాయి. ధ్రువాల వద్ద మంచు ఉంది.",
  ],
  [
    "Jupiter",
    "బృహస్పతి",
    "139,820 km • 11.86 ఏళ్లు",
    "అతి పెద్ద గ్రహం. ప్రధానంగా హైడ్రోజన్, హీలియంతో ఏర్పడింది. రంగుల పట్టీలు వేర్వేరు దిశల్లో వీచే గాలులను చూపుతాయి. ఎర్రటి పెద్ద మచ్చ ఒక భారీ తుఫాను.",
  ],
  [
    "Saturn",
    "శని",
    "116,460 km • 29.5 ఏళ్లు",
    "వలయాలు ఒకే ఘన పలకలా కనిపిస్తాయి. నిజానికి అవి వేర్వేరు వేగాలతో శని చుట్టూ తిరిగే అనేక మంచు ముక్కలు, రాతి కణాల సమూహాలు.",
  ],
  [
    "Uranus",
    "యురేనస్",
    "50,724 km • 84 ఏళ్లు",
    "దీని అక్షం దాదాపు 98° వంగి ఉంటుంది. అందుకే పక్కకు ఒరిగి తిరుగుతున్నట్లు కనిపిస్తుంది. ధ్రువాల వద్ద ఎన్నో ఏళ్లపాటు నిరంతర వెలుతురు లేదా చీకటి ఉంటుంది.",
  ],
  [
    "Neptune",
    "నెప్ట్యూన్",
    "49,244 km • 165 ఏళ్లు",
    "సూర్యుడికి అత్యంత దూరంలో ఉన్న గ్రహం. సూర్యకాంతి చాలా తక్కువగా అందినా గంటకు 2,000 కి.మీ. కంటే వేగంగా గాలులు వీస్తాయి. మీథేన్ ఎరుపు కాంతిని గ్రహిస్తుంది.",
  ],
  [
    "Moon",
    "చంద్రుడు",
    "3,475 km",
    "చంద్రుడు తన అక్షంపై తిరిగే సమయం, భూమిని చుట్టే సమయం దాదాపు సమానం. అందుకే మనకు ఒకే వైపు కనిపిస్తుంది. సూర్యకాంతి పడిన భాగం మనకు కనిపించే తీరు మారడంతో చంద్రకళలు ఏర్పడతాయి.",
  ],
  [
    "Phobos",
    "ఫోబోస్",
    "22 km",
    "అంగారకుడికి దగ్గరగా తిరుగుతుంది. ఒక్క కక్ష్య పూర్తి చేయడానికి ఎనిమిది గంటల కంటే తక్కువ పడుతుంది.",
  ],
  [
    "Deimos",
    "డీమోస్",
    "12 km",
    "ఫోబోస్ కంటే చిన్నది, దూరంగా ఉంటుంది. ధూళి గుంతలను కప్పడంతో ఉపరితలం నునుపుగా కనిపిస్తుంది.",
  ],
  [
    "Io",
    "ఐఓ",
    "3,643 km",
    "బృహస్పతి, ఇతర చంద్రుల గురుత్వ ప్రభావంతో లోపల వేడి పుడుతుంది. దీంతో అనేక అగ్నిపర్వతాలు చురుకుగా ఉంటాయి.",
  ],
  [
    "Europa",
    "యూరోపా",
    "3,122 km",
    "పగుళ్లతో ఉన్న మంచు పొర కింద ఉప్పునీటి సముద్రం ఉండవచ్చని శాస్త్రవేత్తలు భావిస్తున్నారు.",
  ],
  [
    "Ganymede",
    "గానిమీడ్",
    "5,268 km",
    "సౌర కుటుంబంలో అతి పెద్ద చంద్రుడు. బుధుడి కంటే పెద్దది. సొంత అయస్కాంత క్షేత్రం ఉంది.",
  ],
  [
    "Callisto",
    "క్యాలిస్టో",
    "4,821 km",
    "పురాతన ఉపరితలంపై అనేక ఢీకొన్న గుంతలు ఉన్నాయి. అవి సౌర కుటుంబ ప్రారంభ చరిత్రకు ఆధారాలు.",
  ],
  [
    "Titan",
    "టైటాన్",
    "5,150 km",
    "దట్టమైన నైట్రోజన్ వాతావరణం ఉంది. ద్రవ మీథేన్, ఈథేన్ సరస్సులు కనిపిస్తాయి.",
  ],
  [
    "Enceladus",
    "ఎన్సెలడస్",
    "504 km",
    "దక్షిణ ధ్రువం దగ్గర పగుళ్ల నుంచి నీటి ఆవిరి, మంచు కణాలు బయటకు వస్తాయి. ఇవి లోపల సముద్రం ఉందని సూచిస్తాయి.",
  ],
  [
    "Titania",
    "టైటానియా",
    "1,578 km",
    "యురేనస్‌కు అతి పెద్ద చంద్రుడు. పొడవైన లోయలు, పగుళ్లు దీని ఉపరితలంలో మార్పులను సూచిస్తాయి.",
  ],
  [
    "Miranda",
    "మిరాండా",
    "472 km",
    "ఎత్తైన కొండ అంచులు, లోయలు, వేర్వేరు ఆకృతుల ప్రాంతాలు పక్కపక్కనే కనిపిస్తాయి.",
  ],
  [
    "Triton",
    "ట్రైటన్",
    "2,707 km",
    "నెప్ట్యూన్ భ్రమణానికి వ్యతిరేక దిశలో చుట్టూ తిరుగుతుంది. నెప్ట్యూన్ గురుత్వాకర్షణ దీనిని పట్టుకుని ఉండవచ్చు.",
  ],
  [
    "Sirius A",
    "సిరియస్ ఏ",
    "8.6 light-years",
    "రాత్రి ఆకాశంలో అత్యంత ప్రకాశవంతంగా కనిపించే నక్షత్ర వ్యవస్థలో పెద్ద నక్షత్రం. దీని జత సిరియస్ బీ ఒక తెల్ల మరుగుజ్జు నక్షత్రం.",
  ],
  [
    "Proxima Centauri",
    "ప్రాక్సిమా సెంటారీ",
    "4.25 light-years",
    "సూర్యుడి తర్వాత మనకు అత్యంత దగ్గరి నక్షత్రం. ఇది ఎర్ర మరుగుజ్జు. దగ్గరగా ఉన్నా కాంతి తక్కువ కావడంతో కంటితో నేరుగా కనిపించదు.",
  ],
  [
    "Milky Way",
    "పాలపుంత",
    "Barred spiral",
    "మన సౌర కుటుంబం ఈ గెలాక్సీలోని ఓరియన్ ప్రాంతంలో ఉంది. మనం లోపలి నుంచి చూస్తాం కాబట్టి చీకటి ఆకాశంలో నక్షత్రాల పట్టీలా కనిపిస్తుంది.",
  ],
  [
    "Andromeda",
    "ఆండ్రోమెడా",
    "~2.5 million light-years",
    "పాలపుంతకు సమీపంలోని పెద్ద సర్పిల గెలాక్సీ. ఇప్పుడు మనకు కనిపించే కాంతి సుమారు 25 లక్షల సంవత్సరాల క్రితం బయలుదేరింది.",
  ],
];

// Rendering and WebGL fallback
const T = THREE,
  $ = (s) => document.querySelector(s),
  box = $("section"),
  r = (() => {
    try {
      return new T.WebGLRenderer({ alpha: true, antialias: true });
    } catch (e) {
      let domElement = document.createElement("canvas"),
        ctx = domElement.getContext("2d"),
        pics = {};
      return {
        domElement,
        basic: true,
        setPixelRatio() {},
        setSize(w, h) {
          domElement.width = w;
          domElement.height = h;
        },
        render(scene, cam) {
          scene.updateMatrixWorld();
          cam.updateMatrixWorld();
          let w = domElement.width,
            h = domElement.height;
          ctx.clearRect(0, 0, w, h);
          function project(v) {
            let p = v.project(cam);
            return [((1 + p.x) * w) / 2, ((1 - p.y) * h) / 2];
          }
          for (let obj of group.children) {
            if (obj.isLineLoop) {
              ctx.beginPath();
              for (let k = 0; k < 160; k++)
                ctx.lineTo(
                  ...project(
                    new T.Vector3()
                      .fromBufferAttribute(obj.geometry.attributes.position, k)
                      .applyMatrix4(obj.matrixWorld),
                  ),
                );
              ctx.closePath();
              ctx.strokeStyle = "#375271";
              ctx.stroke();
            }
            if (obj.isPoints) {
              ctx.fillStyle = "#bdd6ff88";
              for (let k = 0; k < 34000; k += 4)
                ctx.fillRect(
                  ...project(
                    new T.Vector3()
                      .fromBufferAttribute(obj.geometry.attributes.position, k)
                      .applyMatrix4(obj.matrixWorld),
                  ),
                  1.6,
                  1.6,
                );
            }
          }
          for (let { m, i, size } of [...items].sort(
            (a, b) => a.m.matrixWorld.elements[14] - b.m.matrixWorld.elements[14],
          )) {
            let [x, y] = project(m.getWorldPosition(new T.Vector3())),
              d = (size * h * cam.zoom) / cam.top;
            if (stellar(i)) continue;
            if (!pics[i]) {
              pics[i] = new Image();
              pics[i].src = photos[i];
            }
            let p = pics[i];
            ctx.save();
            ctx.beginPath();
            ctx.arc(x, y, d / 2, 0, 7);
            ctx.clip();
            ctx.fillStyle = "#50799e";
            ctx.fill();
            if (p.naturalWidth) ctx.drawImage(p, x - d / 2, y - d / 2, d, d);
            ctx.restore();
          }
        },
      };
    }
  })(),
  scene = new T.Scene(),
  cam = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 200),
  group = new T.Group(),
  light = new T.DirectionalLight(0xfff7ed, 3),
  ray = new T.Raycaster(),
  tex = maps.map((m) => {
    let t = new T.TextureLoader().load(m);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  });
box.append(r.domElement);
r.setPixelRatio(Math.min(2, devicePixelRatio));
cam.position.z = 60;
light.position.set(-4, 3, 4);
scene.add(group, light, new T.AmbientLight(0xbedaff, 0.42));
function dust(gal, id) {
  let pts = [],
    colors = [];
  for (let j = 0; j < (gal ? 34000 : 4000); j++) {
    let u = Math.random(),
      a =
        u * 7 +
        (j % (id === 24 ? 2 : 4)) * Math.PI * (id === 24 ? 1 : 0.5) +
        Math.random() * 0.55,
      d = u * 4.2,
      w = () => Math.random() - 0.5;
    pts.push(
      ...(gal
        ? [d * Math.cos(a) + w() * 0.65, w() * (1 - u + 0.15), d * Math.sin(a) + w() * 0.65]
        : [w() * 80, w() * 80, -30]),
    );
    colors.push(
      ...new T.Color(
        gal ? (u < 0.23 ? 0xffdfae : j % 6 ? 0x89baff : 0xffadce) : 0xd6eaff,
      ).multiplyScalar(Math.random()),
    );
  }
  let geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return new T.Points(
    geo,
    new T.PointsMaterial({
      vertexColors: true,
      size: gal ? 0.026 : 0.018,
      transparent: true,
      opacity: 0.85,
      blending: T.AdditiveBlending,
    }),
  );
}

// Milky Way background
const skyPath = "maps/eso0932a.jpg";
const skyUI = document.createElement("div");
skyUI.style.cssText =
  "position:absolute;right:12px;top:12px;z-index:4;background:#040917cc;border-radius:14px;padding:7px 12px;font-size:12px";
skyUI.innerHTML =
  '<a href="https://www.eso.org/public/images/eso0932a/" target="_blank">ESO/S. Brunier</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a><br><label style="all:unset;display:flex;align-items:center">Sky <input aria-label="Sky brightness" type="range" min="0" max="100" value="64" style="width:88px;accent-color:#85eadb"></label>';
box.append(skyUI);
const brightness = skyUI.querySelector("input");
const skin = document.createElement("style");
skin.textContent =
  "section>label{background:#030712cc;border:1px solid #ffffff25;padding:3px 6px}section{background:#02050b}.bar{z-index:5}#hint{max-width:45%}";
document.head.append(skin);
let pano;
if (!r.basic) {
  const map = new T.TextureLoader().load(skyPath);
  map.wrapS = T.RepeatWrapping;
  pano = new T.ShaderMaterial({
    uniforms: {
      clock: { value: 0 },
      blink: { value: 1 },
      sky: { value: map },
      rot: { value: new T.Matrix3() },
      aspect: { value: 1 },
      power: { value: 0.64 },
    },
    vertexShader:
      `
    varying vec2 coord;
    void main(){
      coord=position.xy;
      gl_Position=vec4(position.xy,1.,1.);
    }
  `,
    fragmentShader: `
    varying vec2 coord;
    uniform sampler2D sky;
    uniform mat3 rot;
    uniform float aspect,power,clock,blink;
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
    }
  `,
    depthWrite: false,
    depthTest: false,
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2), pano);
  screen.frustumCulled = false;
  screen.renderOrder = -1000;
  scene.add(screen);
}
const baseSky = new T.Matrix4()
  .makeRotationZ(-0.38)
  .multiply(new T.Matrix4().makeRotationX(-0.15))
  .multiply(new T.Matrix4().makeRotationY(0.22));
const invSky = new T.Matrix4();
function skyUpdate() {
  if (r.basic) {
    box.style.background =
      "linear-gradient(rgb(0 0 0 / " +
      (1 - brightness.value / 100) +
      "),rgb(0 0 0 / " +
      (1 - brightness.value / 100) +
      ")),url(" +
      skyPath +
      ") " +
      (50 + 40 * Math.sin(angle + skySeconds * 0.028)) +
      "% center / cover";
    return;
  }
  invSky.makeRotationFromEuler(group.rotation).invert();
  pano.uniforms.rot.value.setFromMatrix4(
    invSky
      .premultiply(baseSky)
      .premultiply(driftMat.makeRotationY(-skySeconds * 0.027))
      .premultiply(rollMat.makeRotationX(0.14 * Math.sin(skySeconds * 0.047)))
      .multiply(new T.Matrix4().makeRotationX(0.53)),
  );
  pano.uniforms.aspect.value = box.clientWidth / box.clientHeight;
  pano.uniforms.power.value = brightness.value / 100;
}

let moons = [[], [], [], [9], [10, 11], [12, 13, 14, 15], [16, 17], [18, 19], [20]],
  cur,
  items = [],
  paused = false,
  angle = 0,
  tilt = 0;
const btn = (i, name = data[i][0]) =>
  '<button class="' +
  (cur === i ? "on" : "") +
  '" onclick="show(' +
  i +
  ')">' +
  name +
  "</button>";
function reset() {
  scale = 1;
  px = py = 0;
  transform();
  angle = 0;
  tilt = cur >= 23 ? 0.63 : cur === 0 ? 0.53 : cur === 3 ? 0.12 : 0.31;
  cam.zoom = 1;
  resize();
}
function resize() {
  let w = box.clientWidth,
    h = box.clientHeight,
    k = w / h,
    v = (cur === 0 ? 11 : cur >= 23 ? 5.4 : 4.65) / Math.min(1, k);
  cam.top = v;
  cam.bottom = -v;
  cam.left = -v * k;
  cam.right = v * k;
  cam.updateProjectionMatrix();
  r.setSize(w, h);
}
new ResizeObserver(resize).observe(box);
function zoom(f) {
  if (photographic) {
    scale = Math.min(8, Math.max(1, scale * f));
    transform();
    return;
  }
  cam.zoom = Math.max(0.55, Math.min(7, cam.zoom * f));
  cam.updateProjectionMatrix();
}

// Earth and Sun materials
const astroTime = { value: 0 },
  sunward = { value: new T.Vector3() },
  extraMap = (n) => {
    const m = new T.TextureLoader().load("maps/earth_" + n + ".jpg");
    m.wrapS = T.RepeatWrapping;
    return m;
  };
const nightLights = extraMap("nightmap"),
  vapor = extraMap("clouds");
let solarFocus = false;
const globeVertex = `
    varying vec2 st;
    varying vec3 norm;
    void main(){
      st=uv;
      norm=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
  `;
function surface(m, uniforms, fragment) {
  m.material.dispose();
  m.material = new T.ShaderMaterial({
    uniforms: { ...uniforms, seconds: astroTime },
    vertexShader: globeVertex,
    fragmentShader: "varying vec2 st;varying vec3 norm;uniform float seconds;" + fragment,
  });
}
function earthModel(m, size) {
  surface(
    m,
    {
      day: { value: tex[3] },
      clouds: { value: vapor },
      night: { value: nightLights },
      sun: sunward,
    },
    `
    uniform sampler2D day,clouds,night;
    uniform vec3 sun;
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
    }
  `,
  );
  const air = new T.Mesh(
    new T.SphereGeometry(size * 1.045, 96, 64),
    new T.ShaderMaterial({
      uniforms: { sun: sunward },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: globeVertex,
      fragmentShader: `
    varying vec3 norm;
    uniform vec3 sun;
    void main(){
      vec3 n=normalize(norm);
      float a=(1.-smoothstep(.28,.34,n.z))*pow(clamp(n.z/.29,0.,1.),3.)*(.11+.8*smoothstep(-.35,.45,dot(n,sun)));
      gl_FragColor=vec4(.16,.54,1.,a);
    }
  `,
    }),
  );
  m.add(air);
  m.rotation.y = -2.68;
  m.rotation.z = -0.23;
}
function solarModel(m, size) {
  surface(
    m,
    { plasma: { value: tex[0] } },
    `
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
    }
  `,
  );
  const halo = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { seconds: astroTime, radius: { value: size } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
    varying vec2 v;
    uniform float radius;
    void main(){
      v=position.xy*2.35;
      vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
      p.xy+=v*radius;
      gl_Position=projectionMatrix*p;
    }
  `,
      fragmentShader: `
    varying vec2 v;
    uniform float seconds;
    float hash(vec2 p){
      vec3 a=fract(p.xyx*.1031);
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),b=fract(p);
      b=b*b*(3.-2.*b);
      return mix(mix(hash(i),hash(i+vec2(1,0)),b.x),mix(hash(i+vec2(0,1)),hash(i+1.),b.x),b.y);
    }
    void main(){
      float h=length(v)-1.;
      if(h<-.006||h>1.34)discard;
      vec2 u=normalize(v);
      float t=seconds*.52;
      vec2 p=u*(13.-h*7.)+vec2(t*.35,-t*.2);
      float f=noise(p+noise(p*2.-t));
      float strand=noise(u*76.+vec2(f*5.,-h*22.+t));
      float reach=.025+.22*pow(f,2.)+.066*strand;
      float flame=(1.-smoothstep(.0,reach,h))*(.57+strand*.65);
      float arc=0.;
      for(int j=0;j<6;j++){
        float k=float(j),a=k*2.4+.045*sin(t+k);
        vec2 dir=vec2(cos(a),sin(a));
        vec2 w=v-dir*.981;
        float r=.048+.106*(.5+.5*sin(k*12.3+t));
        float z=abs(length(w)+.013*(strand-.5)-r);
        arc+=exp(-z*115.)*(.3+.7*f);
      }
      vec3 col=vec3(1.,.24,.025)*(flame+arc+.35*exp(-h*7.))+vec3(1.,.62,.14)*exp(-h*35.)+vec3(.26,.065,.008)*exp(-h*2.8);
      gl_FragColor=vec4(col,1.-smoothstep(.95,1.34,h));
    }
  `,
    }),
  );
  halo.frustumCulled = false;
  m.add(halo);
}

function body(i, size, dist = 0, a = 0) {
  let star = !i || i >= 21,
    mat = star ? T.MeshBasicMaterial : T.MeshStandardMaterial,
    m = new T.Mesh(
      new T.SphereGeometry(size, 64, 48),
      new mat({
        map: i <= 9 ? tex[i] : null,
        color:
          i === 21
            ? 0xbfeaff
            : i === 22
              ? 0xff5934
              : i === 16
                ? 0xffbd60
                : i === 12
                  ? 0xffdb77
                  : i > 9
                    ? 0xb8b2a8
                    : 0xffffff,
      }),
    );
  if (i === 3) earthModel(m, size);
  if (i === 0) solarModel(m, size);
  if (stellar(i) && !r.basic) {
    solarModel(m, size);
    const shade = new T.Color(
      i === 21 ? "#8dcaff" : i === 22 ? "#ff613b" : extraStars[i - 25][5],
    ).convertLinearToSRGB();
    const halo = m.children[0];
    for (const material of [m.material, halo.material]) {
      material.uniforms.tint = { value: shade };
      material.uniforms.pulse = { value: 1 };
      material.fragmentShader =
        "uniform vec3 tint;uniform float pulse;" + material.fragmentShader;
    }
    m.material.fragmentShader = m.material.fragmentShader.replace(
      "gl_FragColor=vec4(col,1.);",
      `
 float energy=clamp(.08+.68*heat+.2*noise+.15*pow(1.-abs(normalize(norm).z),3.),0.,1.);
 vec3 color=mix(tint*tint*.58,tint,energy);
 color=mix(color,vec3(1.),smoothstep(.60,1.,energy)*.87);
 gl_FragColor=vec4(color*pulse,1.);`,
    );
    halo.material.fragmentShader = halo.material.fragmentShader.replace(
      "vec4(col,1.-smoothstep",
      "vec4(tint*col.r*pulse,1.-smoothstep",
    );
    m.rotation.y = i * 1.31;
  }
  if (i === 10 || i === 11) m.scale.set(1.2, 0.81, 0.9);
  if (i === 21) {
    m.material.map = null;
  }
  if (i === 6)
    for (let [x, y, o] of [
      [1.19, 1.48, 0.38],
      [1.49, 1.84, 0.88],
      [1.91, 2.13, 0.65],
      [2.14, 2.24, 0.3],
    ]) {
      let ring = new T.Mesh(
        new T.RingGeometry(size * x, size * y, 120),
        new T.MeshBasicMaterial({
          color: 0xe2c395,
          side: T.DoubleSide,
          transparent: true,
          opacity: o,
        }),
      );
      ring.rotation.x = Math.PI / 2;
      m.add(ring);
    }
  if (dist) {
    let p = Array.from(
      { length: 160 },
      (_, j) =>
        new T.Vector3(
          dist * Math.cos((j * Math.PI) / 80),
          0,
          dist * Math.sin((j * Math.PI) / 80),
        ),
    );
    group.add(
      new T.LineLoop(
        new T.BufferGeometry().setFromPoints(p),
        new T.LineBasicMaterial({ color: 0x365274, transparent: true, opacity: 0.65 }),
      ),
    );
  }
  let l = document.createElement("label");
  l.textContent = data[i][0];
  l.onclick = () => show(i);
  l.hidden = photographic;
  box.append(l);
  items.push({ m, l, i, size, dist, a });
  group.add(m);
}

let photographic = false,
  scale = 1,
  px = 0,
  py = 0;
const photo = $("#photo"),
  img = $("#photo img");
function transform() {
  px = Math.max(
    -box.clientWidth * scale * 0.45,
    Math.min(box.clientWidth * scale * 0.45, px),
  );
  py = Math.max(
    -box.clientHeight * scale * 0.45,
    Math.min(box.clientHeight * scale * 0.45, py),
  );
  img.style.transform = "translate(" + px + "px," + py + "px) scale(" + scale + ")";
}
function mode(value) {
  photographic = value;
  show(cur, true, true);
}

// Star catalogue and animation
const extraStars = [
  [
    "Vega",
    "వేగా",
    "25",
    "Lyra",
    "నీలి తెలుపు రంగులో కనిపిస్తుంది. దీని చుట్టూ ధూళి కణాల వలయం ఉంది.",
    "#96caff",
  ],
  [
    "Arcturus",
    "ఆర్క్టూరస్",
    "37",
    "Boötes",
    "ఇది నారింజ రంగు దిగ్గజ నక్షత్రం. దీని ఉపరితలం సూర్యుడి కంటే చల్లగా ఉంటుంది.",
    "#ffae61",
  ],
  [
    "Altair",
    "ఆల్టెయిర్",
    "17",
    "Aquila",
    "అత్యంత వేగంగా తిరుగుతుంది. అందువల్ల ధ్రువాల దగ్గర కొద్దిగా చదునుగా ఉంటుంది.",
    "#d3e6ff",
  ],
  [
    "Aldebaran",
    "ఆల్డెబరాన్",
    "65",
    "Taurus",
    "వృషభ రాశిలో ఎద్దు కన్నులా కనిపించే నారింజ రంగు దిగ్గజ నక్షత్రం.",
    "#ff9653",
  ],
  [
    "Pollux",
    "పోలక్స్",
    "34",
    "Gemini",
    "మిథున రాశిలో కాస్టర్ పక్కన కనిపిస్తుంది. దీని చుట్టూ ఒక భారీ గ్రహం తిరుగుతోంది.",
    "#ffce82",
  ],
  [
    "Capella",
    "కపెల్లా",
    "43",
    "Auriga",
    "మన కంటికి ఒకే నక్షత్రంలా కనిపించినా ఇది అనేక నక్షత్రాల వ్యవస్థ. రెండు ప్రకాశవంతమైన దిగ్గజాలు ఇందులో ఉన్నాయి.",
    "#ffe198",
  ],
  [
    "Fomalhaut",
    "ఫోమల్‌హాట్",
    "25",
    "Piscis Austrinus",
    "ఈ తెల్లని నక్షత్రం చుట్టూ రాతి వస్తువుల ఢీకొనడం వల్ల ఏర్పడే ధూళి వలయం ఉంది.",
    "#e2eeff",
  ],
  [
    "Regulus",
    "రెగ్యులస్",
    "79",
    "Leo",
    "సింహ రాశిలో ప్రకాశవంతమైన నక్షత్ర వ్యవస్థ. ప్రధాన నక్షత్రం వేగంగా తిరుగుతుంది.",
    "#99bfff",
  ],
  [
    "Antares",
    "అంటారెస్",
    "550",
    "Scorpius",
    "వృశ్చిక రాశిలో కనిపించే ఎర్రని మహాదిగ్గజం. దీని ఎరుపు రంగుకు కారణం తక్కువ ఉపరితల ఉష్ణోగ్రత.",
    "#ff7644",
  ],
  [
    "Spica",
    "స్పైకా",
    "250",
    "Virgo",
    "కన్యా రాశిలో కనిపించే దగ్గరి జంట. ఇవి ఒకదాని చుట్టూ మరొకటి దాదాపు నాలుగు రోజుల్లో తిరుగుతాయి.",
    "#8caeff",
  ],
];
for (const [n, t, d, k, f] of extraStars)
  data.push([n, t, "≈ " + d + " light-years · " + k, f]);
const starIDs = [0, 21, 22, ...extraStars.map((_, j) => 25 + j)];
const stellar = (i) => i === 21 || i === 22 || i >= 25;
const gleam = document.createElement("canvas"),
  pen = gleam.getContext("2d");
gleam.style.cssText =
  "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
box.append(gleam);
const toggle = document.createElement("button");
toggle.style.cssText = "display:block;font-size:12px;margin:4px auto;padding:4px 10px";
skyUI.append(toggle);
let flicker = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  elapsed = 0;
function syncTwinkle() {
  toggle.textContent = "✦ Twinkle " + (flicker ? "On" : "Off");
  toggle.setAttribute("aria-pressed", flicker);
}
toggle.onclick = () => {
  flicker = !flicker;
  syncTwinkle();
};
syncTwinkle();
function shine(dt) {
  if (!paused && flicker) elapsed += dt;
  if (pano) {
    pano.uniforms.clock.value = elapsed;
    pano.uniforms.blink.value = Number(flicker);
  }
  if (!stellar(cur) || !r.basic) return;
  let w = box.clientWidth,
    h = box.clientHeight;
  if (gleam.width !== w || gleam.height !== h) {
    gleam.width = w;
    gleam.height = h;
  }
  pen.clearRect(0, 0, w, h);
  let t = elapsed + cur * 1.72,
    b = flicker
      ? 1 + 0.17 * Math.sin(t * 5) + 0.11 * Math.sin(t * 8.7) + 0.06 * Math.sin(t * 13.4)
      : 1;
  let color = cur === 22 ? "#ff7446" : cur === 21 ? "#93cdff" : extraStars[cur - 25][5];
  let rad = Math.min(w, h) * 0.26 * Math.sqrt(cam.zoom) * b;
  pen.save();
  pen.translate(
    w / 2 + w * 0.04 * Math.sin(starAge * 0.65),
    h / 2 + h * 0.025 * Math.sin(starAge * 0.86),
  );
  pen.globalCompositeOperation = "lighter";
  let g = pen.createRadialGradient(0, 0, 0, 0, 0, rad);
  for (let [x, a] of [
    [0, "ff"],
    [0.045, "ff"],
    [0.1, "bf"],
    [0.22, "50"],
    [0.52, "19"],
    [1, "00"],
  ])
    g.addColorStop(x, color + a);
  pen.fillStyle = g;
  pen.fillRect(-rad, -rad, 2 * rad, 2 * rad);
  for (let i = 0; i < 8; i++) {
    pen.rotate(Math.PI / 4);
    let len = rad * (i % 2 ? 0.64 : 0.28),
      s = pen.createLinearGradient(0, 0, len, 0);
    s.addColorStop(0, "#ffffffdf");
    s.addColorStop(1, color + "00");
    pen.fillStyle = s;
    pen.beginPath();
    pen.moveTo(0, -1.6);
    pen.lineTo(len, 0);
    pen.lineTo(0, 1.6);
    pen.fill();
  }
  pen.fillStyle = "white";
  pen.beginPath();
  pen.arc(0, 0, rad * 0.049, 0, 7);
  pen.fill();
  pen.restore();
}

// Animated sky. The camera drift and transient events illustrate accelerated time.
const fx = document.createElement("canvas"),
  ink = fx.getContext("2d");
fx.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
box.insertBefore(fx, gleam);
let skySeconds = 0,
  skyRate = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
const drift = document.createElement("button");
drift.style.cssText = "display:block;font-size:12px;padding:4px 10px;margin:auto";
skyUI.append(drift);
function setDrift(rate) {
  skyRate = rate;
  drift.textContent = ["Sky · Still", "Sky · Drift", "Sky · Fast"][rate];
  drift.title = "Change sky speed";
}
setDrift(skyRate);
drift.onclick = () => setDrift((skyRate + 1) % 3);
const driftMat = new T.Matrix4(),
  rollMat = new T.Matrix4();
function glow(x, y, size, c) {
  const g = ink.createRadialGradient(x, y, 0, x, y, size);
  for (let [p, a] of [
    [0, "ff"],
    [0.08, "ee"],
    [0.24, "70"],
    [0.6, "18"],
    [1, "00"],
  ])
    g.addColorStop(p, c + a);
  ink.fillStyle = g;
  ink.fillRect(x - size, y - size, size * 2, size * 2);
}
function tail(len, width, bend, color, opacity) {
  const g = ink.createLinearGradient(0, 0, len, bend);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.14, color + "cb");
  g.addColorStop(0.55, color + "49");
  g.addColorStop(1, color + "00");
  ink.fillStyle = g;
  ink.globalAlpha = opacity;
  ink.beginPath();
  ink.moveTo(0, 0);
  ink.quadraticCurveTo(len * 0.5, -width * 0.19, len, bend - width);
  ink.lineTo(len, bend + width);
  ink.quadraticCurveTo(len * 0.5, width * 0.19, 0, 0);
  ink.fill();
}
const panel = $("aside"),
  stage = $("main");
skin.textContent += `
body{height:100dvh;display:flex;flex-direction:column;overflow:hidden}
header,footer{flex:none}main{flex:1;min-height:0;height:auto}
main.wide{grid-template-columns:100%;grid-template-rows:100%}
main.wide aside{display:none}main.wide section{height:100%}
section,aside{min-height:0}
#dismiss{float:right;margin:0 0 4px 4px;font-size:19px;padding:4px 12px}
@media(max-width:800px){main:not(.wide) section{height:50%}main.wide section{flex:1}}
`;
function notes(open) {
  stage.classList.toggle("wide", !open);
  panel.hidden = !open;
  resize();
  if (open)
    panel.insertAdjacentHTML(
      "afterbegin",
      '<button id="dismiss" aria-label="Close details" title="Close (Esc)" onclick="notes(false)">×</button>',
    );
}
addEventListener("keydown", (e) => {
  if (e.key === "Escape") notes(false);
});
$("header>button").onclick = () => {
  photographic = false;
  show(0, false);
};
// A diffuse dust plume and a narrow ion filament sampled from smooth density fields.
function plume(dust) {
  const layer = document.createElement("canvas");
  layer.width = 700;
  layer.height = 240;
  const ctx = layer.getContext("2d"),
    im = ctx.createImageData(700, 240);
  let seed = 351;
  for (let x = 0; x < 700; x++) {
    const u = x / 700,
      sigma = dust ? 5 + 32 * Math.pow(u, 0.78) : 3 + 7 * u,
      mid = 120 + (dust ? 74 * u * u : 2 * Math.sin(11 * u));
    for (let y = 0; y < 240; y++) {
      const k = (y * 700 + x) * 4,
        v = (y - mid) / sigma;
      seed = (seed * 16807) % 2147483647;
      const grain = 0.87 + (0.23 * seed) / 2147483647 + 0.06 * Math.cos(6 * v + 3 * u);
      const density = Math.exp(-0.5 * v * v) * Math.pow(1 - u, 2.4) * grain;
      im.data.set(
        dust ? [255, 223, 178, 146 * density] : [136, 202, 255, 115 * density],
        k,
      );
    }
  }
  ctx.putImageData(im, 0, 0);
  return layer;
}
const dustLayer = plume(true),
  gasLayer = plume(false);
let cometPos = null;
function drawComet(w, h, t, light) {
  const cycle = Math.floor((t + 8) / 38),
    u = ((t + 8) % 38) / 27;
  if (u >= 1) return;
  const p = u - 0.045 * Math.sin(2 * Math.PI * u),
    side = cycle % 2 ? -1 : 1;
  const x = w * (0.5 + side * 1.34 * (p - 0.5)),
    y = h * (0.36 - 0.19 * Math.sin(Math.PI * p) + 0.05 * Math.sin(cycle * 2.4) + 0.13 * p);
  const size = Math.min(w * 0.24, h * 0.38, 320) * (0.65 + 0.42 * Math.sin(Math.PI * p));
  const a = light * Math.min(1, p * 8, (1 - p) * 6);
  cometPos = { x, y };
  ink.save();
  ink.translate(x, y);
  ink.rotate(Math.atan2(y - h * 0.5, x - w * 0.5));
  ink.globalAlpha = a * 0.72;
  ink.drawImage(gasLayer, 0, (-size * 120) / 700, size, (size * 240) / 700);
  ink.scale(1, -side);
  ink.rotate(-0.08);
  ink.globalAlpha = a;
  ink.drawImage(
    dustLayer,
    0,
    (-size * 0.86 * 120) / 700,
    size * 0.86,
    (size * 0.86 * 240) / 700,
  );
  for (let j = 0; j < 86; j++) {
    let q = (t * 0.14 + j * 0.618034) % 1;
    ink.globalAlpha = a * 0.45 * (1 - q) ** 2;
    ink.fillStyle = "#ffe5bf";
    ink.fillRect(
      q * size * 0.84,
      size * (0.093 * q * q + (0.006 + 0.038 * q) * Math.sin(j * 71.2)),
      1.2,
      1.2,
    );
  }
  ink.globalAlpha = a * 0.62;
  glow(0, 0, size * 0.098, "#a7dfce");
  ink.globalAlpha = a;
  glow(0, 0, Math.max(6, size * 0.031), "#fffae7");
  ink.fillStyle = "#fffcf0";
  ink.beginPath();
  ink.arc(0, 0, 1.35, 0, 7);
  ink.fill();
  ink.restore();
}

function eventsSky() {
  cometPos = null;
  const w = box.clientWidth,
    h = box.clientHeight,
    t = skySeconds;
  if (fx.width !== w || fx.height !== h) {
    fx.width = w;
    fx.height = h;
  }
  ink.clearRect(0, 0, w, h);
  if (!skyRate || !Number(brightness.value)) return;
  const light = Math.min(1, brightness.value / 58);
  ink.save();
  ink.globalCompositeOperation = "lighter";
  drawComet(w, h, t, light);
  for (let j = 0; j < 3; j++) {
    const cycle = 9.7 + j * 3.2,
      sec = t + 1.1 + j * 4.3,
      epoch = Math.floor(sec / cycle),
      u = (sec % cycle) / 1.38;
    if (u > 1) continue;
    const seed = epoch * 7.43 + j * 2.4;
    ink.save();
    ink.translate(
      w * (0.5 + 0.31 * Math.sin(seed) + (0.5 - u) * 0.32),
      h * (0.24 + 0.2 * Math.cos(seed * 1.3) + u * 0.29),
    );
    ink.rotate(-Math.atan2(h * 0.29, w * 0.32));
    const a = light * Math.sin(u * Math.PI);
    tail(Math.min(155, w * 0.19) * a, 1.5, 0, "#a8ceff", a);
    ink.globalAlpha = a;
    glow(0, 0, 7, "#c8e6ff");
    ink.restore();
  }
  ink.restore();
  ink.save();
  ink.globalCompositeOperation = "destination-out";
  for (const obj of items) {
    if (!obj.m.visible) continue;
    const pt = obj.m.getWorldPosition(new T.Vector3()).project(cam);
    ink.beginPath();
    ink.arc(
      ((1 + pt.x) * w) / 2,
      ((1 - pt.y) * h) / 2,
      (obj.size * cam.zoom * h) / (2 * cam.top),
      0,
      7,
    );
    ink.fill();
  }
  ink.restore();
}

let starAge = 0;

// Object selection and notes
function show(i, open = true, explicit = false) {
  if (!explicit && (stellar(i) || i === 0)) photographic = false;
  solarFocus = i === 0 && open;
  if (i >= 25) photographic = false;
  gleam.style.display = photographic || !stellar(i) || !r.basic ? "none" : "block";
  starAge = 0;

  fx.hidden = photographic;
  cur = i;
  skyUI.hidden = photographic;
  reset();
  photo.hidden = !photographic;
  if (i < 25) img.src = photos[i];
  img.alt = data[i][0];
  items.forEach((x) => x.l.remove());
  items = [];
  group.traverse((x) => {
    x.geometry?.dispose();
    x.material?.dispose();
  });
  group.clear();
  let [name, title, fact, desc] = data[i],
    parent = moons.findIndex((m) => m.includes(i)),
    tab = i === 23 || i === 24 ? 2 : i >= 21 ? 1 : 0,
    ids = tab === 2 ? [23, 24] : tab ? starIDs : [0, 1, 2, 3, 4, 5, 6, 7, 8];
  $("nav").innerHTML = ["Planets", "Stars", "Galaxies"]
    .map(
      (n, j) =>
        '<button class="' +
        (j === tab ? "on" : "") +
        '" onclick="show(' +
        [3, 21, 23][j] +
        ',false)">' +
        n +
        "</button>",
    )
    .join("");
  $("footer").innerHTML = ids.map((j) => btn(j)).join("");
  $("footer .on")?.scrollIntoView({ block: "nearest", inline: "center" });
  $("aside").innerHTML =
    "<small>" +
    (!i
      ? "SOLAR SYSTEM"
      : parent > 0
        ? data[parent][0].toUpperCase() + " / MOON"
        : tab === 2
          ? "GALAXY"
          : tab
            ? "STAR"
            : "PLANET 0" + i + " / 08") +
    "</small><h1>" +
    name +
    "</h1><h2>" +
    title +
    "</h2><article>" +
    (i > 0 && i < 9
      ? "సగటు వ్యాసం • పరిభ్రమణ కాలం<br>"
      : parent > 0
        ? "సగటు వ్యాసం · "
        : "") +
    fact +
    "</article><p>" +
    desc +
    "</p>" +
    (parent > 0
      ? btn(parent, "← " + data[parent][0])
      : i > 0 && i < 9
        ? "<small>సహజ ఉపగ్రహాలు · SELECTED</small><br>" +
          (moons[i].map((j) => btn(j)).join("") || "సహజ ఉపగ్రహాలు లేవు")
        : !i
          ? "<p>గ్రహాల పేర్లపై క్లిక్ చేసి వాటి చంద్రులను చూడండి.</p>"
          : "") +
    '<details><summary>Model notes & credits</summary>Illustrative orbits and spins. Selected moons only. Other moons reuse the lunar map as a visual placeholder. Stars and galaxies are artistic models. Light-year = కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరం.<br><a target="_blank" href="https://science.nasa.gov/">NASA Science</a> · <a href="https://www.solarsystemscope.com/textures/" target="_blank">Solar System Scope textures</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, mapped and shaded) · Three.js MIT · Earth clouds from Three.js examples · ESA/Hubble and ESO images CC BY 4.0</details>';
  let credit =
    [
      "NASA / ESA Hubble · H. Bond & M. Barstow",
      "ESA / Hubble & NASA · D. Froelich",
      "ESO / VVV Consortium · I. Toledo, M. Kornmesser",
      "NASA / ESA Hubble · J. Dalcanton, B. F. Williams, L. C. Johnson & PHAT",
    ][i - 21] || "NASA · Mission imagery";
  let note = [
    "Solar observation",
    "Mercury",
    "Mariner 10 · UV",
    "Apollo 17 · Blue Marble",
    "Viking",
    "Jupiter",
    "Saturn",
    "Voyager",
    "Voyager",
    "Moon",
    "Phobos",
    "Deimos",
    "Io",
    "Europa",
    "Juno",
    "Callisto",
    "Titan & Saturn",
    "South polar plumes",
    "Titania",
    "Surface detail",
    "Triton",
    "Sirius system",
    "Proxima Centauri",
    "Milky Way · Central region · Infrared",
    "Andromeda · Partial mosaic",
  ][i];
  $("aside").insertAdjacentHTML(
    "afterbegin",
    '<div id="switch"><button onclick="mode(true)" class="' +
      (photographic ? "on" : "") +
      '">Photo</button><button onclick="mode(false)" class="' +
      (!photographic ? "on" : "") +
      '">' +
      (r.basic ? "Orbit view" : "3D model") +
      '</button></div><div id="credit">' +
      (photographic
        ? note +
          ' · <a target="_blank" href="' +
          links[i] +
          '">' +
          credit +
          " ↗</a><br>కొన్ని చిత్రాల్లో రంగులు ప్రాసెస్ చేశారు."
        : "Simulation · Accelerated sky, comet and meteors. Sizes and orbits are illustrative.") +
      "</div>",
  );
  $("#hint").innerHTML = photographic
    ? "PHOTO &nbsp; / &nbsp; " + name + " · Drag to pan · Zoom ±"
    : r.basic
      ? "Orbit view · WebGL unavailable"
      : "3D MODEL · Drag to rotate";
  $(".bar button:nth-child(3)").hidden = photographic;
  if (i >= 25) $("#switch button").remove();
  if (stellar(i)) {
    $("#switch").insertAdjacentHTML(
      "afterend",
      '<select aria-label="Choose star" style="width:100%;padding:9px;background:#162338;color:white;border-radius:10px;margin-bottom:12px" onchange="show(Number(this.value))">' +
        starIDs
          .map(
            (j) =>
              '<option value="' +
              j +
              '" ' +
              (j === i ? "selected" : "") +
              ">" +
              data[j][0] +
              "</option>",
          )
          .join("") +
        "</select>",
    );
    if (!photographic)
      $("#credit").textContent = r.basic
        ? "భూమి వాతావరణం గుండా కాంతి ప్రయాణించినప్పుడు నక్షత్రాలు మిణుకుమంటాయి. ఇక్కడ ఆ ప్రభావాన్ని నమూనాగా చూపిస్తున్నాం."
        : "ఇది నక్షత్రం ఎలా కనిపించవచ్చో చూపించే యానిమేషన్. రంగు, భ్రమణం, వెలుగు మార్పులు సూచన కోసం మాత్రమే.";
  }
  if (!photographic && (i === 0 || i === 3))
    $("#credit").textContent =
      i === 0
        ? "సూర్యుడు వేడి ప్లాస్మాతో ఏర్పడిన నక్షత్రం. అంచుల వెంట కనిపించే వెలుగులు, వంపులు యానిమేషన్."
        : "మేఘాలు, నగర వెలుగులు మ్యాప్‌ల ఆధారంగా చూపించాం. ఇది ప్రత్యక్ష వాతావరణ చిత్రం కాదు.";
  notes(open);
  resize();
  $("aside").scrollTop = 0;
  if (solarFocus) {
    body(0, 5.8);
  } else if (!i) {
    body(0, 1.15);
    for (let j = 1; j <= 8; j++)
      body(
        j,
        [0, 0.22, 0.32, 0.37, 0.28, 0.73, 0.55, 0.45, 0.44][j],
        1 + j * 1.12,
        j * 2.4,
      );
  } else if (stellar(i)) {
    body(i, r.basic ? 0.58 : i >= 25 ? 2.48 : 2.13);
    items[0].m.visible = !r.basic;
  } else if (i >= 23) group.add(dust(true, i));
  else {
    body(i, i === 3 ? 2.23 : i === 6 ? 1.19 : moons[i]?.length ? 1.68 : 2.32);
    moons[i]?.forEach((j, k) =>
      body(
        j,
        j === 9 ? 0.42 : 0.24,
        (i === 3 ? 3.48 : i === 6 ? 3.07 : 2.55) + k * 0.51,
        k * 2.4 + 0.23,
      ),
    );
  }
}
let pointers = {},
  start,
  span;
const cloudTex = new T.TextureLoader().load(cloud),
  c = r.domElement,
  delta = () => {
    let [a, b] = Object.values(pointers);
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
photo.onpointerdown = c.onpointerdown = (e) => {
  e.currentTarget.setPointerCapture(e.pointerId);
  pointers[e.pointerId] = e;
  start = e;
  if (Object.keys(pointers).length > 1) {
    span = delta();
    start = null;
  }
};
photo.onpointermove = c.onpointermove = (e) => {
  let p = pointers[e.pointerId];
  if (!p) return;
  pointers[e.pointerId] = e;
  if (Object.keys(pointers).length > 1) {
    let d = delta();
    if (span && d) zoom(d / span);
    span = d;
  } else if (photographic) {
    px += e.x - p.x;
    py += e.y - p.y;
    transform();
  } else {
    angle += (e.x - p.x) * 0.009;
    tilt += (e.y - p.y) * 0.009;
  }
};
photo.onpointerup =
  photo.onpointercancel =
  c.onpointercancel =
    (e) => {
      delete pointers[e.pointerId];
      start = null;
    };
c.onpointerup = (e) => {
  delete pointers[e.pointerId];
  if (!start || Math.hypot(e.x - start.x, e.y - start.y) > 6) return;
  let b = c.getBoundingClientRect();
  ray.setFromCamera(
    { x: (2 * (e.x - b.left)) / b.width - 1, y: 1 - (2 * (e.y - b.top)) / b.height },
    cam,
  );
  let hit = ray.intersectObjects(
    items.map((x) => x.m),
    false,
  )[0];
  if (hit) show(items.find((x) => x.m === hit.object).i);
  else if (
    cometPos &&
    Math.hypot(e.x - b.left - cometPos.x, e.y - b.top - cometPos.y) < 19
  ) {
    panel.innerHTML =
      "<small>COMET</small><h1>తోకచుక్క</h1><p>మంచు, ధూళి, రాతితో ఏర్పడిన చిన్న ఖగోళ వస్తువు. సూర్యుడికి దగ్గరగా వచ్చినప్పుడు మంచు ఆవిరై కేంద్రం చుట్టూ మసక పొర ఏర్పడుతుంది. సౌర గాలి వల్ల అయాన్ల తోక సూర్యుడికి వ్యతిరేక దిశలో సాగుతుంది. ధూళి తోక కొద్దిగా వంగి కనిపిస్తుంది.</p><p>ఇక్కడ కనిపించేది వేగం పెంచిన నమూనా.</p>";
    notes(true);
  } else if (
    (cur === 23 || cur === 24) &&
    Math.hypot(e.x - b.left - b.width / 2, e.y - b.top - b.height / 2) <
      0.35 * Math.min(b.width, b.height)
  )
    show(cur);
  else notes(false);
};
photo.onwheel = c.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(-e.deltaY * 0.001));
};
skin.textContent +=
  '@media(max-width:700px){section>div[style*="right: 12px"]{transform:scale(.76);transform-origin:top right}}';
show(0, false);
let prev = 0;

// Animation loop
function frame(t) {
  if (window.inLesson) {
    prev = t;
    requestAnimationFrame(frame);
    return;
  }
  let dt = paused ? 0 : Math.min(0.05, (t - prev) / 1000);
  prev = t;
  if (photographic) {
    requestAnimationFrame(frame);
    return;
  }
  group.rotation.set(tilt, angle, 0, "XYZ");
  if (cur === 23 || cur === 24) group.children[0].rotation.y += dt * 0.06;
  for (let x of items) {
    x.a += (dt * (x.i === 20 ? -1 : 1) * 0.32) / (x.dist || 1);
    x.m.position.set(x.dist * Math.cos(x.a), 0, x.dist * Math.sin(x.a));
    x.m.rotation.y +=
      dt *
      (x.i === 3 ? 0.039 : x.i === 0 ? 0.023 : 0.12) *
      (x.i === 2 || x.i === 7 ? -1 : 1);
  }
  astroTime.value += dt;
  if (stellar(cur)) {
    starAge += dt;
    const m = items[0].m;
    const t = astroTime.value + cur * 2.03;
    m.position.x = 0.22 * Math.sin(starAge * 0.65);
    m.position.y = 0.12 * Math.sin(starAge * 0.86);
    if (!r.basic) {
      m.rotation.y += dt * 0.18;
      const pulse = flicker ? 1 + 0.09 * Math.sin(t * 3.7) + 0.045 * Math.sin(t * 6.1) : 1;
      m.material.uniforms.pulse.value = pulse;
      m.children[0].material.uniforms.pulse.value = pulse;
      m.scale.setScalar(1 - 0.61 * Math.exp(-starAge * 3.6));
    }
  }
  if (cur === 0 && !solarFocus) {
    group.updateMatrixWorld(true);
    items[3].m.getWorldPosition(sunward.value).negate().normalize();
  } else sunward.value.set(-0.9, 0.24, 0.39).normalize();
  skySeconds += dt * [0, 1, 2.4][skyRate];
  shine(dt);
  skyUpdate();
  r.render(scene, cam);
  eventsSky();
  for (let x of items) {
    let p = x.m.getWorldPosition(new T.Vector3()).project(cam);
    x.l.style.left = ((1 + p.x) * box.clientWidth) / 2 + "px";
    x.l.style.top =
      ((1 - p.y + (x.size * cam.zoom) / cam.top) * box.clientHeight) / 2 + 4 + "px";
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
(() => {
  // Budugu launcher and communication with the atlas
  const launch = document.createElement("button"),
    chat = document.createElement("iframe");
  launch.id = "askBudugu";
  launch.textContent = "✦ Budugu";
  launch.setAttribute("aria-expanded", "false");
  launch.style.cssText =
    "position:absolute;right:12px;bottom:12px;z-index:9;background:linear-gradient(120deg,#5638c9,#215493);color:white;border:1px solid #849afa;box-shadow:0 3px 20px #0009";
  box.append(launch);
  chat.title = "Budugu Universe Guide";
  chat.hidden = true;
  chat.style.cssText =
    "position:fixed;z-index:100;bottom:12px;right:12px;width:min(405px,calc(100vw - 24px));height:min(642px,calc(100dvh - 24px));border:none;border-radius:20px;box-shadow:0 16px 60px #000a";
  document.body.append(chat);
  function close() {
    chat.contentWindow.stopSpeaking?.();
    chat.hidden = true;
    launch.setAttribute("aria-expanded", "false");
    launch.focus();
  }
  window.buduguAtlas = {
    rows: data,
    moons,
    current: () => cur,
    close,
    explore(i) {
      if (!data[i]) return;
      close();
      photographic = false;
      show(i, false);
    },
  };
  launch.onclick = () => {
    if (!chat.hidden) return close();
    chat.hidden = false;
    launch.setAttribute("aria-expanded", "true");
    if (!chat.srcdoc) chat.srcdoc = buildBuduguPage();
    else chat.contentWindow.refreshTopic?.();
  };
  new MutationObserver(() => {
    if (!chat.hidden) chat.contentWindow.refreshTopic?.();
  }).observe(document.querySelector("footer"), { childList: true });
})();
(() => {
  // Solar and lunar eclipse lessons
  const qa = [
    [
      "సూర్యగ్రహణం ఎలా వస్తుంది?",
      "అమావాస్య సమయంలో చంద్రుడు సూర్యుడికీ భూమికీ మధ్య సరిగ్గా అడ్డువస్తే దాని నీడ భూమిపై పడుతుంది. ఆ ప్రాంతం నుంచి సూర్యుడి బింబం కొంత లేదా పూర్తిగా కప్పబడుతుంది.",
      0,
    ],
    [
      "చంద్రగ్రహణం ఎలా వస్తుంది?",
      "పౌర్ణమి సమయంలో సూర్యుడికీ చంద్రుడికీ మధ్య భూమి ఉంటుంది. చంద్రుడు భూమి నీడలోకి వెళ్లినప్పుడు చంద్రగ్రహణం ఏర్పడుతుంది.",
      1,
    ],
    [
      "ప్రతి నెలా గ్రహణం ఎందుకు రాదు?",
      "భూమి సూర్యుని చుట్టూ తిరిగే కక్ష్య తలంతో పోలిస్తే చంద్రుడి కక్ష్య సుమారు 5° వంగి ఉంటుంది. అందుకే సాధారణంగా చంద్రుడు నీడకు పైన లేదా కిందుగా వెళ్తాడు. రెండు కక్ష్య తలాలు కలిసే బిందువుల దగ్గర అమావాస్య లేదా పౌర్ణమి వస్తే గ్రహణం ఏర్పడవచ్చు.",
      0,
    ],
    [
      "చంద్రుడు ఎర్రగా ఎందుకు కనిపిస్తాడు?",
      "భూమి వాతావరణం నీలి కాంతిని ఎక్కువగా వెదజల్లుతుంది. వాతావరణంలో వంగి నీడలోకి చేరే ఎరుపు, నారింజ కాంతి చంద్రుడిపై పడుతుంది. అందుకే సంపూర్ణ చంద్రగ్రహణంలో చంద్రుడు రాగి రంగులో కనిపించవచ్చు.",
      1,
    ],
    [
      "Umbra, Penumbra అంటే ఏమిటి?",
      "సూర్యుడి ప్రత్యక్ష కాంతి పూర్తిగా ఆగిపోయే గాఢమైన నీడను అంబ్రా అంటారు. కాంతిలో కొంత మాత్రమే ఆగిపోయే పలుచని నీడ పెనంబ్రా. Flight దృశ్యంలో ముదురు నీడ, చుట్టూ లేత నీడను గమనించు.",
      1,
    ],
    [
      "వలయాకార గ్రహణం అంటే ఏమిటి?",
      "చంద్రుడు భూమికి దూరంగా ఉన్నప్పుడు ఆకాశంలో సూర్యుడి కంటే చిన్నగా కనిపించవచ్చు. మధ్యలో కచ్చితంగా అడ్డుపడినా చుట్టూ ప్రకాశించే వలయం మిగులుతుంది. దీన్ని చూసేటప్పుడు కళ్లకు రక్షణ తప్పనిసరి.",
      0,
    ],
    [
      "సూర్యగ్రహణం సురక్షితంగా ఎలా చూడాలి?",
      "సూర్యుడి ప్రకాశించే భాగం కొంచెం కనిపించినా రక్షణ లేకుండా నేరుగా చూడకూడదు. ISO 12312-2 ప్రమాణానికి అనుగుణమైన, దెబ్బతినని గ్రహణ కళ్లద్దాలు వాడాలి. సాధారణ సన్‌గ్లాసులు సరిపోవు. గ్రహణ కళ్లద్దాలు పెట్టుకుని కూడా కెమెరా, బైనాక్యులర్లు లేదా టెలిస్కోప్ ద్వారా చూడకూడదు. పాఠశాలలో ఉపాధ్యాయుడితో పిన్‌హోల్ ప్రొజెక్షన్ వాడండి. రంధ్రం గుండా సూర్యుడిని చూడకండి.",
      0,
    ],
    [
      "చంద్రగ్రహణం కంటితో చూడవచ్చా?",
      "అవును. చంద్రగ్రహణాన్ని ప్రత్యేక గ్రహణ కళ్లద్దాలు లేకుండానే చూడవచ్చు. ఆ సమయంలో చంద్రుడు హోరైజన్ పైన కనిపించే ప్రాంతాల్లో వీక్షించవచ్చు.",
      1,
    ],
    [
      "పాక్షిక సూర్యగ్రహణం అంటే?",
      "చంద్రుడు సూర్యుడి బింబంలో కొంత భాగాన్ని మాత్రమే కప్పుతాడు. సంపూర్ణ గ్రహణం జరుగుతున్నప్పుడు కూడా భూమిపై చంద్రుడి పలుచని నీడలో ఉన్నవారికి పాక్షిక గ్రహణమే కనిపిస్తుంది.",
      0,
    ],
    [
      "చంద్రగ్రహణం రకాలు ఏవి?",
      "చంద్రుడు భూమి పలుచని నీడలో మాత్రమే ఉంటే ఉపఛాయా గ్రహణం. గాఢమైన నీడలోకి కొంత వెళ్తే పాక్షికం. చంద్రుడి బింబం మొత్తమూ గాఢమైన నీడలోకి వెళ్తే సంపూర్ణం.",
      1,
    ],
    [
      "చంద్రకళలు కూడా గ్రహణాలేనా?",
      "కాదు. చంద్రుడి సూర్యకాంతి పడిన సగభాగంలో మనకు కనిపించే వాటా మారడం వల్ల చంద్రకళలు వస్తాయి. భూమి నీడ చంద్రుడిపై పడటం వల్ల చంద్రగ్రహణం వస్తుంది.",
      1,
    ],
    [
      "సంపూర్ణ సూర్యగ్రహణంలో కరోనా అంటే?",
      "సూర్యుడి బయట విస్తరించిన వేడి వాతావరణాన్ని కరోనా అంటారు. అత్యంత ప్రకాశించే సూర్యబింబం పూర్తిగా కప్పబడినప్పుడు దాని చుట్టూ పలుచని తెల్లని కాంతి కనిపిస్తుంది.",
      0,
    ],
  ];
  const root = document.createElement("div");
  root.id = "eLab";
  root.hidden = true;
  root.innerHTML = `<div id="eTop"><button id="esun">Solar eclipse</button><button id="emoon">Lunar eclipse</button><button id="eexit">× Back</button></div>
<div id="eLayout"><div id="eSpace"><div id="eModel"></div><div id="eNames"></div><div id="eEye"><canvas width="280" height="280"></canvas>Earth view</div><div id="eHint">Side view · Model not to scale</div></div>
<div id="eText"><small id="eNumber"></small><h2 id="eTitle"></h2><p id="eDesc"></p><button id="eAsk">✦ Ask Budugu</button><div id="eNotes"></div>
<p><a href="https://science.nasa.gov/eclipses/types/" target="_blank">NASA Solar</a> · <a href="https://science.nasa.gov/moon/eclipses/" target="_blank">NASA Lunar</a> · <a href="https://science.nasa.gov/eclipses/safety/" target="_blank">Safety</a></p></div></div>
<div id="eControls"><button id="ePrev" aria-label="Previous stage">◀</button><button id="ePlay">Pause</button><button id="eNext" aria-label="Next stage">▶</button><input aria-label="Eclipse timeline" type="range" min="0" max="1000" value="0"><button id="ePeak">Peak</button></div>`;
  document.body.append(root);
  const q = (s) => root.querySelector(s),
    space = q("#eModel"),
    eye = q("canvas"),
    ctx = eye.getContext("2d"),
    slide = q("input");
  skin.textContent += `
#eLab:not([hidden]){position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;background:#060c19;color:#eef5ff}
#eTop,#eControls{display:flex;align-items:center;gap:8px;padding:12px 3%;background:#0c1627}
#eexit{margin-left:auto}#eLayout{flex:1;min-height:0;display:grid;grid-template-columns:1fr min(36%,420px)}
#eSpace{position:relative;overflow:hidden;background:linear-gradient(#01061499,#030817dc),url(maps/eso0932a.jpg) center/cover}
#eModel{position:absolute;inset:0}#eText{min-height:0;overflow:auto;padding:20px;background:#101c2d}
#eText p,#eText details{line-height:1.7;font-size:15px;color:#d6e3f6;margin:10px 0}#eText details{border-top:1px solid #314158;padding-top:9px}
#eText h2{font-size:21px;color:#ffe2a2;margin-top:10px}#eText summary{color:#99e6db}
#eEye{position:absolute;top:12px;right:12px;text-align:center;font-size:11px;color:#b7dcf6;background:#020918db;border-radius:14px;padding:5px 9px}
#eEye canvas{width:clamp(76px,12vw,148px);height:auto;cursor:default}
#eNames span{position:absolute;transform:translateX(-50%);font-size:13px;color:white;text-shadow:0 1px 4px black}
#eHint{position:absolute;top:10px;left:12px;font-size:11px;color:#bed4e6;max-width:55%}
#eControls input{flex:1;min-width:30px;accent-color:#90ecdf}
@media(max-width:800px){#eLayout{display:flex;flex-direction:column}#eSpace{height:46%;flex:none}#eText{padding:12px;flex:1}#eTop,#eControls{padding:8px;gap:4px}#eLab button{padding:8px;font-size:12px}#eEye{top:2px;right:2px;padding:3px}#eEye canvas{width:clamp(40px,8dvh,72px)}#eNames span{font-size:11px}header nav{order:5;width:100%;justify-content:center}}
`;
  const tab = document.createElement("button");
  tab.textContent = "Eclipses";
  tab.id = "eTab";
  function insertTab() {
    if (!tab.isConnected) $("nav").append(tab);
  }
  insertTab();
  new MutationObserver(insertTab).observe($("nav"), { childList: true });

  // Eclipse geometry and camera controls
  const model = new T.Scene(),
    camera = new T.PerspectiveCamera(40, 1, 0.02, 350);
  const vec = (...a) => new T.Vector3(...a);
  const V = vec(),
    origin = vec(),
    sunPos = vec(-24, 0, 0);
  const milky = new T.Mesh(
    new T.SphereGeometry(180, 80, 48),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { skyImg: { value: pano?.uniforms.sky.value || null } },
      vertexShader:
        `
    varying vec2 st;
    void main(){
      st=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
  `,
      fragmentShader:
        `
    varying vec2 st;
    uniform sampler2D skyImg;
    void main(){
      vec3 col=texture2D(skyImg,st).rgb;
      gl_FragColor=vec4(col*.43+vec3(.001,.005,.017),1.);
    }
  `,
    }),
  );
  milky.rotation.z = 0.44;
  milky.renderOrder = -5;
  model.add(milky);
  function globe(radius) {
    const m = new T.Mesh(new T.SphereGeometry(radius, 112, 80), new T.MeshBasicMaterial());
    model.add(m);
    return m;
  }
  const star = globe(3),
    earth = globe(1.8),
    moon = globe(0.61);
  star.position.copy(sunPos);
  solarModel(star, 3);
  const corona = star.children[0].material;
  corona.uniforms.totality = { value: 0 };
  corona.fragmentShader =
    "uniform float totality;" +
    corona.fragmentShader.replace(
      "gl_FragColor=vec4(col,1.-smoothstep",
      `
float theta=atan(u.y,u.x);
float stream=.74+.18*sin(13.*theta+f)+.11*cos(27.*theta+strand)+.07*sin(88.*theta);
float fade=exp(-max(0.,h-.20)*(4.6+1.3*sin(3.*theta)));
col=mix(col,vec3(.86,.94,1.)*stream*fade,totality);
gl_FragColor=vec4(col,1.-smoothstep`,
    );
  const posShader = `
    varying vec3 world;
    varying vec2 st;
    void main(){
      st=uv;
      world=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }
  `;
  const shade = `varying vec2 st;varying vec3 world;uniform vec3 centre,blocker;uniform float radius;
float eclipse(vec3 light){
 vec3 diff=blocker-world;float l=length(diff);
 if(dot(diff,light)<0.)return 1.;
 float b=asin(min(.999,radius/l)),a=asin(3./length(vec3(-24.,0.,0.)-world));
 float d=acos(clamp(dot(diff/l,light),-1.,1.));
 if(d>=a+b)return 1.;
 if(d<=abs(b-a))return max(0.,1.-b*b/(a*a));
 float k=clamp((d*d+a*a-b*b)/(2.*d*a),-1.,1.);
 float j=clamp((d*d+b*b-a*a)/(2.*d*b),-1.,1.);
 float area=a*a*acos(k)+b*b*acos(j)-d*a*sqrt(max(0.,1.-k*k));
 return clamp(1.-area/(3.141593*a*a),0.,1.);
}`;
  function planetSurface(mesh, map, other, radius, bodyCode) {
    mesh.material.dispose();
    mesh.material = new T.ShaderMaterial({
      uniforms: {
        centre: { value: mesh.position },
        blocker: { value: other.position },
        radius: { value: radius },
        diffuseMap: { value: map },
        night: { value: nightLights },
        clouds: { value: vapor },
        progress: { value: 0 },
      },
      vertexShader: posShader,
      fragmentShader:
        shade +
        `
 uniform sampler2D diffuseMap,night,clouds;uniform float progress;
 void main(){
 vec3 n=normalize(world-centre),sun=normalize(vec3(-24.,0.,0.)-world),view=normalize(cameraPosition-world);
 float d=dot(n,sun),lit=max(0.,d),limb=1.-max(0.,dot(view,n)),vis=eclipse(sun);
 vec3 base=pow(texture2D(diffuseMap,st).rgb,vec3(.45455));
 ` +
        bodyCode +
        "}",
    });
  }
  planetSurface(
    earth,
    tex[3],
    moon,
    0.61,
    `
 float c=texture2D(clouds,st-vec2(progress*.022,0.)).r;
 float sea=smoothstep(.025,.19,base.b-base.r);
 vec3 ground=mix(base,vec3(.99),smoothstep(.03,.92,c));
 ground+=sea*vec3(.55,.55,.45)*pow(max(0.,dot(n,normalize(sun+view))),82.);
 float day=smoothstep(-.12,.14,d);
 vec3 cities=texture2D(night,st).rgb*vec3(2.45,1.62,1.)*(1.-.65*c);
 vec3 col=mix(cities+base*.07,ground*(.23+.86*sqrt(lit))*(.035+.965*vis),day);
 col+=vec3(.12,.42,.94)*pow(limb,3.)*(.13+.87*day*vis);
 gl_FragColor=vec4(col,1.);
`,
  );
  planetSurface(
    moon,
    tex[9],
    earth,
    1.8,
    `
 float contact=length(cross(normalize(world-vec3(-24.,0.,0.)),world));
 vec3 red=mix(vec3(.76,.225,.095),vec3(1.38,.62,.29),smoothstep(.0,1.62,contact));
 vec3 light=mix(red*(1.-smoothstep(1.45,2.48,contact)),vec3(1.28),pow(vis,.67));
 vec3 col=base*(.045+sqrt(lit)*light);
 gl_FragColor=vec4(col,1.);
`,
  );
  const haze = globe(1.88);
  haze.material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: posShader,
    fragmentShader: `
    varying vec3 world;
    void main(){
      vec3 n=normalize(world);
      float v=max(0.,dot(n,normalize(cameraPosition-world)));
      float a=pow(clamp(v/.29,0.,1.),4.)*(1.-smoothstep(.285,.304,v));
      gl_FragColor=vec4(.18,.54,1.,a*(.13+.78*smoothstep(-.38,.38,-n.x)));
    }
  `,
  });
  let viewMode = "flight",
    yaw = 0,
    pitch = 0,
    zoomFactor = 1,
    dragStart = null;
  const buttons = document.createElement("div");
  buttons.id = "eViews";
  buttons.innerHTML =
    ["Flight", "Orbit", "Earth view", "Alignment"]
      .map(
        (s, i) =>
          '<button data-view="' +
          ["flight", "orbit", "observer", "system"][i] +
          '">' +
          s +
          "</button>",
      )
      .join("") + '<button id="enotes">Notes</button>';
  q("#eSpace").append(buttons);
  skin.textContent += `
#eEye,#eNames{display:none}
#eSpace{background:#01040b}
#eViews{position:absolute;bottom:10px;left:0;width:100%;display:flex;gap:5px;justify-content:center;flex-wrap:wrap}
#eViews button{font-size:12px;padding:8px 11px;background:#071123dd;border-color:#35506a}
#eViews .on{background:#8defdf;color:#041622}
#eHint{max-width:97%;background:#031022ab;padding:6px;border-radius:5px;pointer-events:none}
#eLab.fullView #eLayout{display:block}#eLab.fullView #eSpace{height:100%;width:100%}#eLab.fullView #eText{display:none}
@media(max-width:540px){#eViews button{padding:7px 6px;font-size:11px}#eViews{gap:3px}#eHint{top:2px;left:3px;font-size:10px}}
`;
  function selectView(mode) {
    viewMode = mode;
    zoomFactor = 1;
    yaw = pitch = 0;
    buttons
      .querySelectorAll("[data-view]")
      .forEach((el) => el.classList.toggle("on", mode === el.dataset.view));
  }
  buttons.onclick = (e) => {
    if (e.target.dataset.view) selectView(e.target.dataset.view);
    if (e.target.id === "enotes") {
      root.classList.toggle("fullView");
      e.target.textContent = root.classList.contains("fullView") ? "Notes" : "Hide notes";
    }
  };
  space.style.touchAction = "none";
  space.onpointerdown = (e) => {
    if (viewMode === "observer") return;
    space.setPointerCapture(e.pointerId);
    dragStart = e;
  };
  space.onpointermove = (e) => {
    if (!dragStart) return;
    yaw -= (e.clientX - dragStart.clientX) * 0.008;
    pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - dragStart.clientY) * 0.007));
    dragStart = e;
  };
  space.onpointerup = space.onpointercancel = () => (dragStart = null);
  space.onwheel = (e) => {
    e.preventDefault();
    zoomFactor = Math.min(3.2, Math.max(0.55, zoomFactor * Math.exp(-e.deltaY * 0.001)));
  };
  function place(w, h) {
    const aspect = w / h,
      track = time - 0.5;
    const aim = vec(),
      offset = vec();
    let fov = 40;
    if (viewMode === "observer") {
      camera.position.set(lunar ? 1.81 : -1.81, 0, 0);
      aim.copy(lunar ? moon.position : sunPos);
      fov = lunar ? 35 : 41;
    } else {
      if (viewMode === "system") {
        aim.x = -10;
        offset.set(-3, 7, 26);
        offset.multiplyScalar(Math.max(1, 1.91 / aspect));
      } else if (viewMode === "orbit") {
        aim.x = lunar ? 2.7 : -2.7;
        offset.set(-3.3, 3.3, 10.8);
        offset.multiplyScalar(Math.max(1, 1.3 / aspect));
      } else if (lunar) {
        aim.copy(moon.position);
        offset.set(-3.4, 1.05 + track, 2.7 + track * 2.7);
        offset.multiplyScalar(Math.max(1, 1 / aspect));
        fov = 28 + track * track * 72;
      } else {
        aim.set(-2.28, 0, 0);
        offset.set(-8.1 + Math.sin(track * 3) * 1.1, 2.35, 5.85 + track * 3.9);
        offset.multiplyScalar(Math.max(1, 1.36 / aspect));
        fov = 39 + track * track * 43;
      }
      const a = Math.atan2(offset.x, offset.z) + yaw,
        b = T.MathUtils.clamp(Math.asin(offset.y / offset.length()) + pitch, -1.51, 1.51);
      camera.position.setFromSphericalCoords(offset.length(), Math.PI / 2 - b, a).add(aim);
      for (const obj of [earth, moon, star]) {
        const r0 = obj.geometry.parameters.radius * 1.08;
        if (camera.position.distanceTo(obj.position) < r0)
          camera.position
            .sub(obj.position)
            .normalize()
            .multiplyScalar(r0)
            .add(obj.position);
      }
    }
    camera.lookAt(aim);
    camera.fov = fov;
    camera.aspect = aspect;
    camera.zoom = zoomFactor;
    camera.updateProjectionMatrix();
    milky.position.copy(camera.position);
  }
  let lunar = false,
    time = 0,
    playing = false,
    lastStage = -1,
    raf = 0,
    stamp = 0;
  const plain = document.createElement("canvas"),
    use2 = r.basic;
  const phases = [
    [
      [
        "అమావాస్య",
        "చంద్రుడు భూమికీ సూర్యుడికీ మధ్య ప్రయాణిస్తున్నాడు. భూమిపై ఎంచుకున్న స్థానం నుంచి ఇంకా సూర్యబింబం పూర్తిగా కనిపిస్తుంది.",
      ],
      [
        "పాక్షిక దశ",
        "చంద్రుడి అంచు సూర్యుడిని కప్పడం మొదలుపెడుతుంది. Earth view ఎంచుకుని సూర్యుడు నెలవంకలా మారడం గమనించు.",
      ],
      [
        "సంపూర్ణ దశ",
        "చంద్రుని గాఢమైన నీడలోని పరిశీలకుడికి సూర్యబింబం మొత్తం కప్పబడుతుంది. చుట్టూ కరోనా కనిపిస్తుంది. ఈ దశ భూమిపై సన్నని మార్గంలో మాత్రమే కనిపిస్తుంది.",
      ],
      [
        "పాక్షిక దశ తిరిగి",
        "చంద్రుడు ముందుకు కదలడంతో సూర్యకాంతి మరొక అంచు నుంచి కనిపిస్తుంది.",
      ],
      [
        "గ్రహణం ముగింపు",
        "రెండు బింబాలు విడిపోయాయి. పరిశీలకుడికి సూర్యుడు మళ్లీ పూర్తిగా కనిపిస్తాడు.",
      ],
    ],
    [
      [
        "పౌర్ణమి",
        "భూమి సూర్యుడికీ చంద్రుడికీ మధ్య ఉంది. చంద్రుడు భూమి నీడను సమీపిస్తున్నాడు.",
      ],
      ["ఉపఛాయా దశ", "చంద్రుడు భూమి లేత నీడలో ఉన్నప్పుడు కొద్దిగా వెలుతురు తగ్గుతుంది."],
      [
        "పాక్షిక దశ",
        "చంద్రుడిలో కొంత భాగం భూమి గాఢమైన నీడలోకి ప్రవేశిస్తుంది. నీడ అంచు వంపుగా కనిపిస్తుంది.",
      ],
      [
        "సంపూర్ణ దశ",
        "చంద్రుడు పూర్తిగా భూమి గాఢమైన నీడలో ఉన్నాడు. వాతావరణం గుండా వంగి వచ్చిన సూర్యకాంతి వల్ల రాగి రంగులో కనిపించవచ్చు.",
      ],
      ["పాక్షిక దశ తిరిగి", "గాఢమైన నీడ నుంచి చంద్రుడు క్రమంగా బయటకు వస్తున్నాడు."],
      ["ఉపఛాయా దశ తిరిగి", "గాఢమైన నీడ దాటాడు. ఇంకా కొద్దిగా లేత నీడలో ఉన్నాడు."],
      ["గ్రహణం ముగింపు", "భూమి నీడ దాటిన చంద్రుడు మళ్లీ పూర్ణ బింబంలా కనిపిస్తాడు."],
    ],
  ];
  const stops = () => (lunar ? [0, 0.19, 0.34, 0.5, 0.66, 0.81, 1] : [0, 0.3, 0.5, 0.7, 1]);

  const flat = use2
    ? (() => {
        const model = new T.Scene(),
          camera = new T.OrthographicCamera(-10, 10, 6, -6, 0.01, 100);
        camera.position.z = 30;
        const spheres = [0, 3, 9].map((i) => {
          const mesh = new T.Mesh(
            new T.SphereGeometry(1, 64, 40),
            new T.ShaderMaterial({
              uniforms: {
                imageMap: { value: tex[i] },
                kind: { value: i },
                block: { value: new T.Vector3() },
                src: { value: new T.Vector3() },
                sr: { value: 1.85 },
                target: { value: 0 },
              },
              vertexShader: `
    varying vec3 pt,n;
    varying vec2 st;
    void main(){
      st=uv;
      pt=(modelMatrix*vec4(position,1.)).xyz;
      n=normalMatrix*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
    }
  `,
              fragmentShader: `
    uniform sampler2D imageMap;
    uniform vec3 block,src;
    uniform float sr,target,kind;
    varying vec3 pt,n;
    varying vec2 st;
    void main(){
      vec3 base=pow(texture2D(imageMap,st).rgb,vec3(.4545));
      vec3 ray=normalize(src-pt);
      float light=.22+.84*sqrt(max(0.,dot(normalize(n),ray)));
      vec3 col=base*light;
      if(target>.5){
        vec3 b=vec3(block.xy,0.)-pt;
        float d=length(cross(ray,normalize(b)));
        float a=sr/length(src-pt),k=block.z/length(b);
        float f=smoothstep(k-a,k+a,d);
        col=mix(base*(kind>5.?vec3(.59,.16,.064):vec3(.085)),col,f);
      }
      gl_FragColor=vec4(kind<1.?base:col,1.);
    }
  `,
            }),
          );
          model.add(mesh);
          mesh.rotation.y = -2.9;
          return mesh;
        });
        const cones = [0, 1].map((k) => {
          const g = new T.BufferGeometry();
          g.setAttribute("position", new T.BufferAttribute(new Float32Array(12), 3));
          g.setIndex([0, 1, 2, 2, 1, 3]);
          const mesh = new T.Mesh(
            g,
            new T.MeshBasicMaterial({
              color: k ? 0x46364d : 0x93b6ec,
              side: T.DoubleSide,
              transparent: true,
              opacity: k ? 0.7 : 0.19,
              depthWrite: false,
            }),
          );
          mesh.position.z = -2.2;
          mesh.frustumCulled = false;
          model.add(mesh);
          return mesh;
        });
        function drawFlat() {
          const w = space.clientWidth,
            h = space.clientHeight;
          if (!h || !w) return;
          const scale = Math.min(w / 20, h / 10),
            x = (time - 0.5) * 2,
            dy = lunar ? x * 4.35 : Math.sign(x) * (0.74 * Math.abs(x) + 2.71 * x * x * x);
          const radii = [1.85, 1.23, lunar ? 0.42 : 0.32],
            xx = [-7.3, lunar ? 1.15 : 6.85, lunar ? 6.85 : 3.65],
            yy = [0, 0, dy];
          const b = lunar ? 1 : 2,
            tar = 3 - b,
            L = xx[b] - xx[0],
            R = radii[b];
          camera.left = -w / scale / 2;
          camera.right = -camera.left;
          camera.top = h / scale / 2;
          camera.bottom = -camera.top;
          camera.updateProjectionMatrix();
          const canvas = use2 ? plain : r.domElement;
          if (canvas.clientWidth !== w || canvas.clientHeight !== h) {
            if (use2) {
              canvas.width = w;
              canvas.height = h;
            } else r.setSize(w, h);
          }
          const g = use2 ? plain.getContext("2d") : null;
          if (g) g.clearRect(0, 0, w, h);
          cones.forEach((m, k) => {
            const endX = lunar ? 9.8 : xx[b] + (R * L) / (radii[0] - R),
              D = endX - xx[b],
              end = yy[b] * (1 + D / L),
              spread = R + (D * (R + (k ? -1 : 1) * radii[0])) / L;
            const a = m.geometry.attributes.position;
            [
              [xx[b], yy[b] - R],
              [xx[b], yy[b] + R],
              [endX, end - spread],
              [endX, end + spread],
            ].forEach(([u, v], j) => a.setXYZ(j, u, v, 0));
            a.needsUpdate = true;
            if (g) {
              g.beginPath();
              for (let j of [0, 1, 3, 2])
                g.lineTo(w / 2 + a.getX(j) * scale, h / 2 - a.getY(j) * scale);
              g.fillStyle = k ? "#57415bb0" : "#91a7da44";
              g.fill();
            }
          });
          spheres.forEach((m, i) => {
            m.position.set(xx[i], yy[i], 0);
            m.scale.setScalar(radii[i]);
            const u = m.material.uniforms;
            u.src.value.set(xx[0], 0, 0);
            u.block.value.set(xx[b], yy[b], R);
            u.target.value = Number(tar === i);
            const X = w / 2 + xx[i] * scale,
              Y = h / 2 - yy[i] * scale,
              rad = radii[i] * scale;
            if (g) {
              g.save();
              g.beginPath();
              g.arc(X, Y, rad, 0, 7);
              g.clip();
              g.fillStyle = ["#ffb940", "#408de3", "#c7c9d1"][i];
              g.fill();
              if (tex[[0, 3, 9][i]].image?.width)
                g.drawImage(tex[[0, 3, 9][i]].image, X - rad, Y - rad, 2 * rad, 2 * rad);
              g.restore();
            }
            let name = q("#eNames").children[i];
            name.style.left = X + "px";
            name.style.top = Math.min(h - 18, Y + rad + 4) + "px";
          });
          if (!g) r.render(model, camera);
          const z = Math.abs(x),
            n = lunar
              ? z > 0.86
                ? 0
                : z > 0.284
                  ? 1
                  : z > 0.09
                    ? 2
                    : 3
              : Math.abs(dy) > 0.61
                ? 0
                : Math.abs(dy) > 0.031
                  ? 1
                  : 2;
          const stages = phases[+lunar],
            idx = x > 0 ? stages.length - 1 - n : n;
          if (lastStage !== idx) {
            lastStage = idx;
            q("#eNumber").textContent =
              (lunar ? "చంద్రగ్రహణం" : "సూర్యగ్రహణం") +
              " · " +
              (idx + 1) +
              " / " +
              stages.length;
            q("#eTitle").textContent = stages[idx][0];
            q("#eDesc").textContent = stages[idx][1];
          }
          slide.value = Math.round(time * 1000);
          ctx.clearRect(0, 0, 280, 280);
          ctx.save();
          ctx.translate(140, 140);
          function circle(X, r, color) {
            ctx.beginPath();
            ctx.arc(X, 0, r, 0, 7);
            ctx.fillStyle = color;
            ctx.fill();
          }
          if (lunar) {
            circle(0, 101, "#ddd");
            ctx.clip();
            if (tex[9].image?.width) ctx.drawImage(tex[9].image, -101, -101, 202, 202);
            const offset = -x * 820;
            const shade = ctx.createRadialGradient(offset, 0, 192, offset, 0, 625);
            shade.addColorStop(0, "#210700a6");
            shade.addColorStop(1, "#21162100");
            ctx.fillStyle = shade;
            ctx.fillRect(-110, -110, 220, 220);
            ctx.globalCompositeOperation = "source-atop";
            circle(offset, 192, "#91311499");
          } else {
            ctx.shadowColor = "#ffca76";
            ctx.shadowBlur = n === 2 ? 34 : 12;
            circle(0, 95, "#ffdf89");
            ctx.shadowBlur = 0;
            if (n === 2) {
              ctx.shadowColor = "#fff";
              ctx.shadowBlur = 30;
              circle(0, 103, "#fff");
              ctx.shadowBlur = 0;
            }
            circle(dy * 329, 106, "#020918");
          }
          ctx.restore();
        }
        return drawFlat;
      })()
    : null;
  function draw() {
    if (use2) {
      flat();
      return;
    }
    const w = space.clientWidth,
      h = space.clientHeight;
    if (!w || !h) return;
    if (r.domElement.clientWidth !== w || r.domElement.clientHeight !== h) r.setSize(w, h);
    const x = 2 * time - 1;
    const angle = lunar ? 0.86 * x : 0.24 * x + 0.46 * x * x * x;
    moon.position.set(
      (lunar ? 1 : -1) * 5.5 * Math.cos(angle),
      0.36 * Math.sin(angle),
      5.488 * Math.sin(angle),
    );
    moon.rotation.y = 1.8 + (lunar ? -angle : angle);
    earth.rotation.y = -1.35 + time * 0.81;
    earth.rotation.z = -0.31;
    earth.material.uniforms.progress.value = time;
    star.rotation.y = time * 0.35;
    place(w, h);
    const sep = Math.abs(Math.atan2(5.5 * Math.sin(angle), 5.5 * Math.cos(angle) - 1.81));
    const mr = Math.asin(
        0.61 / Math.sqrt(5.5 ** 2 + 1.81 ** 2 - 2 * 5.5 * 1.81 * Math.cos(angle)),
      ),
      sr = Math.asin(3 / 22.19);
    const d = Math.abs(5.5 * Math.sin(angle)),
      dist = moon.position.x;
    const pen = 1.8 + dist * 0.2,
      umb = 1.8 - dist * 0.05;
    const n = lunar
      ? d > pen + 0.61
        ? 0
        : d > umb + 0.61
          ? 1
          : d > umb - 0.61
            ? 2
            : 3
      : sep > mr + sr
        ? 0
        : sep > mr - sr
          ? 1
          : 2;
    star.children[0].material.uniforms.totality.value =
      !lunar && viewMode === "observer" ? 1 - T.MathUtils.smoothstep(sep, 0.03, 0.105) : 0;
    const stages = phases[+lunar],
      idx = x > 0 ? stages.length - 1 - n : n;
    if (lastStage !== idx) {
      lastStage = idx;
      q("#eNumber").textContent =
        (lunar ? "చంద్రగ్రహణం" : "సూర్యగ్రహణం") + " · " + (idx + 1) + " / " + stages.length;
      q("#eTitle").textContent = stages[idx][0];
      q("#eDesc").textContent = stages[idx][1];
    }
    q("#eHint").textContent =
      stages[idx][0] +
      " · " +
      (viewMode === "observer" ? "Earth view" : "Drag to orbit") +
      " · Not to scale";
    slide.value = Math.round(time * 1000);
    r.render(model, camera);
  }
  function play(v) {
    playing = v;
    q("#ePlay").textContent = v ? "Ⅱ Pause" : "▶ Play";
  }
  function tick(now) {
    if (root.hidden) return;
    if (playing) {
      astroTime.value += Math.min(100, now - stamp) / 1000;
      time = Math.min(1, time + Math.min(100, now - stamp) / 32000);
      if (time === 1) play(false);
    }
    stamp = now;
    draw();
    raf = requestAnimationFrame(tick);
  }
  function seek(v) {
    play(false);
    time = v;
    draw();
  }
  function step(dir) {
    const a = stops();
    seek(
      dir > 0
        ? (a.find((v) => v > time + 0.001) ?? 1)
        : ([...a].reverse().find((v) => v < time - 0.001) ?? 0),
    );
  }
  const backCanvas = r.domElement,
    anchor = document.createComment("sky");
  function openLab(which) {
    lunar = !!which;
    buttons.hidden = use2;
    buttons.style.display = use2 ? "none" : "flex";
    root.classList.toggle("fullView", !use2);
    q("#enotes").textContent = "Notes";
    selectView("flight");
    if (use2) q("#eHint").textContent = "2D fallback · WebGL unavailable";
    if (root.hidden) {
      root.hidden = false;
      window.inLesson = true;
      backCanvas.before(anchor);
      space.append(use2 ? plain : backCanvas);
      stamp = performance.now();
      raf = requestAnimationFrame(tick);
    }
    q("#esun").classList.toggle("on", !lunar);
    q("#emoon").classList.toggle("on", lunar);
    q("#eNames").innerHTML = "<span>Sun</span><span>Earth</span><span>Moon</span>";
    q("#eNotes").innerHTML =
      "<p>పరిమాణాలు, దూరాలు, వేగం వివరణ కోసం మార్చాం. భూమి నుంచి కనిపించే దశలను టైమ్‌లైన్ చూపిస్తుంది.</p><p>" +
      (lunar ? "Sun → Earth → Moon · పౌర్ణమి" : "Sun → Moon → Earth · అమావాస్య") +
      "</p><p>" +
      (lunar ? qa[7][1] : qa[6][1]) +
      "</p>" +
      qa
        .map(([a, b]) => "<details><summary>" + a + "</summary>" + b + "</details>")
        .join("");
    q("#eText").scrollTop = 0;
    lastStage = -1;
    time = 0;
    play(true);
    draw();
  }
  function leave() {
    if (root.hidden) return;
    root.hidden = true;
    window.inLesson = false;
    cancelAnimationFrame(raf);
    if (!use2) anchor.replaceWith(backCanvas);
    else anchor.remove();
    resize();
    tab.focus();
  }
  tab.onclick = q("#esun").onclick = () => openLab(0);
  q("#emoon").onclick = () => openLab(1);
  q("#eexit").onclick = leave;
  q("#ePrev").onclick = () => step(-1);
  q("#eNext").onclick = () => step(1);
  q("#ePeak").onclick = () => seek(0.5);
  slide.oninput = () => seek(+slide.value / 1000);
  q("#ePlay").onclick = () => {
    if (time === 1) time = 0;
    play(!playing);
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !root.hidden) leave();
  });
  const atlas = window.buduguAtlas,
    frameEl = document.querySelector('iframe[title="Budugu Universe Guide"]');
  atlas.eclipseQA = qa;
  atlas.eclipse = (i) => {
    atlas.close();
    openLab(i);
  };
  const oldExplore = atlas.explore;
  atlas.explore = (i) => {
    leave();
    oldExplore(i);
  };
  atlas.lesson = () => (root.hidden ? -1 : +lunar);
  q("#eAsk").onclick = () => {
    play(false);
    const ask = () => frameEl.contentWindow.askEclipse(+lunar);
    if (!frameEl.contentWindow.askEclipse)
      frameEl.addEventListener("load", ask, { once: true });
    if (frameEl.hidden) $("#askBudugu").click();
    if (frameEl.contentWindow.askEclipse) ask();
  };
})();

// Chat runs inside an iframe. Keep the template here so one file works offline.
// Escape nested backticks and interpolation markers when editing this template.
function buildBuduguPage() {
  return `<!DOCTYPE html>
<html lang="en" data-theme="deep-space" data-font="medium">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Budugu - Universe Chatbot</title>
    <style>
      /* =====================================================================
       CSS Custom Properties (4 Distinct Space Themes)
       ===================================================================== */
      :root,
      [data-theme="deep-space"] {
        --bg-gradient: radial-gradient(circle at 50% 15%, #1b2735 0%, #090a0f 100%);
        --container-bg: rgba(18, 24, 38, 0.88);
        --container-border: rgba(114, 137, 218, 0.35);
        --header-bg: linear-gradient(
          90deg,
          rgba(43, 16, 85, 0.92),
          rgba(31, 59, 115, 0.92)
        );
        --accent: #5b6cff;
        --accent-dark: #4757e6;
        --accent-soft: rgba(91, 108, 255, 0.16);
        --accent-border: rgba(143, 148, 251, 0.42);
        --accent-glow: rgba(91, 108, 255, 0.35);
        --bot-bubble: rgba(35, 44, 69, 0.95);
        --bot-text: #eaf0ff;
        --subtitle: #b8c7ff;
        --input-bar: rgba(14, 19, 31, 0.96);
        --input-bg: #1c2438;
        --input-border: #303a5a;
        --drawer-bg: rgba(14, 19, 32, 0.96);
      }

      [data-theme="solar-flare"] {
        --bg-gradient: radial-gradient(
          circle at 50% 12%,
          #4a1c0a 0%,
          #160705 55%,
          #090302 100%
        );
        --container-bg: rgba(30, 14, 10, 0.88);
        --container-border: rgba(255, 160, 48, 0.38);
        --header-bg: linear-gradient(90deg, rgba(112, 28, 8, 0.94), rgba(148, 72, 10, 0.9));
        --accent: #ff8c1a;
        --accent-dark: #d95d00;
        --accent-soft: rgba(255, 140, 26, 0.16);
        --accent-border: rgba(255, 190, 92, 0.45);
        --accent-glow: rgba(255, 130, 20, 0.38);
        --bot-bubble: rgba(54, 24, 16, 0.95);
        --bot-text: #fff3e2;
        --subtitle: #ffd39b;
        --input-bar: rgba(24, 10, 7, 0.96);
        --input-bg: #2e150e;
        --input-border: #612c1a;
        --drawer-bg: rgba(24, 10, 8, 0.97);
      }

      [data-theme="cosmic-purple"] {
        --bg-gradient: radial-gradient(
          circle at 50% 15%,
          #341654 0%,
          #140826 60%,
          #07030e 100%
        );
        --container-bg: rgba(26, 13, 44, 0.88);
        --container-border: rgba(202, 128, 255, 0.36);
        --header-bg: linear-gradient(
          90deg,
          rgba(76, 21, 117, 0.92),
          rgba(128, 26, 112, 0.9)
        );
        --accent: #b84dff;
        --accent-dark: #8e24d6;
        --accent-soft: rgba(184, 77, 255, 0.16);
        --accent-border: rgba(220, 155, 255, 0.45);
        --accent-glow: rgba(184, 77, 255, 0.36);
        --bot-bubble: rgba(46, 24, 72, 0.95);
        --bot-text: #f7ecff;
        --subtitle: #e4baff;
        --input-bar: rgba(20, 9, 34, 0.96);
        --input-bg: #271342;
        --input-border: #4f2b7d;
        --drawer-bg: rgba(20, 9, 34, 0.97);
      }

      [data-theme="aurora-cyber"] {
        --bg-gradient: radial-gradient(
          circle at 50% 15%,
          #0b3c3d 0%,
          #061c21 55%,
          #020a0d 100%
        );
        --container-bg: rgba(9, 27, 32, 0.88);
        --container-border: rgba(56, 239, 185, 0.34);
        --header-bg: linear-gradient(90deg, rgba(8, 66, 70, 0.92), rgba(12, 82, 68, 0.9));
        --accent: #10d8a8;
        --accent-dark: #07a682;
        --accent-soft: rgba(16, 216, 168, 0.14);
        --accent-border: rgba(88, 247, 207, 0.42);
        --accent-glow: rgba(16, 216, 168, 0.32);
        --bot-bubble: rgba(17, 46, 52, 0.95);
        --bot-text: #e6fff8;
        --subtitle: #9ef5df;
        --input-bar: rgba(7, 21, 25, 0.96);
        --input-bg: #102e35;
        --input-border: #1d5762;
        --drawer-bg: rgba(7, 21, 25, 0.97);
      }

      /* Font size modes */
      [data-font="small"] {
        --msg-size: 12.5px;
        --chip-size: 11px;
      }
      [data-font="medium"] {
        --msg-size: 14px;
        --chip-size: 12px;
      }
      [data-font="large"] {
        --msg-size: 15.5px;
        --chip-size: 13px;
      }

      /* =====================================================================
       Reset & Base Styling
       ===================================================================== */
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family:
          -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial,
          sans-serif;
      }

      html,
      body {
        width: 100%;
        height: 100%;
        overflow-x: hidden;
      }

      body {
        position: relative;
        background: var(--bg-gradient);
        color: #ffffff;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 16px;
        transition: background 0.4s ease;
      }

      /* =====================================================================
       Pure CSS Twinkling Starfield Layer
       ===================================================================== */
      .starfield {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
        transition: opacity 0.35s ease;
      }

      .starfield.hidden {
        opacity: 0;
        visibility: hidden;
      }

      .star {
        position: absolute;
        border-radius: 50%;
        background: #ffffff;
        opacity: 0.7;
        animation: twinkle var(--duration, 3.5s) ease-in-out infinite;
        animation-delay: var(--delay, 0s);
      }

      @keyframes twinkle {
        0%,
        100% {
          opacity: 0.2;
          transform: scale(0.8);
        }
        50% {
          opacity: 0.95;
          transform: scale(1.2);
        }
      }

      /* =====================================================================
       Main Glassmorphic Chat Container
       ===================================================================== */
      .chat-container {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 480px;
        height: 640px;
        max-height: calc(100vh - 32px);
        background: var(--container-bg);
        border: 1px solid var(--container-border);
        border-radius: 20px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow:
          0 20px 50px rgba(0, 0, 0, 0.7),
          0 0 0 1px rgba(255, 255, 255, 0.04) inset;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        transition:
          background 0.35s ease,
          border-color 0.35s ease;
      }

      /* =====================================================================
       Header & Settings Button
       ===================================================================== */
      .chat-header {
        background: var(--header-bg);
        padding: 15px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        flex-shrink: 0;
        transition: background 0.35s ease;
      }

      .header-left {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }

      .avatar-slot {
        position: relative;
        width: 46px;
        height: 46px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .header-info h1 {
        font-size: 19px;
        font-weight: 700;
        letter-spacing: 0.2px;
        color: #ffffff;
        line-height: 1.2;
      }

      .header-info p {
        font-size: 12px;
        color: var(--subtitle);
        margin-top: 3px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .status-dot {
        display: inline-block;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #38ef7d;
        box-shadow: 0 0 6px #38ef7d;
      }

      .settings-btn {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition:
          background 0.2s,
          transform 0.25s ease,
          border-color 0.2s;
      }

      .settings-btn:hover {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(255, 255, 255, 0.35);
        transform: rotate(35deg);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .icon-btn {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition:
          background 0.2s,
          border-color 0.2s,
          transform 0.15s;
      }

      .icon-btn:hover {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(255, 255, 255, 0.35);
        transform: translateY(-1px);
      }

      .icon-btn.muted {
        color: #ff9f9f;
        border-color: rgba(255, 110, 110, 0.42);
        background: rgba(255, 82, 82, 0.14);
      }

      /* =====================================================================
       Animated Logo Variants (Header & Mini Bot Icons)
       ===================================================================== */
      .logo-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }

      /* 1. Realistic Sun */
      .sun-wrap {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        position: relative;
        background: radial-gradient(
          circle at 36% 34%,
          #fffef2 0%,
          #fff29e 18%,
          #ffca3a 42%,
          #ff7b00 72%,
          #c12900 100%
        );
        box-shadow:
          0 0 8px 2px rgba(255, 240, 150, 0.9),
          0 0 18px 5px rgba(255, 165, 0, 0.72),
          0 0 30px 9px rgba(255, 85, 0, 0.42);
        animation: sunPulse 3.4s ease-in-out infinite alternate;
      }
      .sun-wrap::before {
        content: "";
        position: absolute;
        inset: -6px;
        border-radius: 50%;
        background: conic-gradient(
          from 0deg,
          rgba(255, 200, 55, 0),
          rgba(255, 174, 0, 0.5),
          rgba(255, 90, 0, 0.1),
          rgba(255, 232, 130, 0.55),
          rgba(255, 110, 0, 0.08),
          rgba(255, 200, 55, 0)
        );
        filter: blur(3.5px);
        z-index: -1;
        animation: spinSlow 12s linear infinite;
      }
      .sun-spin {
        animation: spinReverse 24s linear infinite;
      }

      /* 2. Ringed Saturn */
      .saturn-wrap {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 8px rgba(242, 198, 120, 0.55));
        animation: gentleFloat 4s ease-in-out infinite;
      }

      /* 3. Crescent Moon */
      .moon-wrap {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 9px rgba(173, 212, 255, 0.7));
        animation: gentleFloat 4.2s ease-in-out infinite;
      }

      /* 4. Black Hole */
      .bh-wrap {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 10px rgba(255, 130, 40, 0.7));
      }
      .bh-disk {
        transform-origin: 50px 50px;
        animation: spinSlow 8s linear infinite;
      }

      /* 5. Rocket */
      .rocket-wrap {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 0 8px rgba(120, 180, 255, 0.65));
        animation: rocketHover 2.8s ease-in-out infinite;
      }

      @keyframes sunPulse {
        0% {
          transform: scale(0.96);
        }
        100% {
          transform: scale(1.04);
        }
      }
      @keyframes spinSlow {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes spinReverse {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(-360deg);
        }
      }
      @keyframes gentleFloat {
        0%,
        100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-2.5px);
        }
      }
      @keyframes rocketHover {
        0%,
        100% {
          transform: translateY(0px) rotate(-6deg);
        }
        50% {
          transform: translateY(-3px) rotate(-2deg);
        }
      }

      /* =====================================================================
       Scrollable Chat Messages Area
       ===================================================================== */
      .chat-box {
        flex: 1;
        padding: 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scroll-behavior: smooth;
      }

      .chat-box::-webkit-scrollbar {
        width: 6px;
      }
      .chat-box::-webkit-scrollbar-track {
        background: transparent;
      }
      .chat-box::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 999px;
      }

      .msg-row {
        display: flex;
        align-items: flex-end;
        gap: 8px;
        animation: messageFadeIn 0.25s ease forwards;
      }
      .msg-row.user {
        justify-content: flex-end;
      }
      .msg-row.bot {
        justify-content: flex-start;
      }

      .bot-mini-avatar {
        width: 24px;
        height: 24px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 2px;
      }
      .bot-mini-avatar .sun-wrap::before {
        inset: -3px;
        filter: blur(2px);
      }

      .message {
        max-width: 82%;
        padding: 10px 14px;
        border-radius: 14px;
        line-height: 1.48;
        font-size: var(--msg-size);
        word-wrap: break-word;
        transition:
          font-size 0.2s ease,
          background 0.3s ease;
      }

      .message.bot {
        background: var(--bot-bubble);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-bottom-left-radius: 4px;
        color: var(--bot-text);
      }

      .message.user {
        background: linear-gradient(135deg, var(--accent), var(--accent-dark));
        border-bottom-right-radius: 4px;
        color: #ffffff;
        box-shadow: 0 4px 12px var(--accent-glow);
      }

      .speak-btn {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.07);
        color: var(--subtitle);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-bottom: 2px;
        transition:
          background 0.2s,
          color 0.2s,
          border-color 0.2s,
          transform 0.15s;
      }

      .speak-btn:hover {
        background: var(--accent-soft);
        border-color: var(--accent-border);
        color: #ffffff;
        transform: scale(1.06);
      }

      .speak-btn.speaking {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        animation: speakPulse 1s ease-in-out infinite;
      }

      @keyframes speakPulse {
        0%,
        100% {
          box-shadow: 0 0 0 0 var(--accent-glow);
        }
        50% {
          box-shadow: 0 0 0 6px rgba(255, 255, 255, 0);
        }
      }

      @keyframes messageFadeIn {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* =====================================================================
       Quick-Question Suggestion Chips
       ===================================================================== */
      .suggestions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 4px 16px 12px;
        flex-shrink: 0;
      }

      .chip {
        background: var(--accent-soft);
        border: 1px solid var(--accent-border);
        color: #eef2ff;
        padding: 6px 12px;
        border-radius: 18px;
        font-size: var(--chip-size);
        font-weight: 500;
        cursor: pointer;
        transition:
          background 0.2s,
          transform 0.15s,
          border-color 0.2s;
      }

      .chip:hover {
        background: var(--accent);
        border-color: transparent;
        color: #ffffff;
        transform: translateY(-1px);
      }

      /* =====================================================================
       Bottom Input Area
       ===================================================================== */
      .input-area {
        display: flex;
        align-items: center;
        padding: 12px 14px;
        background: var(--input-bar);
        border-top: 1px solid rgba(255, 255, 255, 0.09);
        gap: 8px;
        flex-shrink: 0;
        transition: background 0.35s ease;
      }

      .input-area input {
        flex: 1;
        min-width: 0;
        padding: 11px 16px;
        border-radius: 22px;
        border: 1px solid var(--input-border);
        background: var(--input-bg);
        color: #ffffff;
        font-size: 14px;
        outline: none;
        transition:
          border-color 0.2s,
          box-shadow 0.2s,
          background 0.3s ease;
      }

      .input-area input::placeholder {
        color: #9aa7c7;
      }

      .input-area input:focus {
        border-color: var(--accent);
        box-shadow: 0 0 0 3px var(--accent-soft);
      }

      .send-btn {
        background: linear-gradient(135deg, var(--accent), var(--accent-dark));
        color: #ffffff;
        border: none;
        border-radius: 22px;
        padding: 11px 20px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition:
          transform 0.15s,
          filter 0.2s;
        box-shadow: 0 4px 12px var(--accent-glow);
      }

      .send-btn:hover {
        filter: brightness(1.08);
        transform: translateY(-1px);
      }

      .clear-input-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 1px solid rgba(255, 110, 110, 0.35);
        background: rgba(255, 82, 82, 0.12);
        color: #ffbbbb;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition:
          background 0.2s,
          border-color 0.2s,
          transform 0.15s;
      }

      .clear-input-btn:hover {
        background: rgba(255, 82, 82, 0.28);
        border-color: rgba(255, 110, 110, 0.72);
        color: #ffffff;
        transform: translateY(-1px);
      }

      /* =====================================================================
       Slide-In Settings / Customization Drawer
       ===================================================================== */
      .drawer-backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.48);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.25s ease;
        z-index: 20;
      }

      .drawer-backdrop.open {
        opacity: 1;
        pointer-events: auto;
      }

      .settings-drawer {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        width: 86%;
        max-width: 310px;
        background: var(--drawer-bg);
        border-left: 1px solid var(--container-border);
        z-index: 30;
        display: flex;
        flex-direction: column;
        transform: translateX(100%);
        transition:
          transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          background 0.35s ease;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        box-shadow: -12px 0 36px rgba(0, 0, 0, 0.55);
      }

      .settings-drawer.open {
        transform: translateX(0);
      }

      .drawer-header {
        padding: 16px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .drawer-header h2 {
        font-size: 16px;
        font-weight: 700;
        color: #ffffff;
      }

      .close-btn {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s;
      }

      .close-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      .drawer-body {
        flex: 1;
        overflow-y: auto;
        padding: 16px 18px;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .setting-section h3 {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        color: var(--subtitle);
        margin-bottom: 10px;
        font-weight: 600;
      }

      /* Theme Grid */
      .theme-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .theme-option {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 10px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #f0f4ff;
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          border-color 0.2s,
          background 0.2s;
      }

      .theme-option.active {
        border-color: var(--accent);
        background: var(--accent-soft);
        box-shadow: 0 0 0 1px var(--accent);
      }

      .swatch {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 1px solid rgba(255, 255, 255, 0.35);
      }

      /* Logo Grid */
      .logo-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }

      .logo-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 10px 6px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #eef2ff;
        font-size: 11px;
        font-weight: 500;
        cursor: pointer;
        transition:
          border-color 0.2s,
          background 0.2s;
      }

      .logo-option.active {
        border-color: var(--accent);
        background: var(--accent-soft);
        box-shadow: 0 0 0 1px var(--accent);
      }

      .logo-preview {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .logo-preview .sun-wrap::before {
        inset: -4px;
        filter: blur(2.5px);
      }

      /* Font Size Segmented Control */
      .segmented {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        background: rgba(255, 255, 255, 0.05);
        padding: 4px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.08);
      }

      .seg-btn {
        padding: 7px 0;
        border-radius: 9px;
        border: none;
        background: transparent;
        color: #cbd5f0;
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background 0.2s,
          color 0.2s;
      }

      .seg-btn.active {
        background: var(--accent);
        color: #ffffff;
      }

      /* Toggle Switch */
      .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 13px;
        color: #f0f4ff;
      }

      .switch {
        position: relative;
        width: 42px;
        height: 24px;
        flex-shrink: 0;
      }
      .switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .slider {
        position: absolute;
        inset: 0;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 999px;
        transition: background 0.25s;
      }
      .slider::before {
        content: "";
        position: absolute;
        width: 18px;
        height: 18px;
        left: 3px;
        top: 3px;
        border-radius: 50%;
        background: #ffffff;
        transition: transform 0.25s;
      }
      .switch input:checked + .slider {
        background: var(--accent);
      }
      .switch input:checked + .slider::before {
        transform: translateX(18px);
      }

      /* Clear Chat Button */
      .clear-btn {
        width: 100%;
        padding: 11px 14px;
        border-radius: 12px;
        border: 1px solid rgba(255, 107, 107, 0.45);
        background: rgba(255, 82, 82, 0.14);
        color: #ffd2d2;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition:
          background 0.2s,
          border-color 0.2s;
      }

      .clear-btn:hover {
        background: rgba(255, 82, 82, 0.28);
        border-color: rgba(255, 107, 107, 0.8);
      }

      @media (max-width: 520px) {
        body {
          padding: 8px;
        }
        .chat-container {
          height: calc(100vh - 16px);
          max-height: 100vh;
          border-radius: 16px;
        }
      }
      body {
        padding: 0 !important;
        background: transparent !important;
        min-height: 0;
        height: 100dvh;
      }
      .chat-container {
        height: 100dvh !important;
        max-height: 100dvh !important;
      }
      .chat-header {
        padding: 12px 10px;
        gap: 4px;
      }
      .header-left,
      .header-actions {
        gap: 5px;
      }
      .header-info p {
        font-size: 10px;
      }
      .askbar {
        padding: 6px 10px;
        display: flex;
        justify-content: space-between;
        gap: 5px;
        align-items: center;
      }
      .askbar button,
      .explore {
        cursor: pointer;
        background: var(--accent-soft);
        border: 1px solid var(--accent-border);
        color: var(--bot-text);
        padding: 6px 9px;
        border-radius: 16px;
        font-size: 13px;
      }
      .explore {
        margin-top: 7px;
      }
      .chat-box {
        min-height: 0;
      }
      #closeBuddy {
        font-size: 21px;
        line-height: 1;
      }
      @media (max-width: 375px) {
        .header-info p {
          display: none;
        }
      }
    </style>
  </head>
  <body>
    <!-- Twinkling Deep-Space Starfield -->
    <div class="starfield" id="starfield" aria-hidden="true"></div>

    <!-- Main Chat Container -->
    <main class="chat-container" aria-label="Budugu Universe Chatbot">
      <!-- Header -->
      <header class="chat-header">
        <div class="header-left">
          <div class="avatar-slot" id="headerAvatar" aria-label="Budugu logo"></div>
          <div class="header-info">
            <h1>Budugu</h1>
            <p>
              <span class="status-dot" aria-hidden="true"></span> Antariksh · Space guide
            </p>
          </div>
        </div>
        <div class="header-actions">
          <button
            type="button"
            class="icon-btn"
            id="muteToggleBtn"
            aria-label="Mute voice replies"
            title="Mute / Unmute Budugu"
          >
            <svg
              id="muteIconOn"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
            <svg
              id="muteIconOff"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
              style="display: none"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          </button>
          <button
            type="button"
            class="settings-btn"
            id="openSettingsBtn"
            aria-label="Open customization settings"
            title="Customize Budugu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              ></path>
            </svg>
          </button>
        </div>
      </header>

      <!-- Scrollable Chat Messages -->
      <div class="askbar">
        <button id="currentObj"></button
        ><button id="closeBuddy" aria-label="Close Budugu">×</button>
      </div>
      <section class="chat-box" id="chatBox" aria-live="polite"></section>

      <!-- Quick-Question Suggestion Chips -->
      <div class="suggestions" aria-label="Quick question suggestions">
        <button class="chip" data-question="Topics">50 Q&amp;A</button>
        <button type="button" class="chip" data-question="What is a black hole?">
          Black hole?
        </button>
        <button type="button" class="chip" data-question="How many planets are there?">
          Planets?
        </button>
        <button type="button" class="chip" data-question="What is the Milky Way?">
          Milky Way?
        </button>
        <button type="button" class="chip" data-question="Tell me about Mars">Mars</button>
      </div>

      <!-- Input Area -->
      <div class="input-area">
        <button
          type="button"
          class="clear-input-btn"
          id="clearInputBtn"
          aria-label="Clear chat history"
          title="Clear Chat"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
          </svg>
        </button>
        <input
          type="text"
          id="userInput"
          placeholder="Earth, చంద్రుడు, Mars…"
          aria-label="Ask Budugu about the universe"
          autocomplete="off"
        />
        <button type="button" class="send-btn" id="sendBtn">Send</button>
      </div>

      <!-- Drawer Backdrop -->
      <div class="drawer-backdrop" id="drawerBackdrop"></div>

      <!-- Slide-In Settings Drawer -->
      <aside
        class="settings-drawer"
        id="settingsDrawer"
        aria-label="Customization Settings"
        aria-hidden="true"
      >
        <div class="drawer-header">
          <h2>Customize Budugu</h2>
          <button
            type="button"
            class="close-btn"
            id="closeSettingsBtn"
            aria-label="Close settings"
          >
            &times;
          </button>
        </div>

        <div class="drawer-body">
          <!-- Theme Switcher -->
          <div class="setting-section">
            <h3>Space Theme</h3>
            <div class="theme-grid" id="themeGrid">
              <button type="button" class="theme-option" data-theme="deep-space">
                <span
                  class="swatch"
                  style="background: linear-gradient(135deg, #2b1055, #5b6cff)"
                ></span>
                Deep Space
              </button>
              <button type="button" class="theme-option" data-theme="solar-flare">
                <span
                  class="swatch"
                  style="background: linear-gradient(135deg, #7a1f0a, #ffae2b)"
                ></span>
                Solar Flare
              </button>
              <button type="button" class="theme-option" data-theme="cosmic-purple">
                <span
                  class="swatch"
                  style="background: linear-gradient(135deg, #4c1575, #d56bff)"
                ></span>
                Cosmic Purple
              </button>
              <button type="button" class="theme-option" data-theme="aurora-cyber">
                <span
                  class="swatch"
                  style="background: linear-gradient(135deg, #0b3c3d, #10d8a8)"
                ></span>
                Aurora Cyber
              </button>
            </div>
          </div>

          <!-- Logo Switcher -->
          <div class="setting-section">
            <h3>Budugu Logo</h3>
            <div class="logo-grid" id="logoGrid">
              <button type="button" class="logo-option" data-logo="sun">
                <span class="logo-preview" data-logo-preview="sun"></span>
                Sun
              </button>
              <button type="button" class="logo-option" data-logo="saturn">
                <span class="logo-preview" data-logo-preview="saturn"></span>
                Saturn
              </button>
              <button type="button" class="logo-option" data-logo="moon">
                <span class="logo-preview" data-logo-preview="moon"></span>
                Moon
              </button>
              <button type="button" class="logo-option" data-logo="blackhole">
                <span class="logo-preview" data-logo-preview="blackhole"></span>
                Black Hole
              </button>
              <button type="button" class="logo-option" data-logo="rocket">
                <span class="logo-preview" data-logo-preview="rocket"></span>
                Rocket
              </button>
            </div>
          </div>

          <!-- Font Size -->
          <div class="setting-section">
            <h3>Chat Font Size</h3>
            <div class="segmented" id="fontSegmented">
              <button type="button" class="seg-btn" data-font="small">Small</button>
              <button type="button" class="seg-btn" data-font="medium">Medium</button>
              <button type="button" class="seg-btn" data-font="large">Large</button>
            </div>
          </div>

          <!-- Starfield Background Toggle -->
          <div class="setting-section">
            <h3>Background</h3>
            <div class="toggle-row">
              <span>Twinkling Starfield</span>
              <label class="switch" aria-label="Toggle twinkling starfield">
                <input type="checkbox" id="starfieldToggle" checked />
                <span class="slider"></span>
              </label>
            </div>
          </div>

          <!-- Clear Chat -->
          <div class="setting-section">
            <h3>Conversation</h3>
            <button type="button" class="clear-btn" id="clearChatBtn">
              Clear Chat History
            </button>
          </div>
        </div>
      </aside>
    </main>

    <script>
      const STORAGE_KEY = "budugu_preferences_v1";

      const DEFAULT_PREFS = {
        theme: "deep-space",
        logo: "sun",
        fontSize: "medium",
        starfield: true,
        muted: false,
      };

      let prefs = { ...DEFAULT_PREFS };
      let activeSpeakBtn = null;

      /**
       * Inline animated SVG logos for Budugu.
       */
      const LOGOS = {
        sun: \`
        <div class="sun-wrap">
          <svg class="logo-svg sun-spin" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="solarNoise" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="3" seed="11" result="noise" />
                <feColorMatrix type="matrix" values="
                  1 0 0 0 0.15
                  0.65 0 0 0 0.05
                  0.05 0 0 0 0
                  0 0 0 0.45 0" in="noise" />
              </filter>
              <clipPath id="sunDisk"><circle cx="50" cy="50" r="50" /></clipPath>
            </defs>
            <g fill="none" stroke-linecap="round">
              <path d="M14 26 Q4 12 22 10" stroke="rgba(255,165,0,0.75)" stroke-width="2.6" />
              <path d="M86 24 Q98 14 88 42" stroke="rgba(255,120,0,0.68)" stroke-width="2.2" />
              <path d="M24 88 Q42 99 62 90" stroke="rgba(255,190,60,0.62)" stroke-width="2.2" />
            </g>
            <g clip-path="url(#sunDisk)">
              <circle cx="50" cy="50" r="50" filter="url(#solarNoise)" />
              <circle cx="38" cy="30" r="7" fill="rgba(255,255,220,0.28)" />
              <circle cx="62" cy="48" r="9" fill="rgba(255,235,130,0.22)" />
              <circle cx="35" cy="41" r="3.2" fill="rgba(120,22,0,0.52)" />
              <circle cx="66" cy="63" r="2.6" fill="rgba(115,20,0,0.45)" />
            </g>
          </svg>
        </div>
      \`,
        saturn: \`
        <div class="saturn-wrap">
          <svg class="logo-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="saturnBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f8e3a3" />
                <stop offset="50%" stop-color="#d9a556" />
                <stop offset="100%" stop-color="#8c5a24" />
              </linearGradient>
              <linearGradient id="saturnRing" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#e9c882" stop-opacity="0.25" />
                <stop offset="50%" stop-color="#fff0c4" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#c99346" stop-opacity="0.3" />
              </linearGradient>
            </defs>
            <g transform="rotate(-18 50 50)">
              <ellipse cx="50" cy="50" rx="44" ry="12" fill="none" stroke="url(#saturnRing)" stroke-width="7" />
              <circle cx="50" cy="50" r="24" fill="url(#saturnBody)" />
              <path d="M27 44 Q50 50 73 44" stroke="rgba(130,80,30,0.35)" stroke-width="3" fill="none" />
              <path d="M28 55 Q50 61 72 55" stroke="rgba(255,240,190,0.3)" stroke-width="3" fill="none" />
              <path d="M6 50 A44 12 0 0 0 94 50" fill="none" stroke="url(#saturnRing)" stroke-width="7" stroke-linecap="round" />
            </g>
          </svg>
        </div>
      \`,
        moon: \`
        <div class="moon-wrap">
          <svg class="logo-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="moonGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="55%" stop-color="#d7e4ff" />
                <stop offset="100%" stop-color="#7f96c4" />
              </radialGradient>
            </defs>
            <path d="M62 12 A38 38 0 1 0 88 68 A30 30 0 1 1 62 12 Z" fill="url(#moonGrad)" />
            <circle cx="34" cy="48" r="5" fill="rgba(110,130,175,0.32)" />
            <circle cx="48" cy="70" r="4" fill="rgba(110,130,175,0.28)" />
            <circle cx="28" cy="64" r="2.5" fill="rgba(110,130,175,0.3)" />
            <circle cx="76" cy="24" r="2.5" fill="#fff7c2" />
            <circle cx="84" cy="38" r="1.8" fill="#d9e8ff" />
          </svg>
        </div>
      \`,
        blackhole: \`
        <div class="bh-wrap">
          <svg class="logo-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bhRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff2b2" />
                <stop offset="45%" stop-color="#ff8c1a" />
                <stop offset="100%" stop-color="#b31b00" />
              </linearGradient>
            </defs>
            <g class="bh-disk">
              <ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(-15 50 50)" fill="none" stroke="url(#bhRing)" stroke-width="6" opacity="0.88" />
              <ellipse cx="50" cy="50" rx="34" ry="11" transform="rotate(15 50 50)" fill="none" stroke="#ffcf70" stroke-width="2.5" opacity="0.65" />
            </g>
            <circle cx="50" cy="50" r="22" fill="#040406" stroke="#ffae42" stroke-width="2.5" />
          </svg>
        </div>
      \`,
        rocket: \`
        <div class="rocket-wrap">
          <svg class="logo-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#b7c9ef" />
              </linearGradient>
              <linearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fff07a" />
                <stop offset="55%" stop-color="#ff7b00" />
                <stop offset="100%" stop-color="#d62828" />
              </linearGradient>
            </defs>
            <g transform="rotate(35 50 50)">
              <path d="M42 74 L50 93 L58 74 Z" fill="url(#flameGrad)" />
              <path d="M36 56 L22 72 L36 68 Z" fill="#ff5e5e" />
              <path d="M64 56 L78 72 L64 68 Z" fill="#ff5e5e" />
              <path d="M50 12 C64 26 66 48 64 72 L36 72 C34 48 36 26 50 12 Z" fill="url(#rocketBody)" />
              <path d="M43 22 C47 16 53 16 57 22 L50 12 Z" fill="#ff5e5e" />
              <circle cx="50" cy="42" r="9" fill="#3a86ff" stroke="#1d3557" stroke-width="2.5" />
              <circle cx="47" cy="39" r="3" fill="rgba(255,255,255,0.7)" />
            </g>
          </svg>
        </div>
      \`,
      };

      const knowledgeBase = [
        {
          keywords: ["hi", "hello", "hey", "namaste"],
          answer:
            "Hello explorer! I'm <strong>Budugu</strong>. Ready to travel across the universe? Ask me about any planet, star, or galaxy!",
        },
        {
          keywords: ["big bang", "start", "begin", "created", "universe age"],
          answer:
            "The universe began about <strong>13.8 billion years ago</strong> with the Big Bang — a rapid expansion of space, time, matter, and energy from an extremely hot, dense state.",
        },
        {
          keywords: ["planet", "solar system", "how many planets"],
          answer:
            "Our Solar System has <strong>8 planets</strong>: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Jupiter is the largest, and Mercury is the closest to the Sun.",
        },
        {
          keywords: ["sun", "star"],
          answer:
            "The Sun is a medium-sized <strong>yellow dwarf star</strong> at the center of our Solar System. It holds 99.86% of the Solar System's total mass and gives Earth light and heat.",
        },
        {
          keywords: ["moon", "chandrayaan"],
          answer:
            "The Moon is Earth's only natural satellite, about 3,84,400 km away, controlling our ocean tides. India's <strong>Chandrayaan-3</strong> made a historic landing near its south pole in 2023!",
        },
        {
          keywords: ["mars", "red planet"],
          answer:
            "Mars is called the <strong>Red Planet</strong> because of iron oxide (rust) on its surface. It has the tallest volcano in our Solar System, <strong>Olympus Mons</strong>, nearly three times taller than Mount Everest.",
        },
        {
          keywords: ["jupiter"],
          answer:
            "Jupiter is the <strong>largest planet</strong> in our Solar System. It is a gas giant famous for its Great Red Spot — a giant storm that has raged for centuries.",
        },
        {
          keywords: ["saturn", "ring"],
          answer:
            "Saturn is famous for its bright, icy <strong>ring system</strong> made of billions of chunks of ice and rock. Its average density is so low that it would float in a giant tub of water!",
        },
        {
          keywords: ["black hole", "event horizon"],
          answer:
            "A <strong>black hole</strong> is a region in space where gravity is so strong that nothing — not even light — can escape from it. The boundary around it is called the <strong>event horizon</strong>.",
        },
        {
          keywords: ["milky way", "galaxy"],
          answer:
            "The <strong>Milky Way</strong> is our home galaxy! It is a barred spiral galaxy containing roughly 100 to 400 billion stars, and our Solar System lives in one of its outer spiral arms.",
        },
        {
          keywords: ["light year", "light-year", "speed of light"],
          answer:
            "A <strong>light-year</strong> is the distance light travels in one year — about <strong>9.46 trillion kilometres</strong>! Astronomers use it because space distances are too huge for normal kilometres.",
        },
        {
          keywords: ["name", "who are you", "budugu"],
          answer:
            "I'm <strong>Budugu</strong>, your friendly space chatbot built for your Universe project! Use the gear icon in the top-right to change my theme, logo, font size, and starfield.",
        },
      ];

      function loadPrefs() {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved) {
            prefs = { ...DEFAULT_PREFS, ...JSON.parse(saved) };
          }
        } catch (e) {
          prefs = { ...DEFAULT_PREFS };
        }
      }

      function savePrefs() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        } catch (e) {
          // Ignore storage errors in restricted environments
        }
      }

      function applyPrefs() {
        document.documentElement.setAttribute("data-theme", prefs.theme);
        document.documentElement.setAttribute("data-font", prefs.fontSize);

        const headerAvatar = document.getElementById("headerAvatar");
        if (headerAvatar) {
          headerAvatar.innerHTML = LOGOS[prefs.logo] || LOGOS.sun;
        }

        document.querySelectorAll(".bot-mini-avatar").forEach((el) => {
          el.innerHTML = LOGOS[prefs.logo] || LOGOS.sun;
        });

        const starfield = document.getElementById("starfield");
        if (starfield) {
          starfield.classList.toggle("hidden", !prefs.starfield);
        }

        const starToggle = document.getElementById("starfieldToggle");
        if (starToggle) {
          starToggle.checked = Boolean(prefs.starfield);
        }

        document.querySelectorAll(".theme-option").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.theme === prefs.theme);
        });

        document.querySelectorAll(".logo-option").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.logo === prefs.logo);
        });

        document.querySelectorAll(".seg-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.font === prefs.fontSize);
        });

        const muteBtn = document.getElementById("muteToggleBtn");
        const iconOn = document.getElementById("muteIconOn");
        const iconOff = document.getElementById("muteIconOff");
        if (muteBtn && iconOn && iconOff) {
          const isMuted = Boolean(prefs.muted);
          muteBtn.classList.toggle("muted", isMuted);
          muteBtn.setAttribute(
            "aria-label",
            isMuted ? "Unmute voice replies" : "Mute voice replies",
          );
          muteBtn.setAttribute("title", isMuted ? "Unmute Budugu" : "Mute Budugu");
          iconOn.style.display = isMuted ? "none" : "block";
          iconOff.style.display = isMuted ? "block" : "none";
        }
      }

      function stripHtml(html) {
        const tmp = document.createElement("div");
        tmp.innerHTML = html;
        return (tmp.textContent || tmp.innerText || "").trim();
      }

      function stopSpeaking() {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
        if (activeSpeakBtn) {
          activeSpeakBtn.classList.remove("speaking");
          activeSpeakBtn = null;
        }
      }

      function speakText(htmlText, btnEl = null) {
        if (!("speechSynthesis" in window)) return;
        const plainText = stripHtml(htmlText);
        if (!plainText) return;

        // Toggle off if clicking the same active speak button
        if (btnEl && activeSpeakBtn === btnEl && window.speechSynthesis.speaking) {
          stopSpeaking();
          return;
        }

        stopSpeaking();

        const utterance = new SpeechSynthesisUtterance(plainText);
        utterance.lang = /[\\u0C00-\\u0C7F]/.test(plainText) ? "te-IN" : "en-IN";
        utterance.rate = 1;
        utterance.pitch = 1;

        if (btnEl) {
          activeSpeakBtn = btnEl;
          btnEl.classList.add("speaking");
        }

        utterance.onend = () => {
          if (activeSpeakBtn === btnEl && btnEl) {
            btnEl.classList.remove("speaking");
            activeSpeakBtn = null;
          }
        };

        utterance.onerror = () => {
          if (activeSpeakBtn === btnEl && btnEl) {
            btnEl.classList.remove("speaking");
            activeSpeakBtn = null;
          }
        };

        window.speechSynthesis.speak(utterance);
      }

      function createStarfield(count) {
        const container = document.getElementById("starfield");
        if (!container) return;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < count; i++) {
          const star = document.createElement("span");
          star.className = "star";
          const size = (Math.random() * 2.2 + 0.8).toFixed(2);
          star.style.width = \`\${size}px\`;
          star.style.height = \`\${size}px\`;
          star.style.left = \`\${(Math.random() * 100).toFixed(2)}%\`;
          star.style.top = \`\${(Math.random() * 100).toFixed(2)}%\`;
          star.style.setProperty("--duration", \`\${(Math.random() * 3.5 + 2).toFixed(2)}s\`);
          star.style.setProperty("--delay", \`\${(Math.random() * 4).toFixed(2)}s\`);
          fragment.appendChild(star);
        }
        container.appendChild(fragment);
      }

      const atlas = parent.buduguAtlas;
      const currentBtn = document.getElementById("currentObj");
      function refreshTopic() {
        if (atlas.lesson() >= 0) {
          currentBtn.textContent = atlas.lesson() ? "చంద్రగ్రహణం" : "సూర్యగ్రహణం";
          return;
        }
        currentBtn.textContent = "✦ " + atlas.rows[atlas.current()][0] + " గురించి";
      }
      refreshTopic();
      currentBtn.onclick = () => {
        if (atlas.lesson() >= 0) return askEclipse(atlas.lesson());
        document.getElementById("userInput").value =
          atlas.rows[atlas.current()][1] + " గురించి చెప్పు";
        sendMessage();
      };
      document.getElementById("closeBuddy").onclick = () => atlas.close();
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") atlas.close();
      });
      document.addEventListener("click", (e) => {
        const target = e.target.closest("[data-explore]");
        if (target) atlas.explore(Number(target.dataset.explore));
      });
      const eq = atlas.eclipseQA;
      const eprompt = (i) =>
        '<button class="explore" data-qa="' + i + '">' + eq[i][0] + "</button>";
      function answerE(i) {
        return (
          "<strong>" +
          eq[i][0] +
          "</strong><br>" +
          eq[i][1] +
          '<br><button class="explore" data-lab="' +
          eq[i][2] +
          '">▶ ' +
          (eq[i][2] ? "Lunar" : "Solar") +
          " eclipse</button><br>" +
          eprompt((i + 2) % eq.length) +
          " " +
          eprompt((i + 5) % eq.length)
        );
      }
      window.askEclipse = (i) => {
        refreshTopic();
        addMessage(answerE(i), "bot", false);
      };
      document.addEventListener("click", (ev) => {
        const b = ev.target.closest("button");
        if (!b) return;
        if (b.hasAttribute("data-lab")) atlas.eclipse(+b.dataset.lab);
        if (b.hasAttribute("data-qa")) {
          const i = +b.dataset.qa;
          addMessage(eq[i][0], "user");
          addMessage(answerE(i), "bot", true);
        }
      });
      function eclipseReply(s) {
        const exact = eq.findIndex((a) => a[0] === s.trim());
        if (exact >= 0) return answerE(exact);
        const m = s.toLowerCase();
        const moon = /moon|lunar|chandra|చంద్ర/.test(m);
        const scene = atlas.lesson();
        if (/every month|monthly|prathi nela|prati nela|ప్రతి నెల|నెలా/.test(m))
          return answerE(2);
        if (/blood moon|red moon|moon.*red|ఎర్ర|ఎరుపు|red.*eclipse|chandra.*red/.test(m))
          return answerE(3);
        if (/penumbra|umbra|అంబ్రా|పెనంబ్రా/.test(m)) return answerE(4);
        if (/annular|ring of fire|వలయ/.test(m)) return answerE(5);
        if (/phases of the moon|moon phases|చంద్రకళ/.test(m)) return answerE(10);
        if (/corona|కరోనా/.test(m)) return answerE(11);
        if (/eclip|గ్రహణ|grahan|grahanam|grahanalu/.test(m) || scene >= 0) {
          if (/safe|glass|watch|చూడ|కంటితో|రక్షణ|chud/.test(m))
            return answerE(moon || (!/solar|sun|సూర్య/.test(m) && scene === 1) ? 7 : 6);
          if (/partial|types|రకాలు|పాక్షిక/.test(m))
            return answerE(moon || scene === 1 ? 9 : 8);
          if (moon) return answerE(1);
          if (/solar|sun|surya|soorya|సూర్య/.test(m)) return answerE(0);
          if (/eclip|గ్రహణ|grahan/.test(m))
            return "గ్రహణాల గురించి అడుగు<br>" + eq.map((_, i) => eprompt(i)).join(" ");
        }
      }

      const library = [
        [
          "How old is the universe?",
          "విశ్వం వయసెంత?",
          "universe+age,old,vayasu,vayassu,వయ",
          "The universe is about 13.8 billion years old. Its expansion and ancient background light help scientists estimate this.",
          "విశ్వం వయసు సుమారు 1,380 కోట్ల సంవత్సరాలు. దాని విస్తరణ, తొలినాటి కాంతిని అధ్యయనం చేసి ఈ అంచనా వేశారు.",
        ],
        [
          "What was the Big Bang?",
          "బిగ్ బ్యాంగ్ అంటే ఏమిటి?",
          "big bang,bigbang,బిగ్,universe+start,begin,form,putt,పుట్ట,ఆరంభ,ప్రారంభ,origin",
          "The early universe was extremely hot and dense. Space expanded and cooled, allowing atoms and later stars to form. It was not an explosion at one point in empty space.",
          "తొలి విశ్వం అత్యంత వేడిగా, దట్టంగా ఉండేది. అంతరిక్షమే విస్తరించి చల్లబడటంతో మొదట పరమాణువులు, తర్వాత నక్షత్రాలు ఏర్పడ్డాయి.",
        ],
        [
          "What came before the Big Bang?",
          "బిగ్ బ్యాంగ్‌కు ముందు ఏముంది?",
          "before,mundu,ముందు+big bang,bigbang,బిగ్",
          "There is no confirmed answer. Observations tell us about a hot early phase, but cannot yet establish what preceded it.",
          "దీనికి నిర్ధారిత సమాధానం లేదు. తొలినాటి వేడి విశ్వం గురించి ఆధారాలున్నా, దానికి ముందు ఏముందో ఇంకా తెలియదు.",
        ],
        [
          "How big is the observable universe?",
          "కనిపించే విశ్వం ఎంత పెద్దది?",
          "universe+big,size,wide,diameter,large,pedda,పెద్ద,పరిమాణ,వ్యాస",
          "The observable universe spans roughly 93 billion light-years today. Space expanded while the light was travelling. The full extent is unknown.",
          "మనం పరిశీలించగల విశ్వం ప్రస్తుత వ్యాసం సుమారు 9,300 కోట్ల కాంతి సంవత్సరాలు. కాంతి ప్రయాణిస్తున్నంతలో అంతరిక్షం కూడా విస్తరించింది. మొత్తం విశ్వం పరిమాణం తెలియదు.",
        ],
        [
          "Does the universe have a centre?",
          "విశ్వానికి కేంద్రం ఉందా?",
          "universe+center,centre,మధ్య,కేంద్ర",
          "No special centre of expansion has been found. Each observer sees their own observable region centred on them.",
          "విశ్వ విస్తరణకు ప్రత్యేక కేంద్రం ఉన్నట్లు ఆధారాలు లేవు. ప్రతి పరిశీలకుడికీ తాను చూడగల ప్రాంతంలో తానే మధ్యలో ఉన్నట్టు అనిపిస్తుంది.",
        ],
        [
          "Is the universe infinite?",
          "విశ్వానికి చివర ఉందా?",
          "universe+end,edge,infinite,limit,outside,చివర,అంతం,అనంత,బయట",
          "We do not know whether the entire universe is infinite. The limit of our view is a horizon for light, not a known wall.",
          "మొత్తం విశ్వం అనంతమా అనేది తెలియదు. మనకు కనిపించే హద్దు కాంతి చేరగలిగిన దూరాన్ని సూచిస్తుంది. అక్కడ గోడ ఉందని అర్థం కాదు.",
        ],
        [
          "How do we know space expands?",
          "విశ్వం విస్తరిస్తోందని ఎలా తెలుసు?",
          "redshift,రెడ్‌షిఫ్ట్,expand,expansion,విస్తరి",
          "Light from most distant galaxies is stretched to longer wavelengths. This cosmic redshift generally increases with distance.",
          "దూర గెలాక్సీల నుంచి వచ్చే కాంతి తరంగదైర్ఘ్యం పెరుగుతుంది. సాధారణంగా దూరం పెరిగే కొద్దీ ఈ రెడ్‌షిఫ్ట్ ఎక్కువవుతుంది.",
        ],
        [
          "What is dark matter?",
          "డార్క్ మ్యాటర్ అంటే ఏమిటి?",
          "dark matter,డార్క్ మ్యాటర్,కృష్ణ పదార్థ",
          "We infer invisible matter from its gravity, for example from galaxy rotation and bent light. Its composition is still unknown.",
          "గెలాక్సీల భ్రమణం, కాంతి వంగే తీరును బట్టి కనిపించని పదార్థం గురుత్వ ప్రభావాన్ని గుర్తిస్తాం. అది దేనితో తయారైందో తెలియదు.",
        ],
        [
          "What is dark energy?",
          "డార్క్ ఎనర్జీ అంటే ఏమిటి?",
          "dark energy,డార్క్ ఎనర్జీ,చీకటి శక్తి",
          "Dark energy is the name given to the unknown cause of the accelerating expansion of the universe.",
          "విశ్వ విస్తరణ వేగం పెరగడానికి కారణమవుతున్న తెలియని అంశానికి డార్క్ ఎనర్జీ అని పేరు.",
        ],
        [
          "What is the CMB?",
          "తొలి విశ్వపు కాంతి అంటే ఏమిటి?",
          "cmb,microwave background,తొలి విశ్వపు",
          "The cosmic microwave background is ancient light released when the universe became transparent about 380,000 years after the Big Bang.",
          "బిగ్ బ్యాంగ్ తర్వాత సుమారు 3.8 లక్షల సంవత్సరాలకు కాంతి స్వేచ్ఛగా ప్రయాణించడం మొదలైంది. ఆ కాంతి ఇప్పుడు మైక్రోవేవ్‌లుగా కనిపిస్తుంది.",
        ],
        [
          "What is a light-year?",
          "కాంతి సంవత్సరం అంటే ఏమిటి?",
          "light year,lightyear,కాంతి సంవత్సర",
          "A light-year is distance, about 9.46 trillion km. A star ten light-years away appears as it was ten years ago.",
          "కాంతి సంవత్సరం దూరాన్ని కొలుస్తుంది. అది సుమారు 9.46 లక్షల కోట్ల కి.మీ. పది కాంతి సంవత్సరాల దూరంలోని నక్షత్రం పదేళ్ల క్రితం ఎలా ఉండేదో ఇప్పుడు చూస్తాం.",
        ],
        [
          "What is the universe?",
          "విశ్వం అంటే ఏమిటి?",
          "universe",
          "The universe includes space, time, matter and energy. Earth is in the Solar System, which is part of the Milky Way, one galaxy among many.",
          "స్థలం, కాలం, పదార్థం, శక్తి అన్నీ కలిపి విశ్వం. భూమి సౌర కుటుంబంలో ఉంది. మన సౌర కుటుంబం పాలపుంతలో ఒక చిన్న భాగం. ఇలాంటి గెలాక్సీలు ఎన్నో ఉన్నాయి.",
        ],
        [
          "What is a galaxy?",
          "గెలాక్సీ అంటే ఏమిటి?",
          "galaxy,galaxies,గెలాక్సీ,నక్షత్ర మండల",
          "A galaxy is a vast system of stars, gas, dust and dark matter held together by gravity. Galaxies can be spiral, elliptical or irregular.",
          "గురుత్వంతో కలిసి ఉండే నక్షత్రాలు, వాయువు, ధూళి, డార్క్ మ్యాటర్ సమూహాన్ని గెలాక్సీ అంటారు. ఇవి సర్పిలం, దీర్ఘవృత్తం వంటి ఆకారాల్లో ఉంటాయి.",
        ],
        [
          "Which galaxy do we live in?",
          "మన గెలాక్సీ పేరు ఏమిటి?",
          "milky way,పాలపుంత,paalapuntha,our galaxy,which galaxy,మన గెలాక్సీ,mana galaxy",
          "Our Solar System lies in the Orion Spur of the Milky Way, a barred spiral galaxy. We see it as a band because we are inside its disk.",
          "మన సౌర కుటుంబం పాలపుంతలోని ఓరియన్ ప్రాంతంలో ఉంది. మనం దీని లోపలే ఉండటంతో ఆకాశంలో కాంతి పట్టీలా కనిపిస్తుంది.",
          "23",
        ],
        [
          "How many galaxies are there?",
          "గెలాక్సీలు ఎన్ని?",
          "galax,గెలాక్సీ+how many,number,enni,ఎన్ని",
          "There are at least hundreds of billions in the observable universe. The exact number is uncertain because many are extremely faint.",
          "కనిపించే విశ్వంలో కనీసం వందల బిలియన్ల గెలాక్సీలు ఉన్నాయి. చాలా గెలాక్సీలు మసకగా ఉండటం వల్ల ఖచ్చితమైన సంఖ్య తెలియదు.",
        ],
        [
          "What is a black hole?",
          "బ్లాక్ హోల్ అంటే ఏమిటి?",
          "black hole,blackhole,కృష్ణ బిల,బ్లాక్ హోల్",
          "A black hole has a boundary called the event horizon. Once light crosses it inward, it cannot escape. Nearby stars can still orbit outside it.",
          "బ్లాక్ హోల్ చుట్టూ ఈవెంట్ హొరైజన్ అనే సరిహద్దు ఉంటుంది. దాన్ని దాటి లోపలికి వెళ్లిన కాంతి కూడా బయటకు రాలేదు. బయట నక్షత్రాలు దాని చుట్టూ తిరగగలవు.",
        ],
        [
          "Can the Sun become a black hole?",
          "సూర్యుడు బ్లాక్ హోల్ అవుతాడా?",
          "sun+black hole,blackhole,బ్లాక్ హోల్,కృష్ణ బిల",
          "No. The Sun lacks enough mass. It will swell into a red giant, shed its outer layers and leave a white dwarf.",
          "కాదు. సూర్యుడికి అంత ద్రవ్యరాశి లేదు. భవిష్యత్తులో ఎర్ర దిగ్గజంగా మారి, బయటి పొరలను కోల్పోయి తెల్ల మరుగుజ్జుగా మిగులుతాడు.",
          "0",
        ],
        [
          "What is a nebula?",
          "నెబ్యులా అంటే ఏమిటి?",
          "nebula,నెబ్యులా",
          "A nebula is a cloud of gas and dust. Some form new stars, while others contain material expelled by dying stars.",
          "అంతరిక్షంలోని వాయువు, ధూళి మేఘాన్ని నెబ్యులా అంటారు. కొన్నింటిలో నక్షత్రాలు పుడతాయి. మరికొన్ని నక్షత్రాలు విడిచిన పదార్థంతో ఏర్పడతాయి.",
        ],
        [
          "How are stars born?",
          "నక్షత్రాలు ఎలా పుడతాయి?",
          "star+born,birth,form,putt,పుడ,పుట్ట,ఏర్ప",
          "Gravity draws gas together in a cold cloud. The centre heats up until hydrogen fusion can power a new star.",
          "చల్లని వాయు మేఘంలో గురుత్వం వాయువును దగ్గరకు లాగుతుంది. మధ్యలో వేడి పెరిగి హైడ్రోజన్ సంలీనం మొదలైతే కొత్త నక్షత్రం వెలుగుతుంది.",
        ],
        [
          "Why do stars twinkle?",
          "నక్షత్రాలు ఎందుకు మిణుకుమంటాయి?",
          "twinkl,blink,మెరుస్,మిణుకు,merust",
          "Moving layers of air bend starlight differently from moment to moment. Above the atmosphere this familiar flicker largely disappears.",
          "కదిలే గాలి పొరలు నక్షత్ర కాంతిని క్షణక్షణం వేర్వేరుగా వంచుతాయి. అందుకే భూమి నుంచి చూస్తే నక్షత్రాలు మిణుకుమంటాయి.",
          "21",
        ],
        [
          "What is a supernova?",
          "సూపర్‌నోవా అంటే ఏమిటి?",
          "supernova,సూపర్‌నోవా,సూపర్ నోవా",
          "A supernova is a stellar explosion. It can happen when a massive star’s core collapses or when a white dwarf undergoes runaway fusion.",
          "నక్షత్రంలో జరిగే భారీ పేలుడే సూపర్‌నోవా. భారీ నక్షత్రం కేంద్రం కూలినప్పుడు లేదా తెల్ల మరుగుజ్జులో అదుపు తప్పిన సంలీనం వల్ల ఇది జరగవచ్చు.",
        ],
        [
          "What is a neutron star?",
          "న్యూట్రాన్ నక్షత్రం అంటే ఏమిటి?",
          "neutron star,న్యూట్రాన్",
          "A neutron star is an extremely dense remnant of a massive star. More mass than our Sun can fit in a sphere about the size of a city.",
          "భారీ నక్షత్రం కూలినప్పుడు మిగిలే అత్యంత సాంద్రమైన కేంద్రం. ఒక నగరం అంత పరిమాణంలో సూర్యుడి కంటే ఎక్కువ ద్రవ్యరాశి ఉండవచ్చు.",
        ],
        [
          "Which star is nearest to Earth?",
          "భూమికి దగ్గరి నక్షత్రం ఏది?",
          "star+nearest,closest,దగ్గర,సమీప,daggar",
          "The Sun is our nearest star. Beyond the Sun the closest is Proxima Centauri, about 4.25 light-years away.",
          "భూమికి దగ్గరి నక్షత్రం సూర్యుడు. సూర్యుడి తర్వాత ప్రాక్సిమా సెంటారీ సుమారు 4.25 కాంతి సంవత్సరాల దూరంలో ఉంది.",
          "22",
        ],
        [
          "Why are stars different colours?",
          "నక్షత్రాల రంగులు ఎందుకు వేరు?",
          "star+color,colour,రంగు,rangu",
          "Surface temperature affects colour. Blue stars are generally hotter at the surface than red stars.",
          "ఉపరితల ఉష్ణోగ్రతను బట్టి రంగు మారుతుంది. సాధారణంగా నీలి నక్షత్రాల ఉపరితలం ఎర్ర నక్షత్రాల కంటే వేడిగా ఉంటుంది.",
          "21",
        ],
        [
          "How does the Sun shine?",
          "సూర్యుడికి శక్తి ఎలా వస్తుంది?",
          "sun+shine,hot,energy,burn,fire,fusion,మంట,శక్తి,వేడి,వెలు",
          "In the core, hydrogen nuclei fuse to form helium and release energy. Sunlight comes from this nuclear process, not ordinary combustion.",
          "సూర్యుడి కేంద్రంలో హైడ్రోజన్ కేంద్రకాలు కలిసి హీలియంగా మారి శక్తిని విడుదల చేస్తాయి. దీన్ని కేంద్రక సంలీనం అంటారు.",
          "0",
        ],
        [
          "How old is the Sun?",
          "సూర్యుడి వయసెంత?",
          "sun+age,old,vayasu,వయ",
          "The Sun formed about 4.6 billion years ago from a collapsing cloud of gas and dust.",
          "సుమారు 460 కోట్ల సంవత్సరాల క్రితం వాయువు, ధూళి మేఘం కుంచించుకుపోవడంతో సూర్యుడు ఏర్పడ్డాడు.",
          "0",
        ],
        [
          "How far is Earth from the Sun?",
          "భూమి నుంచి సూర్యుడి దూరం ఎంత?",
          "sun+earth+distance,far,dooram,duram,దూర,light time",
          "The average distance is about 150 million km, called one astronomical unit. Sunlight takes about 8 minutes 20 seconds to reach Earth.",
          "సగటు దూరం సుమారు 15 కోట్ల కి.మీ. దీన్ని ఒక ఖగోళ ప్రమాణం అంటారు. సూర్యకాంతి భూమికి చేరడానికి సుమారు 8 నిమిషాల 20 సెకన్లు పడుతుంది.",
          "3",
        ],
        [
          "What is an exoplanet?",
          "ఎక్సోప్లానెట్ అంటే ఏమిటి?",
          "exoplanet,exo planet,ఎక్సోప్లానెట్",
          "An exoplanet is a planet outside our Solar System. A tiny repeated dip in a star’s light can reveal one passing in front of it.",
          "మన సౌర కుటుంబం బయట ఉన్న గ్రహం. నక్షత్రం ముందు గ్రహం దాటినప్పుడు కాంతి క్రమంగా తగ్గి మళ్లీ పెరగడాన్ని గమనించి గుర్తించవచ్చు.",
        ],
        [
          "How many planets are in the Solar System?",
          "సౌర కుటుంబంలో ఎన్ని గ్రహాలున్నాయి?",
          "planet+how many,enni,ఎన్ని,number",
          "Eight planets orbit the Sun. In order they are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. There is no known exact planet count for the whole universe.",
          "సూర్యుడి చుట్టూ ఎనిమిది గ్రహాలు తిరుగుతాయి. వరుసగా బుధుడు, శుక్రుడు, భూమి, అంగారకుడు, బృహస్పతి, శని, యురేనస్, నెప్ట్యూన్. విశ్వంలోని మొత్తం గ్రహాల సంఖ్య తెలియదు.",
        ],
        [
          "Why is Pluto a dwarf planet?",
          "ప్లూటో ఎందుకు మరుగుజ్జు గ్రహం?",
          "pluto,ప్లూటో",
          "Pluto orbits the Sun and is nearly round, but shares its orbital neighbourhood with many other objects. It is classified as a dwarf planet.",
          "ప్లూటో సూర్యుడి చుట్టూ తిరుగుతుంది. దాదాపు గుండ్రంగా ఉంటుంది. దాని కక్ష్య పరిసరాల్లో ఇతర వస్తువులపై గురుత్వ ఆధిపత్యం సాధించలేదు. అందుకే మరుగుజ్జు గ్రహం.",
        ],
        [
          "Which planet is hottest?",
          "అత్యంత వేడి గ్రహం ఏది?",
          "planet+hottest,hot planet,వేడి,vedi",
          "Venus is hottest because its thick carbon dioxide atmosphere traps heat. Mercury is closer to the Sun but has almost no atmosphere.",
          "శుక్రుడి దట్టమైన కార్బన్ డయాక్సైడ్ వాతావరణం వేడిని బంధిస్తుంది. అందుకే సూర్యుడికి బుధుడు దగ్గరగా ఉన్నా శుక్రుడే అత్యంత వేడి గ్రహం.",
          "2",
        ],
        [
          "Which is the largest planet?",
          "అతి పెద్ద గ్రహం ఏది?",
          "planet+biggest,largest,pedda,పెద్ద",
          "Jupiter is the largest planet in our Solar System. Its diameter is about eleven times Earth’s.",
          "మన సౌర కుటుంబంలో బృహస్పతి అతి పెద్ద గ్రహం. దీని వ్యాసం భూమి వ్యాసానికి సుమారు 11 రెట్లు.",
          "5",
        ],
        [
          "Which planet is smallest?",
          "అతి చిన్న గ్రహం ఏది?",
          "planet+smallest,chinna,చిన్న",
          "Mercury is the smallest of the eight planets. It is only a little wider than Earth’s Moon.",
          "ఎనిమిది గ్రహాల్లో బుధుడు అతి చిన్నవాడు. దీని వ్యాసం మన చంద్రుడి వ్యాసం కంటే కొంచెం ఎక్కువ.",
          "1",
        ],
        [
          "What is gravity?",
          "గురుత్వాకర్షణ అంటే ఏమిటి?",
          "gravity,గురుత్వ",
          "Gravity is the attraction associated with mass. It pulls objects toward Earth and bends the Moon’s path into an orbit.",
          "ద్రవ్యరాశి ఉన్న వస్తువుల మధ్య ఆకర్షణను గురుత్వాకర్షణ అంటారు. ఇది వస్తువులను భూమి వైపు లాగుతుంది. చంద్రుడి మార్గాన్ని కక్ష్యగా వంచుతుంది.",
          "3",
        ],
        [
          "Why do planets orbit the Sun?",
          "గ్రహాలు సూర్యుడి చుట్టూ ఎందుకు తిరుగుతాయి?",
          "planet+orbit, revolve,తిరుగు,tirugu",
          "The Sun’s gravity bends each planet’s forward motion into a curved path. Without that pull the planet would travel roughly straight ahead.",
          "గ్రహం ముందుకు కదులుతుండగా సూర్యుడి గురుత్వం దాని మార్గాన్ని వంచుతుంది. ఆ రెండింటి కలయికతో కక్ష్య ఏర్పడుతుంది.",
          "0",
        ],
        [
          "How old is Earth?",
          "భూమి వయసు ఎంత?",
          "earth+age,old,vayas,వయ",
          "Earth formed about 4.54 billion years ago. Scientists estimate this using radioactive decay in ancient materials including meteorites.",
          "భూమి వయసు సుమారు 454 కోట్ల సంవత్సరాలు. ఉల్కా శకలాలు వంటి ప్రాచీన పదార్థాల్లో రేడియోధార్మిక క్షయాన్ని కొలిచి ఈ అంచనా వేశారు.",
          "3",
        ],
        [
          "What causes day and night?",
          "పగలు రాత్రి ఎలా ఏర్పడతాయి?",
          "day and night,day night,పగలు,pagalu",
          "Earth rotates. The side facing the Sun has day, while the other side has night. A solar day averages 24 hours.",
          "భూమి తన అక్షం చుట్టూ తిరుగుతుంది. సూర్యుడి వైపు ఉన్న భాగంలో పగలు, అవతల రాత్రి. సగటు సౌర దినం 24 గంటలు.",
          "3",
        ],
        [
          "Why do seasons change?",
          "రుతువులు ఎందుకు మారుతాయి?",
          "season,రుతు,ఋతు,ruthuvu",
          "Earth’s axis tilts about 23.5 degrees. During its orbit each hemisphere receives different day lengths and sunlight angles, producing seasons.",
          "భూమి అక్షం సుమారు 23.5 డిగ్రీలు వంగి ఉంది. అందువల్ల ఏడాది పొడవునా పగటి నిడివి, సూర్యకిరణాలు పడే కోణం మారి రుతువులు ఏర్పడతాయి.",
          "3",
        ],
        [
          "Why is the sky blue?",
          "ఆకాశం నీలంగా ఎందుకు కనిపిస్తుంది?",
          "sky,ఆకాశం,aakasam+blue,నీల",
          "Air molecules scatter short blue wavelengths more strongly than red ones. Scattered blue light reaches us from all over the daytime sky.",
          "గాలి అణువులు ఎరుపు కంటే నీలి కాంతిని ఎక్కువగా వెదజల్లుతాయి. పగలు అన్ని దిశల నుంచీ ఆ నీలి కాంతి మనకు చేరుతుంది.",
          "3",
        ],
        [
          "How far away is the Moon?",
          "చంద్రుడు ఎంత దూరంలో ఉన్నాడు?",
          "moon+far,distance,dooram,duram,దూర",
          "The Moon is about 384,400 km from Earth on average. Its elliptical orbit makes the distance change.",
          "భూమి నుంచి చంద్రుడి సగటు దూరం 3,84,400 కి.మీ. దీర్ఘవృత్తాకార కక్ష్య వల్ల దూరం మారుతుంది.",
          "9",
        ],
        [
          "Why does the Moon shine?",
          "చంద్రుడు ఎందుకు వెలుగుతాడు?",
          "moon+shine,glow,వెలు,ప్రకాశ,bright",
          "The Moon reflects sunlight. Its lit half faces the Sun and we see different portions of that half during a month.",
          "చంద్రుడు సూర్యకాంతిని ప్రతిఫలిస్తాడు. సూర్యుడివైపు ఉండే వెలిగిన సగభాగంలో మనకు కనిపించే వాటా మారుతుంది.",
          "9",
        ],
        [
          "What causes tides?",
          "సముద్రంలో ఆటుపోట్లు ఎలా వస్తాయి?",
          "tides,ఆటుపోటు,ఆటుపోట్లు",
          "Differences in the Moon’s gravitational pull across Earth drive much of the tide. The Sun also contributes.",
          "భూమి వివిధ భాగాలపై చంద్రుడి గురుత్వ ఆకర్షణలో తేడాలు సముద్రపు ఆటుపోట్లకు ప్రధాన కారణం. సూర్యుడి ప్రభావం కూడా ఉంటుంది.",
          "9",
        ],
        [
          "What is a comet?",
          "తోకచుక్క అంటే ఏమిటి?",
          "comet,తోకచుక్క,తోక చుక్క,thoka chukka,toka chukka",
          "A comet contains ice, dust and rock. Near the Sun its ice releases gas and dust. The ion tail points away from the Sun.",
          "తోకచుక్కలో మంచు, ధూళి, రాయి ఉంటాయి. సూర్యుడికి దగ్గరగా వచ్చినప్పుడు వాయువు, ధూళి విడుదలవుతాయి. అయాన్ల తోక సూర్యుడికి వ్యతిరేక దిశలో ఉంటుంది.",
        ],
        [
          "What is a shooting star?",
          "ఉల్క అంటే ఏమిటి?",
          "shooting star,meteor,ఉల్క",
          "A meteor is the streak of light from a small space object entering the atmosphere. A piece that reaches the ground is a meteorite.",
          "చిన్న అంతరిక్ష శకలం వాతావరణంలోకి ప్రవేశించినప్పుడు కనిపించే కాంతి రేఖ ఉల్క. నేలను చేరిన భాగం ఉల్కా శిల.",
        ],
        [
          "What is an asteroid?",
          "గ్రహశకలం అంటే ఏమిటి?",
          "asteroid,గ్రహశకల",
          "An asteroid is a small rocky or metallic body orbiting the Sun. Many lie between Mars and Jupiter.",
          "సూర్యుడి చుట్టూ తిరిగే చిన్న రాతి లేదా లోహపు వస్తువు. అనేక గ్రహశకలాలు అంగారకుడు, బృహస్పతి మధ్య ఉన్నాయి.",
        ],
        [
          "Why do astronauts float?",
          "వ్యోమగాములు ఎందుకు తేలుతారు?",
          "astronaut,వ్యోమగామ+float,weightless,తేల",
          "The spacecraft and its crew fall around Earth together. With no floor pushing up on them, astronauts feel weightless even though gravity acts.",
          "వ్యోమనౌక, వ్యోమగాములు కలిసి భూమి చుట్టూ స్వేచ్ఛగా పడుతుంటారు. కింద నుంచి నేల నెట్టే బలం లేకపోవడంతో గురుత్వం ఉన్నా బరువులేనట్లు అనిపిస్తుంది.",
        ],
        [
          "Can sound travel in space?",
          "అంతరిక్షంలో శబ్దం వినిపిస్తుందా?",
          "sound,శబ్ద",
          "Sound needs matter to carry vibrations. In a vacuum sound cannot travel, but radio waves can.",
          "శబ్ద తరంగాలకు పదార్థం అవసరం. శూన్యంలో శబ్దం ప్రయాణించదు. రేడియో తరంగాలు ప్రయాణిస్తాయి.",
        ],
        [
          "Is there life beyond Earth?",
          "భూమి బయట జీవం ఉందా?",
          "alien,extraterrestrial,life beyond,life on mars,జీవం,గ్రహాంతర",
          "No life beyond Earth has been confirmed. Finding water or organic molecules alone does not establish life.",
          "భూమి బయట జీవం ఉన్నట్లు ఇంకా నిర్ధారణ కాలేదు. నీరు లేదా సేంద్రియ అణువులు కనిపించినంత మాత్రాన జీవం ఉందని రుజువు కాదు.",
        ],
        [
          "What is a star?",
          "నక్షత్రం అంటే ఏమిటి?",
          "what is a star,star ante,నక్షత్రం అంటే",
          "A star is a massive ball of hot plasma held together by gravity. During its main life it makes energy by fusing hydrogen.",
          "నక్షత్రం గురుత్వంతో కలిసి ఉండే వేడి ప్లాస్మా గోళం. జీవితంలో ప్రధాన దశలో హైడ్రోజన్ సంలీనంతో శక్తిని విడుదల చేస్తుంది.",
          "0",
        ],
        [
          "What is a planet?",
          "గ్రహం అంటే ఏమిటి?",
          "what is a planet,planet ante,గ్రహం అంటే",
          "In our Solar System a planet orbits the Sun, is nearly round under its own gravity and gravitationally dominates its orbital neighbourhood.",
          "మన సౌర కుటుంబంలో గ్రహం సూర్యుని చుట్టూ తిరుగుతుంది. తన గురుత్వంతో దాదాపు గుండ్రంగా ఉండి, కక్ష్య పరిసరాల్లో గురుత్వ ఆధిపత్యం కలిగి ఉంటుంది.",
          "3",
        ],
      ];
      const tags = ["Origins", "Galaxies", "Stars", "Planets", "Earth & Moon", "Space"];
      const ranges = [0, 12, 17, 27, 35, 42, 50];
      const norm = (t) =>
        t
          .normalize("NFC")
          .toLowerCase()
          .replace(/[^\\p{L}\\p{M}\\d]+/gu, " ")
          .trim();
      function isTe(s) {
        return /[ఀ-౿]|\\b(enti|ela|enduku|endhuku|ante|vayasu|entha|enni|cheppu|gurinchi|pedda|chinna|bhoomi|bhumi|suryudu|chandrudu|vishwam|vishvam|grahalu|graham|daggara|thoka|dooram|merustayi|merustai)\\b/.test(
          s,
        );
      }
      function menu(te, section = -1) {
        if (section === -1)
          return (
            (te ? "విషయం ఎంచుకోండి" : "Choose a topic") +
            "<br>" +
            tags
              .map(
                (a, i) => '<button class="explore" data-cat="' + i + '">' + a + "</button>",
              )
              .join(" ") +
            '<br><button class="explore" data-cat="6">Eclipses</button>'
          );
        if (section === 6) return eq.map((_, i) => eprompt(i)).join(" ");
        return library
          .slice(ranges[section], ranges[section + 1])
          .map(
            (a, i) =>
              '<button class="explore" data-study="' +
              (ranges[section] + i) +
              '">' +
              a[te ? 1 : 0] +
              "</button>",
          )
          .join("<br>");
      }
      function explain(i, te) {
        const a = library[i],
          j = a[5],
          k = ranges.findIndex((x) => x > i) - 1;
        const topic = [
          "universe/overview/",
          "universe/galaxies/",
          "universe/stars/",
          "solar-system/facts/",
          "earth/",
          "solar-system/facts/",
        ][k];
        const ref = [15, 16].includes(i)
          ? "universe/black-holes/"
          : i === 27
            ? "exoplanets/facts/"
            : i === 8
              ? "dark-energy/"
              : topic;
        return (
          "<strong>" +
          a[te ? 1 : 0] +
          "</strong><br>" +
          a[te ? 4 : 3] +
          "<br>" +
          (j
            ? '<button class="explore" data-explore="' +
              j +
              '">3D · ' +
              atlas.rows[j][0] +
              "</button> "
            : "") +
          '<button class="explore" data-study="' +
          i +
          '" data-lang="' +
          (te ? "en" : "te") +
          '">' +
          (te ? "English" : "తెలుగు") +
          '</button> <button class="explore" data-cat="' +
          k +
          '">More</button> <a style="color:inherit" target="_blank" rel="noopener" href="https://science.nasa.gov/' +
          ref +
          '">NASA ↗</a>'
        );
      }
      let lastTopic = -1;
      function study(text) {
        const s = norm(text),
          te = isTe(s);
        if (
          /^(topics|questions|menu|ప్రశ్నలు|all questions|universe questions|universe q a)$/.test(
            s,
          )
        )
          return menu(te);
        let id = library.findIndex((a) => norm(a[0]) === s || norm(a[1]) === s);
        if (id >= 0) {
          lastTopic = id;
          return explain(id, te);
        }
        if (
          lastTopic >= 0 &&
          /^(english|telugu|తెలుగు|తెలుగులో|in english|in telugu|telugu lo cheppu)$/.test(s)
        )
          return explain(lastTopic, !s.includes("english"));
        lastTopic = -1;
        if (/eclip|గ్రహణ|grahan|blood moon|moon.*red|red moon|చంద్ర.*ఎర్ర/.test(s))
          return "";
        let v = s;
        for (const [rx, word] of [
          [
            /విశ్వ|విశ్వం|విశ్వము|విశ్వపు|విశ్వానికి|విశ్వంలో|బ్రహ్మాండ|vishw|vishv|univers/,
            "universe",
          ],
          [/సూర్య|sury|soory/, "sun"],
          [/చంద్ర|chandru/, "moon"],
          [/భూమ|bhoomi|bhumi/, "earth"],
          [/నక్షత్ర|nakshatr/, "star"],
          [/గ్రహం|గ్రహాల|graha/, "planet"],
        ])
          if (rx.test(s)) v += " " + word;
        let score = 0;
        for (const [index, row] of library.entries()) {
          const groups = row[2].split("+");
          let rank = 0;
          for (const g of groups) {
            const match = g
              .split(",")
              .map((x) => x.trim())
              .filter((x) =>
                /[ఀ-౿]/.test(x) ||
                [
                  "galax",
                  "merust",
                  "vayas",
                  "putt",
                  "twinkl",
                  "expand",
                  "tirugu",
                  "daggar",
                ].includes(x)
                  ? v.includes(x)
                  : (" " + v + " ").includes(" " + x + " ") ||
                    (" " + v + " ").includes(" " + x + "s "),
              )
              .sort((a, b) => b.length - a.length)[0];
            if (!match) {
              rank = 0;
              break;
            }
            rank += 20 + match.length;
          }
          if (rank > score) {
            score = rank;
            id = index;
          }
        }
        if (id < 0) return "";
        if (
          [11, 12, 15].includes(id) &&
          /how many|how much|why|when|ఎన్ని|ఎందుకు|ఎప్పుడు|enni|enduku/.test(s)
        )
          return menu(te, id === 11 ? 0 : 1);
        lastTopic = id;
        return explain(id, te);
      }
      document.addEventListener("click", (ev) => {
        const b = ev.target.closest("button");
        if (!b) return;
        if (b.hasAttribute("data-cat"))
          addMessage(menu(false, +b.dataset.cat), "bot", false);
        if (b.hasAttribute("data-study")) {
          lastTopic = +b.dataset.study;
          addMessage(explain(lastTopic, b.dataset.lang === "te"), "bot", false);
        }
      });

      function getBotReply(text) {
        const studyReply = study(text);
        if (studyReply) return studyReply;
        const er = eclipseReply(text);
        if (er) return er;
        const msg = text
          .toLowerCase()
          .replace(/[?!.,]/g, " ")
          .trim();
        const tel = /[\\u0c00-\\u0c7f]|gurinchi|cheppu|enti|ela/.test(msg);
        const word = (s) => (" " + msg + " ").includes(" " + s + " ");
        const card = (i) =>
          '<br><button class="explore" data-explore="' +
          i +
          '">3D · ' +
          atlas.rows[i][0] +
          " ↗</button>";
        if (/how many planets|solar system|సౌర కుటుంబం|ఎన్ని గ్రహాలు/.test(msg))
          return (
            (tel
              ? "సౌర కుటుంబంలో 8 గ్రహాలు ఉన్నాయి. "
              : "Our solar system has 8 planets. ") +
            atlas.rows
              .slice(1, 9)
              .map((a, j) => card(j + 1))
              .join("")
          );
        if (/largest planet|biggest planet|పెద్ద గ్రహం/.test(msg))
          return (
            (tel ? "బృహస్పతి అతి పెద్ద గ్రహం." : "Jupiter is the largest planet.") + card(5)
          );
        if (/hottest planet|వేడి గ్రహం/.test(msg))
          return (
            (tel
              ? "శుక్రుడి దట్టమైన వాతావరణం వేడిని బంధిస్తుంది."
              : "Venus traps heat in its dense atmosphere.") + card(2)
          );
        if (/black hole|కృష్ణ బిలం|బ్లాక్ హోల్/.test(msg))
          return tel
            ? "కృష్ణ బిలం సరిహద్దు దాటిన కాంతి కూడా బయటకు రాలేదు."
            : knowledgeBase[8].answer;
        if (/light.year|కాంతి సంవత్సరం/.test(msg))
          return tel
            ? "కాంతి ఒక సంవత్సరంలో ప్రయాణించే దూరాన్ని కాంతి సంవత్సరం అంటారు."
            : knowledgeBase[10].answer;
        if (/chandrayaan/.test(msg)) return knowledgeBase[4].answer;
        const aliases = [
          "suryudu",
          "budhudu",
          "shukrudu",
          "bhoomi",
          "angarakudu",
          "guru graham",
          "shani",
          "uranus",
          "neptune",
          "chandrudu",
        ];
        let i = atlas.rows.findIndex(
          (a, k) =>
            word(a[0].toLowerCase()) ||
            msg.includes(a[1]) ||
            (aliases[k] && word(aliases[k])),
        );
        if (i === -1 && word("sirius")) i = 21;
        if (i === -1 && word("proxima")) i = 22;
        if (i === -1 && /this object|this planet|దీని|దాని/.test(msg)) i = atlas.current();
        if (i === -1 && /moons|ఉపగ్రహాలు/.test(msg)) i = atlas.current();
        if (i >= 0) {
          const [en, te, fact, lesson] = atlas.rows[i];
          if (i > 0 && i <= 8 && /moons|satellites|ఉపగ్రహ/.test(msg)) {
            const ids = atlas.moons[i];
            return ids.length
              ? (tel ? "ఈ ప్రాజెక్టులో చూపించిన ఉపగ్రహాలు" : "Moons shown in this atlas") +
                  ids.map(card).join("")
              : (tel ? "ఈ గ్రహానికి సహజ ఉపగ్రహాలు లేవు." : "This planet has no moons.") +
                  card(i);
          }
          const enInfo = knowledgeBase.find((a) => a.keywords.includes(en.toLowerCase()));
          return (
            "<strong>" +
            en +
            " · " +
            te +
            "</strong><br>" +
            fact +
            "<br>" +
            (!tel && enInfo ? enInfo.answer : lesson) +
            card(i)
          );
        }
        const found = knowledgeBase.find((a) => a.keywords.some(word));
        return found
          ? found.answer
          : "నాకు తెలిసిన పాఠాల్లో ఈ ప్రశ్నకు సరైన సమాధానం దొరకలేదు. / No exact answer yet.<br>" +
              menu(tel);
      }
      function addMessage(content, sender, autoSpeak = false) {
        const chatBox = document.getElementById("chatBox");
        if (!chatBox) return;

        const row = document.createElement("div");
        row.className = \`msg-row \${sender}\`;

        if (sender === "bot") {
          const miniAvatar = document.createElement("div");
          miniAvatar.className = "bot-mini-avatar";
          miniAvatar.innerHTML = LOGOS[prefs.logo] || LOGOS.sun;
          row.appendChild(miniAvatar);
        }

        const bubble = document.createElement("div");
        bubble.className = \`message \${sender}\`;
        if (sender === "user") {
          bubble.textContent = content;
        } else {
          bubble.innerHTML = content;
        }

        row.appendChild(bubble);

        if (sender === "bot") {
          const speakBtn = document.createElement("button");
          speakBtn.type = "button";
          speakBtn.className = "speak-btn";
          speakBtn.setAttribute("aria-label", "Speak this message aloud");
          speakBtn.setAttribute("title", "Speak reply");
          speakBtn.innerHTML = \`
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        \`;
          speakBtn.addEventListener("click", () => speakText(content, speakBtn));
          row.appendChild(speakBtn);

          if (autoSpeak && !prefs.muted) {
            speakText(content, speakBtn);
          }
        }

        chatBox.appendChild(row);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      function showWelcomeMessage() {
        lastTopic = -1;
        stopSpeaking();
        const chatBox = document.getElementById("chatBox");
        if (!chatBox) return;
        chatBox.innerHTML = "";
        addMessage(
          "Hi! I am <strong>Budugu</strong> &#127775; నువ్వు చూస్తున్న గ్రహం గురించి తెలుసుకోవడానికి పైన ఉన్న బటన్ నొక్కు. <br><button class=explore data-qa=0>Solar eclipse</button> <button class=explore data-qa=1>Lunar eclipse</button>",
          "bot",
          false,
        );
      }

      function sendMessage() {
        const input = document.getElementById("userInput");
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, "user");
        input.value = "";
        input.focus();

        setTimeout(() => {
          addMessage(getBotReply(text), "bot", true);
        }, 280);
      }

      function toggleDrawer(isOpen) {
        const drawer = document.getElementById("settingsDrawer");
        const backdrop = document.getElementById("drawerBackdrop");
        if (!drawer || !backdrop) return;
        drawer.classList.toggle("open", isOpen);
        backdrop.classList.toggle("open", isOpen);
        drawer.setAttribute("aria-hidden", String(!isOpen));
      }

      function initBudugu() {
        loadPrefs();
        createStarfield(75);

        // Populate logo previews inside the Settings drawer
        document.querySelectorAll("[data-logo-preview]").forEach((el) => {
          const key = el.getAttribute("data-logo-preview");
          el.innerHTML = LOGOS[key] || "";
        });

        applyPrefs();
        showWelcomeMessage();

        document
          .getElementById("openSettingsBtn")
          .addEventListener("click", () => toggleDrawer(true));
        document
          .getElementById("closeSettingsBtn")
          .addEventListener("click", () => toggleDrawer(false));
        document
          .getElementById("drawerBackdrop")
          .addEventListener("click", () => toggleDrawer(false));

        document.getElementById("muteToggleBtn").addEventListener("click", () => {
          prefs.muted = !prefs.muted;
          if (prefs.muted) {
            stopSpeaking();
          }
          applyPrefs();
          savePrefs();
        });

        document
          .getElementById("clearInputBtn")
          .addEventListener("click", showWelcomeMessage);

        document.getElementById("sendBtn").addEventListener("click", sendMessage);
        document.getElementById("userInput").addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
          }
        });

        document.querySelectorAll(".chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            const input = document.getElementById("userInput");
            input.value = chip.dataset.question || chip.textContent;
            sendMessage();
          });
        });

        document.querySelectorAll(".theme-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            prefs.theme = btn.dataset.theme;
            applyPrefs();
            savePrefs();
          });
        });

        document.querySelectorAll(".logo-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            prefs.logo = btn.dataset.logo;
            applyPrefs();
            savePrefs();
          });
        });

        document.querySelectorAll(".seg-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            prefs.fontSize = btn.dataset.font;
            applyPrefs();
            savePrefs();
          });
        });

        document.getElementById("starfieldToggle").addEventListener("change", (e) => {
          prefs.starfield = e.target.checked;
          applyPrefs();
          savePrefs();
        });

        document.getElementById("clearChatBtn").addEventListener("click", () => {
          showWelcomeMessage();
          toggleDrawer(false);
        });
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initBudugu);
      } else {
        initBudugu();
      }
    </script>
  </body>
</html>
`;
}
