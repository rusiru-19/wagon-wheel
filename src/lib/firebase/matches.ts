import { addDoc,collection,doc,onSnapshot,orderBy,query,serverTimestamp,setDoc } from "firebase/firestore";
import { getDb } from "./client";
import type { Delivery,MatchState } from "@/types/cricket";
export async function saveMatch(match:MatchState){const db=getDb();if(!db)throw new Error("Firebase is not configured. Copy .env.example to .env.local and add your Firebase values.");await setDoc(doc(db,"matches",match.id),{...match,updatedAt:serverTimestamp()},{merge:true})}
export async function saveDelivery(matchId:string,delivery:Omit<Delivery,"id">){const db=getDb();if(!db)throw new Error("Firebase is not configured.");await addDoc(collection(db,"matches",matchId,"deliveries"),{...delivery,createdAt:serverTimestamp()})}
export function watchMatch(id:string,cb:(v:MatchState|null)=>void){const db=getDb();if(!db)return()=>{};return onSnapshot(doc(db,"matches",id),s=>cb(s.exists()?({id:s.id,...s.data()} as MatchState):null))}
export function watchDeliveries(id:string,cb:(v:Delivery[])=>void){const db=getDb();if(!db)return()=>{};return onSnapshot(query(collection(db,"matches",id,"deliveries"),orderBy("createdAt","asc")),s=>cb(s.docs.map(d=>({id:d.id,...d.data(),createdAt:Date.now()} as Delivery))))}
