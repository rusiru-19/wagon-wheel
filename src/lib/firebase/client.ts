import {initializeApp,getApps} from "firebase/app";
import {getAuth,onAuthStateChanged,signInAnonymously} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
const config={apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,storageBucket:process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,messagingSenderId:process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID};
export const firebaseConfigured=Boolean(config.apiKey&&config.projectId&&config.appId);
function getApp(){if(!firebaseConfigured)throw new Error("Firebase is not configured. Copy .env.example to .env.local and add your Firebase values.");return getApps().length?getApps()[0]:initializeApp(config)}
export function getDb(){return getFirestore(getApp())}
export function ensureFirebaseAuth():Promise<void>{const auth=getAuth(getApp());if(auth.currentUser)return Promise.resolve();return new Promise((resolve,reject)=>{let started=false;const stop=onAuthStateChanged(auth,user=>{if(user){stop();resolve()}else if(!started){started=true;signInAnonymously(auth).catch(error=>{stop();reject(error)})}})})}
