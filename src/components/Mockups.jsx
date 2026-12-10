import { Fragment, useEffect, useRef, useState } from 'react';

/* ──────────────────────────────────────────────────────────
   Coded UI mockups — crisp at any size, no image downloads.
   Replace with real screenshots later via <img> if you like.
   ────────────────────────────────────────────────────────── */

/** Renders children on a fixed-size canvas and scales it to the container width. */
export function ScaleBox({ width, height, children, className = '' }) {
  const ref = useRef(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} aria-hidden className={`relative w-full ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

export function Phone({ children, className = '', style }) {
  return (
    <div className={`h-[460px] w-[222px] rounded-[38px] bg-[#111] p-[7px] shadow-device ${className}`} style={style}>
      <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-white">
        <div className="absolute left-1/2 top-2 z-20 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[#111]" />
        <div className="flex h-7 items-center justify-between px-5 pt-1 text-[8px] font-semibold">
          <span>9:41</span>
          <span className="flex gap-1">
            <i className="h-1.5 w-3 rounded-sm bg-ink/80" />
            <i className="h-1.5 w-1.5 rounded-full bg-ink/80" />
          </span>
        </div>
        <div className="h-[calc(100%-28px)] overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export function Browser({ children, className = '', style, url = 'app.design' }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-device ${className}`} style={style}>
      <div className="flex h-8 items-center gap-3 border-b border-line bg-paper px-3">
        <div className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="mx-auto flex h-5 w-1/2 items-center justify-center rounded-md bg-white text-[9px] text-muted">{url}</div>
      </div>
      <div className="h-[calc(100%-32px)] overflow-hidden">{children}</div>
    </div>
  );
}

const Bar = ({ w = '60%', c = 'bg-ink/10', h = 'h-1.5', className = '' }) => (
  <div className={`${h} rounded-full ${c} ${className}`} style={{ width: w }} />
);

/* ─────────────── Screens ─────────────── */

export function WalletScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F6F6FB] px-3.5 pb-3 text-ink">
      <div className="mt-1 flex items-center justify-between">
        <div>
          <p className="text-[8px] text-muted">Good morning</p>
          <p className="text-[11px] font-bold">My Wallet</p>
        </div>
        <div className="h-6 w-6 rounded-full bg-gradient-to-br from-accent to-[#9B5CFF]" />
      </div>
      <div className="relative mt-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#5457FF] via-[#6D4BFF] to-[#9B5CFF] p-3.5 text-white">
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/15" />
        <p className="text-[8px] opacity-80">Total balance</p>
        <p className="mt-0.5 text-[20px] font-bold tracking-tight">₹ ••,•••</p>
        <div className="mt-3 flex justify-between text-[7px] opacity-80">
          <span>•••• 4821</span>
          <span>Wallet</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[7px] font-medium">
        {['Send', 'Receive', 'Top up', 'More'].map((t, i) => (
          <div key={t}>
            <div className={`mx-auto grid h-8 w-8 place-items-center rounded-xl ${i === 0 ? 'bg-ink text-white' : 'bg-white'} shadow-soft`}>
              <span className="text-[11px]">{['↑', '↓', '+', '⋯'][i]}</span>
            </div>
            <p className="mt-1">{t}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-[9px] font-bold">Transactions</p>
        <p className="text-[7px] text-accent">See all</p>
      </div>
      <div className="mt-1.5 space-y-1.5">
        {['#FFD8C2', '#C9F0DE', '#D9DAFF', '#FFE7A8'].map((c, i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl bg-white p-2">
            <div className="h-6 w-6 rounded-lg" style={{ background: c }} />
            <div className="flex-1 space-y-1">
              <Bar w="55%" c="bg-ink/70" />
              <Bar w="35%" />
            </div>
            <span className={`text-[8px] font-semibold ${i % 2 ? 'text-emerald-600' : ''}`}>{i % 2 ? '+ ₹•••' : '− ₹•••'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SendMoneyScreen() {
  return (
    <div className="flex h-full flex-col bg-white px-3.5 pb-3">
      <p className="mt-1 text-[11px] font-bold">Send money</p>
      <div className="mt-3 flex gap-2">
        {['#5457FF', '#FF8A65', '#2EC4B6', '#FFB703'].map((c, i) => (
          <div key={i} className="text-center">
            <div className={`h-9 w-9 rounded-full ${i === 0 ? 'ring-2 ring-accent ring-offset-2' : ''}`} style={{ background: c }} />
            <Bar w="28px" className="mx-auto mt-1.5" />
          </div>
        ))}
      </div>
      <div className="mt-5 text-center">
        <p className="text-[8px] text-muted">Amount</p>
        <p className="text-[28px] font-bold tracking-tight">₹ 0.00</p>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '•', '0', '⌫'].map((k) => (
          <div key={k} className="rounded-lg bg-paper py-1.5">{k}</div>
        ))}
      </div>
      <div className="mt-2 rounded-xl bg-accent py-2 text-center text-[9px] font-semibold text-white">Review & Send</div>
    </div>
  );
}

export function LoginScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-white px-4 pb-4 pt-8 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-[18px] text-accent">🔒</div>
      <p className="mt-4 text-[12px] font-bold">Welcome back</p>
      <p className="mt-1 text-[8px] text-muted">Enter your 4-digit PIN</p>
      <div className="mt-4 flex gap-2.5">
        {[1, 1, 0, 0].map((f, i) => (
          <i key={i} className={`h-3 w-3 rounded-full ${f ? 'bg-accent' : 'border border-ink/20'}`} />
        ))}
      </div>
      <div className="mt-auto grid w-full grid-cols-3 gap-2 text-[12px] font-semibold">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, i) => (
          <div key={i} className="py-1.5">{k}</div>
        ))}
      </div>
      <p className="mt-2 text-[8px] text-accent">Use biometrics</p>
    </div>
  );
}

export function WalletWeb() {
  return (
    <div className="flex h-full bg-[#F6F6FB]">
      <div className="w-[110px] space-y-2 border-r border-line bg-white p-3">
        <div className="mb-4 flex items-center gap-1.5">
          <div className="h-4 w-4 rounded-md bg-accent" />
          <span className="text-[9px] font-bold">Wallet</span>
        </div>
        {['Overview', 'Send', 'Receive', 'Cards', 'History', 'Settings'].map((t, i) => (
          <div key={t} className={`rounded-md px-2 py-1 text-[8px] ${i === 0 ? 'bg-accent-soft font-semibold text-accent' : 'text-muted'}`}>{t}</div>
        ))}
      </div>
      <div className="flex-1 p-4">
        <p className="text-[12px] font-bold">Overview</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-xl bg-gradient-to-br from-[#5457FF] to-[#9B5CFF] p-3 text-white">
            <p className="text-[8px] opacity-80">Balance</p>
            <p className="text-[18px] font-bold">₹ ••,•••</p>
            <svg viewBox="0 0 200 40" className="mt-2 h-8 w-full">
              <path d="M0 30 C30 28 40 12 70 18 S120 34 150 14 S185 8 200 6" stroke="white" strokeWidth="2" fill="none" opacity=".9" />
            </svg>
          </div>
          <div className="rounded-xl bg-white p-3">
            <p className="text-[8px] text-muted">Quick send</p>
            <div className="mt-2 flex -space-x-1.5">
              {['#FF8A65', '#2EC4B6', '#FFB703'].map((c) => (
                <i key={c} className="h-5 w-5 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </div>
            <div className="mt-3 rounded-md bg-ink py-1 text-center text-[7px] text-white">Send</div>
          </div>
        </div>
        <div className="mt-2.5 rounded-xl bg-white p-3">
          <p className="text-[9px] font-semibold">Recent transactions</p>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mt-2 flex items-center gap-2 border-t border-line pt-2">
              <i className="h-4 w-4 rounded-md bg-accent-soft" />
              <Bar w="30%" c="bg-ink/60" />
              <Bar w="15%" className="ml-auto" />
              <Bar w="10%" c={i % 2 ? 'bg-emerald-400' : 'bg-ink/30'} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LaundryScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F3FBF7] px-3.5 pb-3">
      <p className="mt-1 text-[8px] text-muted">Pickup at Home</p>
      <p className="text-[12px] font-bold leading-tight">Fresh laundry,<br />at your door.</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[7px] font-medium">
        {[['👕', 'Wash'], ['🧺', 'Dry clean'], ['♨', 'Iron']].map(([e, t], i) => (
          <div key={t} className={`rounded-xl p-2 ${i === 0 ? 'bg-emerald-500 text-white' : 'bg-white'}`}>
            <div className="text-[14px]">{e}</div>
            {t}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[9px] font-bold">Pickup slot</p>
      <div className="mt-1.5 flex gap-1.5">
        {['Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
          <div key={d} className={`flex-1 rounded-lg py-1.5 text-center text-[7px] ${i === 1 ? 'bg-ink text-white' : 'bg-white'}`}>
            {d}
            <p className="text-[10px] font-bold">{12 + i}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5 text-[7px]">
        {['9–11 AM', '11–1 PM', '3–5 PM', '6–8 PM'].map((t, i) => (
          <div key={t} className={`rounded-lg border py-1.5 text-center ${i === 2 ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-700' : 'border-line bg-white'}`}>{t}</div>
        ))}
      </div>
      <div className="mt-auto rounded-xl bg-emerald-500 py-2 text-center text-[9px] font-semibold text-white">Schedule pickup</div>
    </div>
  );
}

export function TrackScreen() {
  const steps = ['Picked up', 'Washing', 'Ironing', 'Out for delivery', 'Delivered'];
  return (
    <div className="flex h-full flex-col bg-white px-3.5 pb-3">
      <p className="mt-1 text-[11px] font-bold">Track order</p>
      <p className="text-[8px] text-muted">Order #•••• · 6 items</p>
      <div className="mt-3 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 p-3 text-white">
        <p className="text-[8px] opacity-80">Estimated delivery</p>
        <p className="text-[14px] font-bold">Thu, 6–8 PM</p>
      </div>
      <div className="relative mt-4 space-y-3 pl-4">
        <div className="absolute bottom-1 left-[5px] top-1 w-px bg-line" />
        {steps.map((s, i) => (
          <div key={s} className="relative flex items-center gap-2 text-[8px]">
            <i className={`absolute -left-4 h-2.5 w-2.5 rounded-full ${i < 3 ? 'bg-emerald-500' : 'border border-ink/20 bg-white'}`} />
            <span className={i < 3 ? 'font-semibold' : 'text-muted'}>{s}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between rounded-xl bg-paper p-2.5">
        <span className="text-[8px]">Total</span>
        <span className="text-[10px] font-bold">₹ •••</span>
      </div>
    </div>
  );
}

export function ShopScreen() {
  const cols = ['#FFD7BA', '#D7E3FC', '#E2F0CB', '#FDE2E4'];
  return (
    <div className="flex h-full flex-col bg-white px-3 pb-3">
      <div className="mt-1 flex items-center gap-2 rounded-xl bg-paper px-2.5 py-1.5 text-[8px] text-muted">⌕ Search products</div>
      <div className="mt-2 flex gap-1.5 text-[7px] font-medium">
        {['All', 'Shoes', 'Bags', 'Watches'].map((t, i) => (
          <span key={t} className={`rounded-full px-2 py-1 ${i === 0 ? 'bg-ink text-white' : 'bg-paper'}`}>{t}</span>
        ))}
      </div>
      <div className="mt-2 rounded-2xl bg-[#FF7A45] p-3 text-white">
        <p className="text-[7px] opacity-80">New season</p>
        <p className="text-[12px] font-bold leading-tight">Fresh drops<br />this week</p>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {cols.map((c, i) => (
          <div key={i}>
            <div className="relative h-[70px] rounded-xl" style={{ background: c }}>
              <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60" />
              <i className="absolute right-1.5 top-1.5 h-3 w-3 rounded-full bg-white text-center text-[6px] leading-3">♡</i>
            </div>
            <Bar w="70%" c="bg-ink/70" className="mt-1.5" />
            <p className="mt-1 text-[8px] font-bold">₹ •,•••</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShopWeb() {
  return (
    <div className="h-full bg-white">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="text-[11px] font-black tracking-tight">store.</span>
        <div className="flex gap-3 text-[8px] text-muted">
          {['New', 'Men', 'Women', 'Sale'].map((t) => <span key={t}>{t}</span>)}
        </div>
        <span className="text-[8px]">Cart (2)</span>
      </div>
      <div className="grid grid-cols-5 gap-3 p-4">
        <div className="col-span-2 flex flex-col justify-center rounded-xl bg-[#FFF1E8] p-4">
          <p className="text-[8px] text-[#FF7A45]">Collection</p>
          <p className="text-[18px] font-bold leading-[1.05] tracking-tight">Everyday<br />essentials</p>
          <div className="mt-3 w-fit rounded-full bg-ink px-3 py-1 text-[7px] text-white">Shop now</div>
        </div>
        <div className="col-span-3 grid grid-cols-3 gap-2">
          {['#FFD7BA', '#D7E3FC', '#E2F0CB', '#FDE2E4', '#EDE7F6', '#FFF3B0'].map((c, i) => (
            <div key={i}>
              <div className="h-[62px] rounded-lg" style={{ background: c }} />
              <Bar w="80%" c="bg-ink/60" className="mt-1.5" />
              <Bar w="40%" className="mt-1" />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-4 flex items-center gap-2 rounded-lg border border-dashed border-accent/40 bg-accent-soft/50 p-2 text-[7px] text-accent">
        <span className="font-semibold">Design system</span>
        {['Button', 'Card', 'Chip', 'Input', 'Badge'].map((t) => (
          <span key={t} className="rounded bg-white px-1.5 py-0.5">{t}</span>
        ))}
      </div>
    </div>
  );
}

export function CabScreen() {
  return (
    <div className="relative h-full bg-[#EEF1EC]">
      <svg viewBox="0 0 210 430" className="absolute inset-0 h-full w-full">
        <path d="M-10 120 L220 80 M40 -10 L70 440 M-10 300 L220 260 M150 -10 L130 440" stroke="#fff" strokeWidth="10" />
        <path d="M60 330 C70 250 90 230 120 200 S135 130 140 90" stroke="#171717" strokeWidth="3.5" fill="none" strokeDasharray="1 0" />
        <circle cx="60" cy="330" r="6" fill="#171717" />
        <circle cx="140" cy="90" r="6" fill="#FFB703" stroke="#171717" strokeWidth="2" />
      </svg>
      <div className="absolute left-3 right-3 top-1 flex items-center justify-between rounded-xl bg-ink px-3 py-2 text-white">
        <span className="text-[8px]">● Online</span>
        <span className="h-3 w-6 rounded-full bg-[#FFB703]" />
      </div>
      <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white p-3 shadow-lift">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold">New ride request</p>
          <span className="rounded-full bg-[#FFF8DB] px-1.5 py-0.5 text-[7px] font-semibold">2.4 km</span>
        </div>
        <div className="mt-2 space-y-1.5 text-[8px]">
          <p className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-ink" /> Pickup point</p>
          <p className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#FFB703]" /> Drop location</p>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[8px] font-semibold">
          <span className="rounded-lg bg-paper py-1.5">Decline</span>
          <span className="rounded-lg bg-[#FFB703] py-1.5">Accept</span>
        </div>
      </div>
    </div>
  );
}

export function DriverWeb() {
  return (
    <div className="flex h-full bg-[#FAFAF7]">
      <div className="w-[100px] bg-ink p-3 text-white">
        <div className="mb-4 h-4 w-12 rounded bg-[#FFB703]" />
        {['Dashboard', 'Bookings', 'Trips', 'Earnings', 'Profile'].map((t, i) => (
          <div key={t} className={`mb-1 rounded-md px-2 py-1 text-[8px] ${i === 0 ? 'bg-white/10' : 'opacity-60'}`}>{t}</div>
        ))}
      </div>
      <div className="flex-1 p-4">
        <p className="text-[12px] font-bold">Driver dashboard</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {['Today’s trips', 'Online hours', 'Rating'].map((t, i) => (
            <div key={t} className={`rounded-xl p-2.5 ${i === 0 ? 'bg-[#FFB703]' : 'bg-white'}`}>
              <p className="text-[7px] opacity-70">{t}</p>
              <Bar w="40%" c="bg-ink/70" h="h-2.5" className="mt-1.5" />
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-xl bg-white p-3">
          <p className="text-[9px] font-semibold">Upcoming bookings</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="mt-2 flex items-center gap-2 border-t border-line pt-2 text-[7px]">
              <i className="h-4 w-4 rounded-full bg-[#FFF8DB]" />
              <Bar w="35%" c="bg-ink/60" />
              <span className={`ml-auto rounded-full px-1.5 py-0.5 ${i === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-paper'}`}>{i === 0 ? 'Confirmed' : 'Scheduled'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InsuranceScreen() {
  return (
    <div className="flex h-full flex-col bg-[#F3F8FF] px-3.5 pb-3">
      <p className="mt-1 text-[8px] text-muted">Hello there</p>
      <p className="text-[12px] font-bold">Your policies</p>
      <div className="mt-3 rounded-2xl bg-gradient-to-br from-[#1E6BFF] to-[#4FA3FF] p-3.5 text-white">
        <div className="flex justify-between text-[8px]">
          <span>Health cover</span>
          <span className="rounded-full bg-white/20 px-1.5">Active</span>
        </div>
        <p className="mt-3 text-[8px] opacity-80">Renews on</p>
        <Bar w="45%" c="bg-white/80" h="h-2" className="mt-1" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[['🚗', 'Motor'], ['🏠', 'Home'], ['✈', 'Travel'], ['❤', 'Life']].map(([e, t]) => (
          <div key={t} className="rounded-xl bg-white p-2.5">
            <span className="text-[13px]">{e}</span>
            <p className="mt-1 text-[8px] font-semibold">{t}</p>
            <Bar w="60%" className="mt-1" />
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-xl bg-white p-2.5">
        <i className="grid h-6 w-6 place-items-center rounded-lg bg-[#E8F3FF] text-[10px]">📄</i>
        <div className="flex-1">
          <p className="text-[8px] font-semibold">File a claim</p>
          <Bar w="70%" className="mt-1" />
        </div>
        <span className="text-[10px]">›</span>
      </div>
    </div>
  );
}

export function PolicyScreen() {
  return (
    <div className="flex h-full flex-col bg-white px-3.5 pb-3">
      <p className="mt-1 text-[11px] font-bold">Policy details</p>
      <div className="mt-3 flex gap-1 rounded-xl bg-paper p-1 text-center text-[7px]">
        {['Coverage', 'Documents', 'Claims'].map((t, i) => (
          <span key={t} className={`flex-1 rounded-lg py-1 ${i === 0 ? 'bg-white font-semibold shadow-soft' : 'text-muted'}`}>{t}</span>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {['Hospitalisation', 'Day-care procedures', 'Pre & post care', 'Ambulance'].map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded-xl border border-line p-2.5 text-[8px]">
            <span className="flex items-center gap-1.5"><i className={`h-3 w-3 rounded-full ${i < 3 ? 'bg-[#1E6BFF]' : 'bg-ink/15'}`} />{t}</span>
            <span className="text-muted">⌄</span>
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-xl bg-[#1E6BFF] py-2 text-center text-[9px] font-semibold text-white">Download policy</div>
    </div>
  );
}

export function AdminWeb() {
  return (
    <div className="flex h-full bg-[#FAFAF8]">
      <div className="w-[104px] border-r border-line bg-white p-3">
        <div className="mb-4 flex items-center gap-1.5">
          <div className="h-4 w-4 rounded-md bg-ink" />
          <span className="text-[9px] font-bold">Admin</span>
        </div>
        {['Dashboard', 'Employees', 'Attendance', 'Leaves', 'Reports', 'Settings'].map((t, i) => (
          <div key={t} className={`mb-1 rounded-md px-2 py-1 text-[8px] ${i === 2 ? 'bg-ink font-semibold text-white' : 'text-muted'}`}>{t}</div>
        ))}
      </div>
      <div className="flex-1 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-bold">Attendance</p>
          <span className="rounded-md border border-line bg-white px-2 py-0.5 text-[7px]">This week ⌄</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[['Present', 'bg-emerald-400'], ['On leave', 'bg-amber-300'], ['Late', 'bg-accent'], ['Absent', 'bg-rose-300']].map(([t, c]) => (
            <div key={t} className="rounded-xl bg-white p-2.5 shadow-soft">
              <p className="text-[7px] text-muted">{t}</p>
              <Bar w="45%" c="bg-ink/70" h="h-2.5" className="mt-1.5" />
              <Bar w="100%" c={c} h="h-1" className="mt-2" />
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-xl bg-white p-3 shadow-soft">
          <div className="grid grid-cols-[1.4fr_repeat(5,1fr)] gap-y-2 text-[7px]">
            {['Employee', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((h) => <span key={h} className="text-muted">{h}</span>)}
            {[0, 1, 2, 3].map((r) => (
              <Fragment key={r}>
                <span className="flex items-center gap-1"><i className="h-3 w-3 rounded-full bg-paper" /><Bar w="60%" c="bg-ink/50" /></span>
                {[0, 1, 2, 3, 4].map((d) => (
                  <i key={d} className={`h-3 w-3 rounded ${(r + d) % 5 === 3 ? 'bg-amber-300' : (r * d) % 7 === 6 ? 'bg-rose-300' : 'bg-emerald-400'}`} />
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FoodScreen() {
  return (
    <div className="flex h-full flex-col bg-[#FFF8F6] px-3.5 pb-3">
      <p className="mt-1 text-[8px] text-muted">Deliver to · Home</p>
      <p className="text-[12px] font-bold leading-tight">What would you<br />like to eat?</p>
      <div className="mt-2.5 flex gap-2">
        {['🍕', '🍔', '🍜', '🥗', '🍰'].map((e, i) => (
          <div key={e} className={`grid h-9 w-9 place-items-center rounded-2xl text-[15px] ${i === 0 ? 'bg-[#FF4D5A]' : 'bg-white'}`}>{e}</div>
        ))}
      </div>
      <p className="mt-3 text-[9px] font-bold">Popular near you</p>
      <div className="mt-1.5 space-y-2">
        {[['#FFD6CC', '🍕'], ['#FFE9B8', '🍔'], ['#DDF3E4', '🥗']].map(([c, e], i) => (
          <div key={i} className="flex gap-2 rounded-2xl bg-white p-2">
            <div className="grid h-12 w-12 place-items-center rounded-xl text-[18px]" style={{ background: c }}>{e}</div>
            <div className="flex-1 space-y-1 pt-1">
              <Bar w="70%" c="bg-ink/70" />
              <Bar w="45%" />
              <p className="text-[7px] text-muted">★ ••  ·  •• min</p>
            </div>
            <span className="self-end rounded-lg bg-[#FF4D5A] px-2 py-0.5 text-[10px] font-bold text-white">+</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FoodWeb() {
  return (
    <div className="h-full bg-white">
      <div className="flex items-center justify-between px-4 py-2.5">
        <span className="text-[11px] font-black text-[#FF4D5A]">yum.</span>
        <div className="w-1/2 rounded-full bg-paper px-3 py-1 text-[7px] text-muted">⌕ Search dishes or restaurants</div>
        <span className="rounded-full bg-ink px-2 py-0.5 text-[7px] text-white">Cart</span>
      </div>
      <div className="mx-4 flex items-center justify-between rounded-2xl bg-[#FF4D5A] p-4 text-white">
        <div>
          <p className="text-[16px] font-bold leading-tight">Hungry?<br />We’ve got you.</p>
          <div className="mt-2 w-fit rounded-full bg-white px-2.5 py-0.5 text-[7px] text-[#FF4D5A]">Order now</div>
        </div>
        <span className="text-[44px]">🍜</span>
      </div>
      <div className="grid grid-cols-4 gap-2.5 p-4">
        {[['#FFD6CC', '🍕'], ['#FFE9B8', '🍔'], ['#DDF3E4', '🥗'], ['#E8E4FF', '🍰']].map(([c, e]) => (
          <div key={e}>
            <div className="grid h-[54px] place-items-center rounded-xl text-[20px]" style={{ background: c }}>{e}</div>
            <Bar w="80%" c="bg-ink/60" className="mt-1.5" />
            <Bar w="50%" className="mt-1" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────── Composites per project ─────────────── */

const compositions = {
  wallet: { web: WalletWeb, phones: [WalletScreen, SendMoneyScreen], url: 'wallet.app' },
  laundry: { phones: [LaundryScreen, TrackScreen, LoginScreen] },
  shop: { web: ShopWeb, phones: [ShopScreen], url: 'store.app' },
  cab: { web: DriverWeb, phones: [CabScreen], url: 'driver.panel' },
  insurance: { phones: [InsuranceScreen, PolicyScreen, LoginScreen] },
  admin: { web: AdminWeb, url: 'admin.portal' },
  food: { web: FoodWeb, phones: [FoodScreen], url: 'food.order' },
};

/** Canvas: 880 × 560. */
export function ProjectVisual({ mock }) {
  const c = compositions[mock];
  const Web = c.web;
  const [P1, P2, P3] = c.phones || [];

  if (Web && !P1) {
    return (
      <div className="relative h-[560px] w-[880px]">
        <Browser url={c.url} className="absolute left-[70px] top-[70px] h-[430px] w-[740px]"><Web /></Browser>
      </div>
    );
  }
  if (Web) {
    return (
      <div className="relative h-[560px] w-[880px]">
        <Browser url={c.url} className="absolute left-[40px] top-[80px] h-[400px] w-[580px]"><Web /></Browser>
        <Phone className={`absolute top-[60px] z-10 ${P2 ? 'right-[170px]' : 'right-[90px]'}`}><P1 /></Phone>
        {P2 && <Phone className="absolute right-[10px] top-[100px] scale-90"><P2 /></Phone>}
      </div>
    );
  }
  return (
    <div className="relative h-[560px] w-[880px]">
      <Phone className="absolute left-[150px] top-[70px] -rotate-6"><P3 /></Phone>
      <Phone className="absolute left-[330px] top-[40px] z-10"><P1 /></Phone>
      <Phone className="absolute left-[510px] top-[70px] rotate-6"><P2 /></Phone>
    </div>
  );
}
