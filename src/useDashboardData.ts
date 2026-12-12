import { useEffect, useState } from "react";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { User } from "firebase/auth";
import { db } from "./firebase";

export type DashboardData = {
  profile: Record<string, any> | null;
  wallet: Record<string, any> | null;
  plans: Record<string, any>[];
  tasks: Record<string, any>[];
  folders: Record<string, any>[];
  referrals: Record<string, any>[];
  submissions: Record<string, any>[];
  transactions: Record<string, any>[];
  withdrawals: Record<string, any>[];
  loading: boolean;
  error: string;
};

const rows = (snap: any) => snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));

export function useDashboardData(user: User) {
  const [data, setData] = useState<DashboardData>({
    profile: null, wallet: null, plans: [], tasks: [], folders: [],
    referrals: [], submissions: [], transactions: [], withdrawals: [],
    loading: true, error: ""
  });

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const uid = user.uid;
        const profileSnap = await getDoc(doc(db, "users", uid));
        if (!profileSnap.exists()) throw new Error("এই Google অ্যাকাউন্টের জন্য Freedom Earn Android অ্যাপে কোনো নিবন্ধিত প্রোফাইল পাওয়া যায়নি। আগে ব্যবহৃত একই অ্যাকাউন্ট দিয়ে প্রবেশ করুন।");
        const [walletSnap, plansSnap, tasksSnap, foldersSnap, referralsSnap, submissionsSnap, transactionsSnap, withdrawalsSnap] = await Promise.all([
          getDoc(doc(db, "wallets", uid)),
          getDocs(query(collection(db, "membershipPlans"), where("enabled", "==", true))),
          getDocs(query(collection(db, "tasks"), where("enabled", "==", true))),
          getDocs(query(collection(db, "taskFolders"), where("enabled", "==", true))),
          getDocs(query(collection(db, "referrals"), where("referrerUserId", "==", uid))),
          getDocs(query(collection(db, "taskSubmissions"), where("userId", "==", uid))),
          getDocs(query(collection(db, "transactions"), where("userId", "==", uid))),
          getDocs(query(collection(db, "withdrawalRequests"), where("userId", "==", uid)))
        ]);
        if (!alive) return;
        setData({
          profile: { id: profileSnap.id, ...profileSnap.data() },
          wallet: walletSnap.exists() ? walletSnap.data() : null,
          plans: rows(plansSnap).sort((a: any,b: any)=>(a.displayOrder??0)-(b.displayOrder??0)),
          tasks: rows(tasksSnap).filter((x:any)=>!x.archived),
          folders: rows(foldersSnap).sort((a: any,b: any)=>(a.displayOrder??0)-(b.displayOrder??0)),
          referrals: rows(referralsSnap), submissions: rows(submissionsSnap),
          transactions: rows(transactionsSnap), withdrawals: rows(withdrawalsSnap),
          loading: false, error: ""
        });
      } catch (e) {
        if (!alive) return;
        const code = (e as {code?:string}).code ?? "";
        const message = code === "permission-denied"
          ? "Firebase Firestore Rules এই তথ্য পড়ার অনুমতি দেয়নি। নিরাপত্তার জন্য Rules পরিবর্তন করা হয়নি।"
          : (e as Error).message || "তথ্য লোড করা যায়নি।";
        setData(old => ({ ...old, loading: false, error: message }));
      }
    }
    load();
    return () => { alive = false; };
  }, [user.uid]);
  return data;
}
