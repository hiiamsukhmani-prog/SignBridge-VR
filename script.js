import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';

const mount = document.getElementById('scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ab7b2);
scene.fog = new THREE.Fog(0x9ab7b2, 12, 28);

const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 100);
camera.position.set(7.8, 5.6, 9.8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.3, 0);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minDistance = 4;
controls.maxDistance = 17;

scene.add(new THREE.HemisphereLight(0xe9fffa, 0x526765, 2.1));
const key = new THREE.DirectionalLight(0xfff1dc, 2.7);
key.position.set(-4, 9, 6); key.castShadow = true; key.shadow.mapSize.set(2048,2048);
scene.add(key);
const fill = new THREE.PointLight(0x79d8c1, 32, 13); fill.position.set(4,4,-3); scene.add(fill);

const mat = (color, roughness=.75, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const floorMat=mat(0xd8e3df), wallMat=mat(0xeaf0eb), teal=mat(0x2e7771), dark=mat(0x183c3b), white=mat(0xf7faf7), wood=mat(0xb88f69), glass=new THREE.MeshStandardMaterial({color:0x9bd6d0,transparent:true,opacity:.28,roughness:.15});
function box(w,h,d,material,x,y,z,cast=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;scene.add(m);return m;}
box(13,.18,11,floorMat,0,-.12,0);
box(13,5,.18,wallMat,0,2.4,-5.4);
box(.18,5,11,wallMat,-6.5,2.4,0);
box(13,.16,.18,teal,0,4.85,-5.35,false);
box(.16,5,11,teal,6.5,2.4,0,false);
// Large window and frame
box(3.4,2.25,.09,glass,-2.5,2.9,-5.27,false);
for(const [x,y,w,h] of [[-4.25,2.9,.09,2.4],[-.75,2.9,.09,2.4],[-2.5,1.72,3.6,.08],[-2.5,4.08,3.6,.08]]) box(w,h,.13,white,x,y,-5.17,false);
// hospital bed
box(2.8,.18,1.35,teal,-.1,.82,-.1);
box(2.65,.18,1.2,white,-.1,1.0,-.1);
box(1.0,.22,1.0,white,-.85,1.15,-.1);
for(const x of [-1.25,1.05]) for(const z of [-.62,.42]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.75,12),dark);leg.position.set(x,.38,z);leg.castShadow=true;scene.add(leg);}
box(2.95,.12,.12,dark,-.1,1.28,-.78);box(2.95,.12,.12,dark,-.1,1.28,.58);
// bedside cabinet
box(.8,.85,.7,wood,2.15,.42,-.5);box(.84,.08,.74,white,2.15,.88,-.5);
box(.55,.03,.03,dark,2.15,.52,-.12,false);
// monitor stand and screen
box(.09,1.1,.09,dark,3.25,.55,-2.25);box(1.55,1.0,.12,dark,3.25,1.35,-2.25);
box(1.38,.82,.025,teal,3.25,1.35,-2.17,false);
box(.7,.035,.45,dark,3.25,.05,-2.25);
// wall poster
box(1.25,1.5,.08,white,4.9,2.8,-5.25,false);
box(.95,.12,.04,teal,4.9,3.25,-5.18,false);
box(.7,.07,.04,wood,4.9,2.95,-5.18,false);
box(.85,.07,.04,wood,4.9,2.7,-5.18,false);
box(.6,.07,.04,wood,4.9,2.45,-5.18,false);
// small plant
const pot=new THREE.Mesh(new THREE.CylinderGeometry(.2,.15,.38,20),wood);pot.position.set(4.7,.2,1.5);pot.castShadow=true;scene.add(pot);
for(let i=0;i<5;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),mat(0x4e8e68));leaf.scale.set(.55,1.8,.5);leaf.position.set(4.7+Math.sin(i*1.25)*.18,.55+i*.06,1.5+Math.cos(i*1.25)*.15);leaf.rotation.z=(i-2)*.25;scene.add(leaf);}
// simple stylised 3D avatar
const avatar=new THREE.Group();avatar.position.set(1.45,0,1.05);scene.add(avatar);
const skin=mat(0xc98f70), shirt=mat(0x317d75), pants=mat(0x334b58), hair=mat(0x263331);
function part(geometry,material,x,y,z,parent=avatar){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;}
part(new THREE.CylinderGeometry(.23,.28,.85,18),pants,0,.55,0);
part(new THREE.SphereGeometry(.36,24,20),shirt,0,1.25,0).scale.set(1,1.15,.7);
part(new THREE.SphereGeometry(.25,24,20),skin,0,1.92,0);
part(new THREE.SphereGeometry(.26,20,16),hair,0,2.05,-.035).scale.set(1,.62,1);
for(const x of [-.09,.09])part(new THREE.SphereGeometry(.025,10,8),dark,x,1.96,.22);
const armPivots=[];
for(const side of [-1,1]){const pivot=new THREE.Group();pivot.position.set(side*.32,1.5,0);avatar.add(pivot);part(new THREE.CylinderGeometry(.095,.12,.62,14),shirt,0,-.31,0,pivot);part(new THREE.SphereGeometry(.105,14,12),skin,0,-.66,.02,pivot);armPivots.push(pivot);}
part(new THREE.CylinderGeometry(.07,.09,.8,14),pants,-.13,.12,0).rotation.z=.08;
part(new THREE.CylinderGeometry(.07,.09,.8,14),pants,.13,.12,0).rotation.z=-.08;
// doctor stool
const stool=part(new THREE.CylinderGeometry(.48,.48,.12,24),teal,3.8,.72,.6);part(new THREE.CylinderGeometry(.07,.07,.7,16),dark,3.8,.32,.6);
for(let i=0;i<4;i++){const a=i*Math.PI/2;part(new THREE.BoxGeometry(.65,.07,.07),dark,3.8+Math.cos(a)*.25,.05,.6+Math.sin(a)*.25);}

renderer.xr.setReferenceSpaceType('local-floor');
document.body.appendChild(VRButton.createButton(renderer));
document.getElementById('enterVr').addEventListener('click',()=>{const b=document.querySelector('.VRButton');if(b)b.click();else alert('VR mode needs a compatible headset and browser. You can still explore the 3D room by dragging.');});
document.getElementById('resetView').addEventListener('click',()=>{camera.position.set(7.8,5.6,9.8);controls.target.set(0,1.3,0);controls.update();});
const phrase=document.getElementById('phrase');phrase.addEventListener('change',()=>{document.getElementById('output').textContent='“'+phrase.value+'”';});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{const t=clock.getElapsedTime();armPivots[0].rotation.z=Math.sin(t*1.5)*.13-.12;armPivots[1].rotation.z=-Math.sin(t*1.5)*.13+.12;if(!renderer.xr.isPresenting)controls.update();renderer.render(scene,camera);});
