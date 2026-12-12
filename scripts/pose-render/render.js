import * as T from 'three';
import {Male} from './node_modules/mannequin-js/src/bodies/Male.js';
import {renderer,scene} from './node_modules/mannequin-js/src/scene.js';
renderer.setAnimationLoop(null);
renderer.setSize(900,600);
scene.clear();
scene.background=new T.Color(0xf6f4ed);
scene.add(new T.HemisphereLight(0xfff9f1,0x9995a9,1.52));
for(const [x,y,z,p] of [[-4,6,3,2.4],[4,3,-3,2.1]]){
 const light=new T.DirectionalLight(0xfff9f0,p);light.position.set(x,y,z);scene.add(light);
}
const m=new Male();
const base=m.posture;
const pigment=(n)=>new T.MeshStandardMaterial({color:n,roughness:.78,side:T.DoubleSide});
const ivory=pigment(0xe8d8bf),ink=pigment(0x292e39),red=pigment(0xd33720);
m.traverse(x=>{if(x.isMesh)x.material=ivory});
for(const key of ['pelvis','l_ankle','r_ankle','torso','l_leg','r_leg']){
 m[key].image.traverse(x=>{if(x.isMesh)x.material=key==='torso'?red:ink});
}
const V=T.Vector3;
const at=k=>m[k].getWorldPosition(new V());
const extra=new T.Group();scene.add(extra);
function pose(n,alt){
 const t=m.torso,h=m.head;
 function arm(s,r,b,d=8,w=0){const a=m[s+'_arm'];const sign=s==='l'?1:-1;a.rotation.set(...[d*sign,w*sign,r].map(v=>v*Math.PI/180),'ZXY');m[s+'_elbow'].bend=b}
 function leg(s,r,b,d=6,w=0,f=b-r){const a=m[s+'_leg'];const sign=s==='l'?1:-1;a.rotation.set(...[d*sign,w*sign,r].map(v=>v*Math.PI/180),'ZXY');m[s+'_knee'].bend=b;m[s+'_ankle'].bend=f}
 function arms(...v){arm('l',...v);arm('r',...v)}
 function legs(...v){leg('l',...v);leg('r',...v)}
 let yaw=0,crop=1;
 h.nod=0;t.bend=0;
 if([5,6].includes(n)){legs(90,90,4);arms(8,52,9);yaw=40}
 if([7,8,11,12,16,19,20,21,22,23].includes(n))crop=.59;
 if(n===7)yaw=142;
 if(n===11||n===12)yaw=65;
 if(n===13||n===14||n===15||n===17)yaw=57;
 if(n===21)yaw=152; if(n===16)yaw=-4;
 if(n===16)arm('r',0,4,85);
 if(n===10)arms(4,8,38);
 if(n===14){leg('r',28,30);leg('l',-12,45);arm('r',-26,65);arm('l',28,75)}
 if(n===15){legs(-5,8);arms(18,10,35)}
 if(n===18)yaw=27;
 if(n===19||n===20||n===23)crop=.42;
 if(!alt)switch(n){
 case 1:m.tilt=-7;t.tilt=-16;leg('l',0,0,9);leg('r',13,24,2);h.tilt=-8;break;
 case 2:m.tilt=7;t.tilt=23;h.tilt=10;arm('l',10,12,125);arm('r',4,12,18);leg('l',-3,5,7);leg('r',4,5,12);break;
 case 3:legs(0,2,24,15);arms(-8,22,20);t.bend=-6;h.nod=5;break;
 case 4:m.tilt=-13;t.tilt=-3;leg('l',15,26,-8);arm('r',-5,20,1);break;
 case 5:leg('l',124,122,15);arm('l',43,37,9);arm('r',-7,36,14);t.bend=8;break;
 case 6:t.bend=-24;leg('r',110,83,-33,-8);leg('l',88,84,3);arms(16,51,12);break;
 case 7:h.turn=-79;t.turn=-14;h.nod=8;break;
 case 8:m.turn=-45;h.turn=-45;break;
 case 9:arms(2,12,39);legs(0,0,16);break;
 case 10:arm('l',34,119,12,-64);arm('r',20,122,12,-65);t.bend=6;h.nod=9;break;
 case 11:t.bend=-13;h.nod=-29;arms(-19,6,14);break;
 case 12:t.bend=30;h.nod=-18;arms(16,24,11);break;
 case 13:leg('l',32,8);leg('r',-23,10,5,0,0);arm('r',23,28);arm('l',-39,14);break;
 case 14:t.bend=33;h.nod=-25;leg('l',73,88);leg('r',-38,74,5,0,0);arm('r',29,84);arm('l',-95,68);break;
 case 15:leg('l',84,78);leg('r',-20,97,10,0,-25);arm('r',131,18,22);arm('l',-46,16,27);h.nod=-12;break;
 case 16:arm('r',91,5,12);t.turn=12;break;
 case 17:legs(61,92,26,19);t.bend=22;h.nod=-14;arm('l',22,92,19);arm('r',-40,62);break;
 case 18:t.turn=49;h.turn=44;arm('l',-14,12,58);arm('r',32,36,49);break;
 case 19:h.turn=-52;break;
 case 20:arm('r',29,128,8,-19);h.tilt=9;h.nod=12;break;
 case 21:t.bend=10;arm('l',-34,76,4,-80);arm('r',-34,76,4,-80);break;
 case 22:arms(-14,91,42,-65);break;
 case 23:arm('l',65,125,29,-23);h.turn=8;break;
 case 24:arms(170,9,12);t.bend=-6;h.nod=-14;break;
 }
 return {yaw,crop};
}
window.renderPose=(n,alt)=>{
 extra.clear();m.posture=structuredClone(base);m.rotation.set(0,0,0);
 const {yaw,crop}=pose(n,alt);m.rotation.y=yaw*Math.PI/180;m.updateMatrixWorld(true);
 const box=new T.Box3().setFromObject(m,true), center=box.getCenter(new V());
 const size=crop===1?Math.max(1.99,box.max.y-box.min.y+.18):crop*2;
 center.y=box.max.y+.09-size/2;
 if(crop===1)center.y=box.min.y+size*.44;
 if(n===15)center.y-=alt?.02:.135;
 const solid=(w,h,d,x,y,z)=>{let o=new T.Mesh(new T.BoxGeometry(w,h,d),pigment(0xb5ada0));o.position.set(x,y,z);o.rotation.y=yaw*Math.PI/180;extra.add(o)};
 if(n===5||n===6){
 const hip=at('pelvis'),seat=at('r_leg').y-.075;
 solid(.51,.48,.42,hip.x+.035,seat-.24,hip.z+.03);
 if(n===6)solid(.5,.65,.06,hip.x-.29,seat+.23,hip.z-.22);
 }
 if(n===4)solid(.09,1.72,.4,(alt?.54:at('l_arm').x+.093),box.min.y+.86,0);
 if(n===18){
  const start=at('neck'),verts=[],idx=[];
  for(let i=0;i<=24;i++){
    const u=i/24;
    for(const side of [-1,1])verts.push(start.x-.09-(alt?.12:.92)*u,start.y-.04-(alt?.8:.15)*u+.055*Math.sin(7*u)+side*.059,start.z-.06-.18*Math.sin(4*u));
    const j=2*i;if(i)idx.push(j-2,j-1,j,j,j-1,j+1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
  extra.add(new T.Mesh(geo,red));
 }
 if(crop===1&&n!==5&&n!==6){
  const shadow=new T.Mesh(new T.SphereGeometry(1,48,12),pigment(0xddd7ca));
  shadow.scale.set(n===15?.33:.54,.006,.28);
  shadow.position.set(center.x,n===15?center.y-size*.44:box.min.y-.005,center.z);
  extra.add(shadow);
 }
 const cam=n===16?new T.PerspectiveCamera(46,1.5,.02,30):new T.OrthographicCamera(-size*.75,size*.75,size*.5,-size*.5,.01,30);
 cam.position.copy(center).add(new V(0,n===16?.12:.3,n===16?1.38:6));cam.lookAt(center);cam.updateMatrixWorld();
 const point=k=>{const p=at(k).project(cam);return [Math.round((p.x+1)*150),Math.round((1-p.y)*100)]};
 const line=(...keys)=>'M'+keys.map(point).join(' L');
 let guide=line('l_arm','r_arm')+line('l_leg','r_leg')+line('head','torso','pelvis');
 if([2,9,10,16,20,21,22,23,24].includes(n))guide+=line('l_wrist','l_elbow','l_arm')+line('r_wrist','r_elbow','r_arm');
 if([3,5,6,13,14,15,17].includes(n))guide+=line('l_ankle','l_knee','l_leg')+line('r_ankle','r_knee','r_leg');
 if(n===19)guide+=alt?'M140 42 H160':'M145 42 H55 M66 35 L55 42 L66 49';
 renderer.render(scene,cam);
 return {guide,src:renderer.domElement.toDataURL('image/webp',.89).split(',')[1]};
};
