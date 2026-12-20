"use client";
import {useEffect,useRef} from "react";
import * as THREE from "three";
import type {Delivery} from "@/types/cricket";
export default function Ground3D({deliveries}:{deliveries:Delivery[]}){
 const host=useRef<HTMLDivElement>(null);const latest=useRef<Delivery|null>(null);const rowsRef=useRef<Delivery[]>(deliveries);latest.current=deliveries[deliveries.length-1]||null;rowsRef.current=deliveries;
 useEffect(()=>{const el=host.current;if(!el)return;const scene=new THREE.Scene();scene.background=new THREE.Color("#0c151b");scene.fog=new THREE.Fog("#0c151b",105,190);
 const camera=new THREE.PerspectiveCamera(42,1,.1,300);camera.position.set(0,76,94);camera.lookAt(0,0,0);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;el.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xdceeff,0x17372b,2));const light=new THREE.DirectionalLight(0xffffff,2.2);light.position.set(-25,55,30);light.castShadow=true;scene.add(light);
 const grass=new THREE.Mesh(new THREE.CircleGeometry(50,96),new THREE.MeshStandardMaterial({color:"#1c6848",roughness:.95}));grass.rotation.x=-Math.PI/2;grass.receiveShadow=true;scene.add(grass);
 for(const radius of [18,31,43,49]){const ring=new THREE.Mesh(new THREE.RingGeometry(radius-.12,radius,96),new THREE.MeshBasicMaterial({color:"#b7d9c1",transparent:true,opacity:radius===49?.65:.24,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;scene.add(ring)}
 const pitch=new THREE.Mesh(new THREE.BoxGeometry(4.2,.22,20),new THREE.MeshStandardMaterial({color:"#c6ad7b"}));pitch.position.y=.14;pitch.receiveShadow=true;scene.add(pitch);
 const stumpsMat=new THREE.MeshStandardMaterial({color:"#f1e5c7"});[-1,0,1].forEach(x=>{const stump=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,2.4,8),stumpsMat);stump.position.set(x*.42,1.35,8);scene.add(stump)});
 const shotGroup=new THREE.Group();scene.add(shotGroup);const ball=new THREE.Mesh(new THREE.SphereGeometry(.8,16,16),new THREE.MeshStandardMaterial({color:"#d8f76d",emissive:"#526c19",emissiveIntensity:.5}));scene.add(ball);ball.visible=false;
 const resize=()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};const observer=new ResizeObserver(resize);observer.observe(el);resize();let frame=0;let animStart=0;let animKey="";
 const render=()=>{frame=requestAnimationFrame(render);const d=latest.current;if(d){const key=d.id;if(key!==animKey){animKey=key;animStart=performance.now();ball.visible=true}const tx=(d.x/1000-.5)*92,tz=(d.y/1000-.5)*92;const p=Math.min(1,(performance.now()-animStart)/850);const ease=1-Math.pow(1-p,3);ball.position.set(tx*ease,1.1+Math.sin(p*Math.PI)*12,tz*ease);}
 renderer.render(scene,camera)};render();
 return()=>{cancelAnimationFrame(frame);observer.disconnect();renderer.dispose();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}});renderer.domElement.remove()};},[]);
 useEffect(()=>{const el=host.current;if(!el)return;const sceneObjects=el.querySelector("canvas");if(!sceneObjects)return;},[deliveries.length]);
 return <div ref={host} className="h-[360px] w-full overflow-hidden rounded-xl border border-slate-700 md:h-[500px]"/>;
}
