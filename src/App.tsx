import { useState } from "react";
import { Activity, ArrowDownToLine, ArrowUpRight, Bell, CheckCircle2, ChevronRight, CircleHelp, ClipboardList, Crown, Gift, Home, Languages, LogIn, Menu, ShieldCheck, Sparkles, Wallet, X } from "lucide-react";

type Tab = "home" | "tasks" | "wallet" | "plans" | "referrals";
const nav: { id: Tab; bn: string; en: string; icon: typeof Home }[] = [
  { id: "home", bn: "হোম", en: "Home", icon: Home },
  { id: "tasks", bn: "টাস্ক", en: "Tasks", icon: ClipboardList },
  { id: "wallet", bn: "ওয়ালেট", en: "Wallet", icon: Wallet },
  { id: "plans", bn: "প্ল্যান", en: "Plans", icon: Crown },
  { id: "referrals", bn: "রেফার", en: "Referrals", icon: Gift }
];
const tasks = [
  { title: "Facebook Page Follow", category: "Social", reward: "৳2.50", state: "প্রিভিউ" },
  { title: "ভিডিও দেখে মতামত দিন", category: "Video", reward: "৳5.00", state: "প্রিভিউ" },
  { title: "একটি পোস্টে অংশ নিন", category: "Social", reward: "৳3.00", state: "প্রিভিউ" }
];
const plans = [
  { name: "Starter", price: "৳100", reward: "৳2.50/task" },
  { name: "Silver", price: "৳300", reward: "৳3.00/task" },
  { name: "Gold", price: "৳500", reward: "৳3.50/task" },
  { name: "Premium", price: "৳1,000", reward: "৳5.00/task" },
  { name: "Diamond", price: "৳1,600", reward: "৳10.00/task" }
];
export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [bn, setBn] = useState(true);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const t = (b: string, e: string) => bn ? b : e;
  const go = (id: Tab) => { setTab(id); setMenu(false); };
  const demo = () => setNotice(t("এটি এখন শুধু ডিজাইন প্রিভিউ। কোনো বাস্তব লেনদেন বা Firebase সংযোগ চালু নেই।", "This is a design preview only. No live transactions or Firebase connection are enabled."));
  return <div className="app-shell">
    <aside className={menu ? "sidebar open" : "sidebar"}>
      <div className="brand"><div className="brand-mark"><Sparkles size={21}/></div><div><b>Freedom Earn</b><small>WEB VERSION</small></div><button className="close-menu" onClick={() => setMenu(false)}><X size={19}/></button></div>
      <div className="nav-label">{t("মেনু", "MENU")}</div>
      <nav>{nav.map(item => <button key={item.id} className={tab === item.id ? "nav-item active" : "nav-item"} onClick={() => go(item.id)}><item.icon size={19}/><span>{t(item.bn,item.en)}</span>{tab === item.id && <i/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="safe-note"><ShieldCheck size={17}/><span>{t("নিরাপদ প্রিভিউ মোড", "Safe preview mode")}</span></div><button className="language" onClick={() => setBn(!bn)}><Languages size={17}/>{bn ? "বাংলা / English" : "English / বাংলা"}</button></div>
    </aside>
    {menu && <button aria-label="Close menu" className="scrim" onClick={() => setMenu(false)}/>}
    <main className="main">
      <header className="topbar"><button className="menu-button" onClick={() => setMenu(true)}><Menu/></button><div className="crumb">{t("আপনার ড্যাশবোর্ড", "Your dashboard")} <span>/</span> {t(nav.find(n=>n.id===tab)!.bn,nav.find(n=>n.id===tab)!.en)}</div><div className="top-actions"><span className="preview-pill"><i/> {t("প্রিভিউ", "PREVIEW")}</span><button className="icon-button" onClick={demo} aria-label="Notifications"><Bell size={19}/></button><div className="avatar">FE</div></div></header>
      <div className="content">
        <section className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> FREEDOM EARN</div><h1>{tab === "home" ? t("স্বাগতম!", "Welcome!") : t(nav.find(n=>n.id===tab)!.bn,nav.find(n=>n.id===tab)!.en)}</h1><p>{t("আপনার কাজ, আয় এবং অ্যাকাউন্ট এক জায়গায় দেখুন।", "Your tasks, earnings and account — all in one place.")}</p></div><button className="primary-btn" onClick={demo}><LogIn size={17}/>{t("লগইন শীঘ্রই", "Login coming soon")}</button></section>
        <div className="preview-alert"><ShieldCheck size={18}/><div><b>{t("এটি পরীক্ষামূলক Web App", "Web app preview")}</b><span>{t("এখনো আসল অ্যাকাউন্ট, ব্যালেন্স বা পেমেন্টের সাথে যুক্ত নয়।", "Not connected to real accounts, balances or payments yet.")}</span></div></div>
        {tab === "home" && <>
          <div className="stats-grid">
            <article className="balance-card"><div className="stat-top"><span>{t("ওয়ালেট ব্যালেন্স", "Wallet balance")}</span><Wallet size={18}/></div><strong>৳0.00</strong><small>{t("লাইভ ডেটা সংযুক্ত নয়", "No live data connected")}</small><div className="balance-glow"/></article>
            <article className="stat-card"><div className="stat-top"><span>{t("আজকের টাস্ক", "Today's tasks")}</span><Activity size={18}/></div><strong>—</strong><small>{t("প্রিভিউ মোড", "Preview mode")}</small></article>
            <article className="stat-card"><div className="stat-top"><span>{t("রেফারেল", "Referrals")}</span><Gift size={18}/></div><strong>—</strong><small>{t("প্রিভিউ মোড", "Preview mode")}</small></article>
          </div>
          <section className="section"><div className="section-head"><div><h2>{t("দ্রুত অ্যাকশন", "Quick actions")}</h2><p>{t("প্রধান ফিচারগুলো এক জায়গায়", "Your main features in one place")}</p></div></div><div className="quick-grid">{[{id:"tasks" as Tab,label:t("টাস্ক দেখুন","Browse tasks"),icon:ClipboardList},{id:"wallet" as Tab,label:t("ওয়ালেট","My wallet"),icon:Wallet},{id:"plans" as Tab,label:t("মেম্বারশিপ প্ল্যান","Membership plans"),icon:Crown},{id:"referrals" as Tab,label:t("রেফারেল","Invite friends"),icon:Gift}].map(x=><button className="quick-action" key={x.id} onClick={()=>go(x.id)}><span><x.icon size={20}/></span><b>{x.label}</b><ChevronRight size={17}/></button>)}</div></section>
          <section className="section"><div className="section-head"><div><h2>{t("টাস্ক প্রিভিউ","Task preview")}</h2><p>{t("ডেমো তালিকা — বাস্তব টাস্ক নয়","Sample list — not live tasks")}</p></div><button className="text-btn" onClick={()=>go("tasks")}>{t("সব দেখুন","View all")} <ArrowUpRight size={15}/></button></div><div className="task-list">{tasks.slice(0,2).map((task,i)=><div className="task-row" key={task.title}><div className="task-icon">{i===0?<Activity/>:<CheckCircle2/>}</div><div className="task-info"><b>{task.title}</b><small>{task.category} · {task.state}</small></div><strong>{task.reward}</strong><button className="round-arrow" onClick={demo}><ChevronRight size={18}/></button></div>)}</div></section>
        </>}
        {tab === "tasks" && <section className="section"><div className="section-head"><div><h2>{t("উপলব্ধ টাস্ক","Available tasks")}</h2><p>{t("নমুনা টাস্ক; জমা দেওয়া বন্ধ আছে","Sample tasks; submissions are disabled")}</p></div></div><div className="task-list">{tasks.map((task,i)=><div className="task-row" key={task.title}><div className="task-icon">{i===1?<CheckCircle2/>:<Activity/>}</div><div className="task-info"><b>{task.title}</b><small>{task.category} · {task.state}</small></div><strong>{task.reward}</strong><button className="small-outline" onClick={demo}>{t("দেখুন","View")}</button></div>)}</div></section>}
        {tab === "wallet" && <section className="section"><div className="wallet-panel"><div className="stat-top"><span>{t("মোট ব্যালেন্স","Total balance")}</span><Wallet/></div><strong>৳0.00</strong><p>{t("বাস্তব Wallet ডেটা এখনো সংযুক্ত করা হয়নি।","Live wallet data has not been connected.")}</p><div className="wallet-actions"><button onClick={demo}><ArrowDownToLine size={17}/>{t("উত্তোলন","Withdraw")}</button><button onClick={demo}><ArrowUpRight size={17}/>{t("লেনদেন","Transactions")}</button></div></div></section>}
        {tab === "plans" && <section className="section"><div className="section-head"><div><h2>{t("মেম্বারশিপ প্ল্যান","Membership plans")}</h2><p>{t("শুধু প্রদর্শনের জন্য; কেনাকাটা চালু নয়","Display only; purchases are disabled")}</p></div></div><div className="plans-grid">{plans.map((p,i)=><article className={i===4?"plan-card featured":"plan-card"} key={p.name}><div className="plan-icon"><Crown size={19}/></div><b>{p.name}</b><strong>{p.price}</strong><small>{p.reward}</small><button onClick={demo}>{t("শীঘ্রই আসছে","Coming soon")}</button></article>)}</div></section>}
        {tab === "referrals" && <section className="section"><div className="referral-panel"><div className="gift-orb"><Gift size={28}/></div><h2>{t("বন্ধুদের আমন্ত্রণ জানান","Invite your friends")}</h2><p>{t("রেফারেল কোড ও বোনাসের তথ্য নিরাপদ সংযোগের পর দেখানো হবে।","Referral code and bonus details will appear after secure integration.")}</p><button className="primary-btn" onClick={demo}>{t("রেফারেল শীঘ্রই চালু হবে","Referral coming soon")}</button></div></section>}
        <footer><span>© 2026 Freedom Earn</span><span><CircleHelp size={14}/> {t("সহায়তা","Help center")} · {t("গোপনীয়তা","Privacy")}</span></footer>
      </div>
    </main>
    {notice && <div className="toast" role="status">{notice}<button onClick={()=>setNotice("")}><X size={15}/></button></div>}
    <nav className="mobile-nav">{nav.map(item=><button key={item.id} className={tab===item.id?"selected":""} onClick={()=>go(item.id)}><item.icon size={19}/><small>{t(item.bn,item.en)}</small></button>)}</nav>
  </div>;
}