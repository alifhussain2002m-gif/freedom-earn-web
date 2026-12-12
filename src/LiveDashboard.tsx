import { User } from "firebase/auth";
import { useDashboardData } from "./useDashboardData";

const money = (v: unknown) => "৳" + (Number(v) || 0).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function LiveDashboard({ user }: { user: User }) {
  const d = useDashboardData(user);
  if (d.loading) return <div className="auth-loading">আপনার Freedom Earn অ্যাকাউন্টের তথ্য নিরাপদে পড়া হচ্ছে…</div>;
  if (d.error) return <main className="auth-page"><section className="auth-card"><h1>অ্যাকাউন্ট সংযোগ সম্পন্ন হয়নি</h1><div className="auth-error">{d.error}</div><p>কোনো Firestore Rules বা পুরোনো Android অ্যাপের সেটিং পরিবর্তন করা হয়নি।</p></section></main>;
  const p = d.profile!;
  return <main className="content" style={{maxWidth:1100,margin:"0 auto",padding:"28px 18px"}}>
    <header className="welcome"><div><div className="eyebrow">FREEDOM EARN · LIVE READ-ONLY</div><h1>স্বাগতম, {p.displayName || user.displayName || "ব্যবহারকারী"}!</h1><p>{p.email || user.email} · {p.accountStatus || "—"} · {p.activationStatus || "—"}</p></div></header>
    <div className="preview-alert"><b>শুধু তথ্য দেখা চালু আছে</b><span>Wallet, টাস্ক, প্ল্যান ও রেফারেল পড়া যাবে; কোনো জমা, কেনাকাটা, অনুমোদন বা টাকা উত্তোলন করা যাবে না।</span></div>
    <div className="stats-grid">
      <article className="balance-card"><div className="stat-top"><span>ওয়ালেট ব্যালেন্স</span></div><strong>{money(d.wallet?.availableBalanceBdt)}</strong><small>লাইভ Firestore তথ্য</small></article>
      <article className="stat-card"><div className="stat-top">মোট আয়</div><strong>{money(d.wallet?.totalEarningsBdt)}</strong><small>মোট অর্জিত</small></article>
      <article className="stat-card"><div className="stat-top">রেফারেল</div><strong>{d.referrals.length}</strong><small>আপনার রেফারেল রেকর্ড</small></article>
    </div>
    <section className="section"><div className="section-head"><h2>মেম্বারশিপ প্ল্যান</h2></div><div className="plans-grid">{d.plans.map(x=><article className="plan-card" key={x.id}><b>{x.name}</b><strong>{money(x.priceBdt)}</strong><small>{money(x.rewardPerTaskBdt)}/টাস্ক · {x.durationDays} দিন</small></article>)}</div></section>
    <section className="section"><div className="section-head"><h2>উপলব্ধ টাস্ক</h2></div><div className="task-list">{d.tasks.map(x=><div className="task-row" key={x.id}><div className="task-info"><b>{x.title}</b><small>{x.category} · {x.folderId}</small></div><strong>{money(x.rewardBdt)}</strong></div>)}{!d.tasks.length&&<p style={{padding:16}}>এখন কোনো সক্রিয় টাস্ক পাওয়া যায়নি।</p>}</div></section>
    <section className="section"><div className="section-head"><h2>রেফারেল ইতিহাস</h2></div><div className="task-list">{d.referrals.map(x=><div className="task-row" key={x.id}><div className="task-info"><b>{x.referredUserName || x.referredUserId}</b><small>{x.status}</small></div><strong>{money(x.bonusAmountBdt)}</strong></div>)}{!d.referrals.length&&<p style={{padding:16}}>কোনো রেফারেল রেকর্ড নেই।</p>}</div></section>
    <section className="section"><div className="section-head"><h2>সাম্প্রতিক লেনদেন</h2></div><div className="task-list">{d.transactions.slice(0,20).map(x=><div className="task-row" key={x.id}><div className="task-info"><b>{x.category}</b><small>{x.status} · {x.description || x.relatedOperationId}</small></div><strong>{money(x.amountBdt)}</strong></div>)}{!d.transactions.length&&<p style={{padding:16}}>কোনো লেনদেন নেই।</p>}</div></section>
    <section className="section"><div className="section-head"><h2>টাস্ক সাবমিশন ও উত্তোলন</h2></div><p>সাবমিশন: {d.submissions.length} · উত্তোলন অনুরোধ: {d.withdrawals.length}</p></section>
  </main>;
}
