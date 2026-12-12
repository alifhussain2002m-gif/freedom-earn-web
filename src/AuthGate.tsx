import { useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { Chrome, LockKeyhole, ShieldCheck } from "lucide-react";
import { auth } from "./firebase";
import App from "./App";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

export default function AuthGate() {
  const [user,setUser] = useState<User|null>(null);
  const [checking,setChecking] = useState(true);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  useEffect(()=>onAuthStateChanged(auth,current=>{setUser(current);setChecking(false);}),[]);
  async function login() {
    setError("");setBusy(true);
    try { await signInWithPopup(auth,provider); }
    catch(e) {
      const code=(e as {code?:string}).code??"";
      const map:Record<string,string>={
        "auth/popup-closed-by-user":"Google লগইন উইন্ডো বন্ধ হয়েছে। আবার চেষ্টা করুন।",
        "auth/popup-blocked":"ব্রাউজারে পপ-আপ অনুমতি দিন।",
        "auth/unauthorized-domain":"এই ওয়েব ডোমেইন Firebase Authentication-এর Authorized domains-এ যোগ করা নেই।",
        "auth/operation-not-allowed":"Firebase-এ Google Sign-In চালু নেই।",
        "auth/network-request-failed":"ইন্টারনেট সংযোগ পরীক্ষা করুন।",
        "auth/account-exists-with-different-credential":"এই ইমেইলে অন্য sign-in পদ্ধতির অ্যাকাউন্ট আছে।"
      };
      setError(map[code]??"Google দিয়ে লগইন করা যায়নি। Firebase Auth সেটিং যাচাই করুন।");
    } finally { setBusy(false); }
  }
  if(checking)return <div className="auth-loading">Freedom Earn নিরাপদ সংযোগ যাচাই করছে…</div>;
  if(user)return <><div className="auth-session"><span><ShieldCheck size={15}/>{user.email??"Google account"}</span><button onClick={()=>signOut(auth)}>লগআউট</button></div><App/></>;
  return <main className="auth-page"><section className="auth-card">
    <div className="auth-mark"><LockKeyhole size={25}/></div><div className="auth-kicker">FREEDOM EARN WEB</div>
    <h1>আপনার অ্যাকাউন্টে লগইন করুন</h1><p>Android অ্যাপে ব্যবহৃত একই Google অ্যাকাউন্ট দিয়ে প্রবেশ করুন।</p>
    {error&&<div className="auth-error" role="alert">{error}</div>}
    <button className="auth-submit" type="button" disabled={busy} onClick={login}><Chrome size={18}/>{busy?"Google লগইন হচ্ছে…":"Continue with Google"}</button>
    <div className="auth-safety"><ShieldCheck size={16}/> Google Sign-In Firebase Authentication-এ নতুন পরিচয়ও তৈরি করতে পারে। এই Web App এখনো Firestore প্রোফাইল/ব্যালেন্স পড়ে না এবং কোনো Wallet বা আর্থিক লেনদেন করে না।</div>
  </section></main>;
}
