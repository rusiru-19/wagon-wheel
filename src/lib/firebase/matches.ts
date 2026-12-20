import {addDoc,collection,doc,onSnapshot,orderBy,query,serverTimestamp,setDoc} from "firebase/firestore";
import {ensureFirebaseAuth,getDb} from "./client";
import type {Delivery,MatchState} from "@/types/cricket";
export async function saveMatch(match:MatchState){await ensureFirebaseAuth();const db=getDb();await setDoc(doc(db,"matches",match.id),{...match,updatedAt:serverTimestamp()},{merge:true})}
export async function saveDelivery(matchId:string,delivery:Omit<Delivery,"id">){await ensureFirebaseAuth();const db=getDb();await addDoc(collection(db,"matches",matchId,"deliveries"),{...delivery,createdAt:serverTimestamp()})}
export function watchMatch(id:string,cb:(v:MatchState|null)=>void){let stop=()=>{};let cancelled=false;ensureFirebaseAuth().then(()=>{if(!cancelled)stop=onSnapshot(doc(getDb(),"matches",id),s=>cb(s.exists()?({id:s.id,...s.data()} as MatchState):null))}).catch(console.error);return()=>{cancelled=true;stop()}}
export function watchDeliveries(id:string,cb:(v:Delivery[])=>void){let stop=()=>{};let cancelled=false;ensureFirebaseAuth().then(()=>{if(!cancelled)stop=onSnapshot(query(collection(getDb(),"matches",id,"deliveries"),orderBy("createdAt","asc")),s=>cb(s.docs.map(d=>({id:d.id,...d.data(),createdAt:Date.now()} as Delivery))))}).catch(console.error);return()=>{cancelled=true;stop()}}
