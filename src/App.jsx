import React, { useState } from "react";

// ─── Primitive utilities ──────────────────────────────────────────────────────

function DonutChart({
  segments,
  size = 160,
  strokeWidth = 20,
  centerLabel,
  centerSublabel,
}) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const GAP = 4;
  let offset = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)" }}
      >
        {segments.map((seg, i) => {
          const pct = seg.value / total;
          const segLen = Math.max(0, pct * circ - GAP);
          const dashOffset = -offset;
          offset += pct * circ;
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${segLen} ${circ}`}
              strokeDashoffset={dashOffset}
            />
          );
        })}
      </svg>
      {(centerLabel || centerSublabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          {centerSublabel && (
            <span className="text-[11px] text-[#8B8B8B] font-medium mb-0.5">
              {centerSublabel}
            </span>
          )}
          {centerLabel && (
            <span className="text-2xl font-bold text-[#111111] leading-none">
              {centerLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function Sparkline({ data, color = "#FF6A00" }) {
  const w = 80;
  const h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

function Delta({ value, positive }) {
  const isUp = positive;
  return (
    <span
      className={`flex items-center gap-0.5 text-[11px] font-semibold ${isUp ? "text-[#60C488]" : "text-[#E36A6A]"}`}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
        {isUp ? <path d="M5 2 L9 8 L1 8 Z" /> : <path d="M5 8 L9 2 L1 2 Z" />}
      </svg>
      {value}
    </span>
  );
}

// ─── Profile Card ─────────────────────────────────────────────────────────────

function ProfileCard() {
  const [following, setFollowing] = useState(false);
  return (
    <div className="bg-white rounded-[20px] p-5 flex flex-col gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6A00] to-[#F7A8BD] flex items-center justify-center text-white font-bold text-base shrink-0">
            MC
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#111111] leading-tight">
              Maya Chen
            </p>
            <p className="text-[11px] text-[#8B8B8B] font-medium">
              Design &amp; Tech
            </p>
          </div>
        </div>
        <button
          onClick={() => setFollowing((f) => !f)}
          className={`text-[12px] font-semibold px-4 py-1.5 rounded-full transition-all ${following ? "bg-[#F6F3F0] text-[#111111]" : "bg-[#111111] text-white"}`}
        >
          {following ? "Following" : "Follow"}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-1">
        {[
          { label: "Subscribers", value: "248K" },
          { label: "Total views", value: "14.2M" },
          { label: "Videos", value: "312" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-[#FFF6EA] rounded-[14px] px-3 py-2.5 text-center"
          >
            <p className="text-[15px] font-bold text-[#111111] leading-none">
              {item.value}
            </p>
            <p className="text-[10px] text-[#8B8B8B] font-medium mt-1">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#60C488]" />
        <span className="text-[11px] text-[#666666] font-medium">
          94% avg engagement rate
        </span>
      </div>
    </div>
  );
}

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  delta,
  positive,
  sparkData,
  accentColor = "#FF6A00",
}) {
  return (
    <div className="bg-white rounded-[20px] p-5 flex flex-col gap-3 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold text-[#8B8B8B] uppercase tracking-wide">
            {label}
          </p>
          <p className="text-[28px] font-bold text-[#111111] leading-tight mt-0.5">
            {value}
          </p>
        </div>
        <Delta value={delta} positive={positive} />
      </div>
      <div className="flex items-end justify-between">
        <p className="text-[11px] text-[#8B8B8B]">vs last month</p>
        <Sparkline
          data={sparkData}
          color={positive ? accentColor : "#E36A6A"}
        />
      </div>
    </div>
  );
}

// ─── Earnings Card (Donut) ────────────────────────────────────────────────────

function EarningsCard() {
  const segments = [
    { label: "YouTube", value: 45, color: "#FF6A00" },
    { label: "Brand Deals", value: 28, color: "#F7A8BD" },
    { label: "Merch", value: 17, color: "#6BB8B1" },
    { label: "Other", value: 10, color: "#ECE7E2" },
  ];

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="text-[11px] font-semibold text-[#8B8B8B] uppercase tracking-wide">
            Revenue breakdown
          </p>
          <p className="text-[20px] font-bold text-[#111111] mt-0.5">
            $8,240{" "}
            <span className="text-[13px] font-medium text-[#8B8B8B]">
              this month
            </span>
          </p>
        </div>
        <button className="text-[12px] font-semibold text-[#666666] flex items-center gap-1 hover:text-[#111111] transition-colors">
          See analytics
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-8">
        <DonutChart
          segments={segments}
          size={150}
          strokeWidth={22}
          centerLabel="$8.2K"
          centerSublabel="Total"
        />

        <div className="flex flex-col gap-3">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: seg.color }}
              />
              <span className="text-[12px] text-[#666666] font-medium w-20">
                {seg.label}
              </span>
              <span className="text-[12px] font-bold text-[#111111]">
                {seg.value}%
              </span>
            </div>
          ))}
        </div>

        <div className="ml-auto flex flex-col gap-3">
          {[
            { label: "YouTube", amount: "$3,708" },
            { label: "Brand Deals", amount: "$2,307" },
            { label: "Merch", amount: "$1,401" },
            { label: "Other", amount: "$824" },
          ].map((item) => (
            <div key={item.label} className="text-right">
              <p className="text-[13px] font-bold text-[#111111]">
                {item.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Audience Card (Donut) ───────────────────────────────────────────────────

function AudienceCard() {
  const segments = [
    { label: "USA", value: 38, color: "#FF6A00" },
    { label: "Europe", value: 29, color: "#F7A8BD" },
    { label: "Asia", value: 23, color: "#6BB8B1" },
    { label: "Other", value: 10, color: "#D8E6DE" },
  ];

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <p className="text-[11px] font-semibold text-[#8B8B8B] uppercase tracking-wide mb-1">
        Audience
      </p>
      <p className="text-[18px] font-bold text-[#111111] mb-4">Demographics</p>

      <div className="flex justify-center mb-4">
        <DonutChart
          segments={segments}
          size={130}
          strokeWidth={18}
          centerLabel="248K"
          centerSublabel="Followers"
        />
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-2">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: seg.color }}
            />
            <span className="text-[11px] text-[#666666]">
              {seg.label}{" "}
              <span className="font-semibold text-[#111111]">
                ({seg.value}%)
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Promo Card ───────────────────────────────────────────────────────────────

function PromoCard() {
  return (
    <div
      className="bg-[#6F42F5] rounded-[20px] p-5 flex flex-col justify-between shadow-[0_8px_24px_rgba(111,66,245,0.22)]"
      style={{ minHeight: 200 }}
    >
      <div>
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center mb-4">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M9 2l1.8 4.2 4.5.5-3.3 3 1 4.4L9 11.7l-4 2.4 1-4.4L2.7 6.7l4.5-.5L9 2Z"
              fill="white"
            />
          </svg>
        </div>
        <p className="text-white font-bold text-[16px] leading-snug">
          Unlock advanced analytics
        </p>
        <p className="text-white/60 text-[12px] mt-1.5 leading-relaxed">
          Track every metric that matters. Grow faster.
        </p>
      </div>
      <button className="mt-4 w-full bg-white text-[#6F42F5] font-bold text-[13px] py-2.5 rounded-full flex items-center justify-center gap-1.5 hover:bg-white/90 transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
        Go Pro
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="#6F42F5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" />
        </svg>
      </button>
    </div>
  );
}

// ─── Activity Card ────────────────────────────────────────────────────────────

function ActivityCard() {
  const items = [
    {
      type: "milestone",
      icon: "🎉",
      bg: "#FFF6EA",
      title: "Your video hit 50K views",
      sub: '"Figma Auto Layout Mastery"',
      time: "2m ago",
      unread: true,
    },
    {
      type: "comment",
      icon: "💬",
      bg: "#E8EFE6",
      title: "@designlover commented",
      sub: '"This tutorial completely changed my workflow!"',
      time: "14m ago",
      unread: true,
    },
    {
      type: "follow",
      icon: "❤️",
      bg: "#F9E2E9",
      title: "@techcreator followed you",
      sub: "14.2K subscribers",
      time: "32m ago",
      unread: false,
    },
    {
      type: "revenue",
      icon: "💰",
      bg: "#EEE8FF",
      title: "Revenue milestone reached",
      sub: "Monthly earnings crossed $8,000",
      time: "1h ago",
      unread: false,
    },
    {
      type: "subscriber",
      icon: "🔔",
      bg: "#FFF6EA",
      title: "New subscriber wave",
      sub: "+340 subscribers from your last post",
      time: "3h ago",
      unread: false,
    },
  ];

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[16px] font-bold text-[#111111]">Recent activity</p>
        <span className="bg-[#FF6A00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          2 NEW
        </span>
      </div>

      <div className="flex flex-col divide-y divide-[#ECE7E2]">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] shrink-0"
              style={{ background: item.bg }}
            >
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[13px] font-semibold text-[#111111] leading-tight">
                  {item.title}
                </p>
                <span className="text-[10px] text-[#8B8B8B] shrink-0 mt-0.5">
                  {item.time}
                </span>
              </div>
              <p className="text-[11px] text-[#8B8B8B] mt-0.5 truncate">
                {item.sub}
              </p>
            </div>
            {item.unread && (
              <div className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0 mt-1.5" />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#ECE7E2]">
        <button className="text-[12px] font-semibold text-[#666666] hover:text-[#111111] transition-colors">
          Mark all as read
        </button>
        <button className="text-[12px] font-bold text-white bg-[#FF6A00] px-4 py-1.5 rounded-full hover:bg-[#F35D00] transition-colors shadow-[0_4px_12px_rgba(255,106,0,0.22)]">
          View all
        </button>
      </div>
    </div>
  );
}

// ─── Top Content Card ─────────────────────────────────────────────────────────

function TopContentCard() {
  const posts = [
    {
      title: "Figma Auto Layout Mastery",
      views: "89.2K",
      revenue: "$324",
      ctr: "15%",
      gradient: "from-[#FF6A00] to-[#F7A8BD]",
      delta: "+12%",
      positive: true,
    },
    {
      title: "React + Tailwind v4 Tutorial",
      views: "63.8K",
      revenue: "$218",
      ctr: "12%",
      gradient: "from-[#6F42F5] to-[#6BB8B1]",
      delta: "+8%",
      positive: true,
    },
    {
      title: "Design Systems Explained",
      views: "52.1K",
      revenue: "$196",
      ctr: "11%",
      gradient: "from-[#6BB8B1] to-[#D8E6DE]",
      delta: "+5%",
      positive: true,
    },
    {
      title: "Building a SaaS Dashboard",
      views: "38.4K",
      revenue: "$142",
      ctr: "9%",
      gradient: "from-[#F7A8BD] to-[#FFF6EA]",
      delta: "−2%",
      positive: false,
    },
  ];

  const [active, setActive] = useState("views");

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[16px] font-bold text-[#111111]">Top content</p>
        <div className="flex items-center gap-1 bg-[#F6F3F0] rounded-full p-0.5">
          {["views", "revenue", "ctr"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`text-[11px] font-semibold px-3 py-1 rounded-full transition-all ${active === tab ? "bg-white text-[#111111] shadow-sm" : "text-[#8B8B8B]"}`}
            >
              {tab === "ctr"
                ? "CTR"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {posts.map((post, i) => (
          <div key={i} className="flex items-center gap-3 group cursor-pointer">
            <span className="text-[11px] font-bold text-[#8B8B8B] w-4 shrink-0">
              {i + 1}
            </span>
            <div
              className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${post.gradient} shrink-0`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#111111] leading-tight truncate group-hover:text-[#FF6A00] transition-colors">
                {post.title}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] text-[#8B8B8B]">
                  {active === "views"
                    ? post.views + " views"
                    : active === "revenue"
                      ? post.revenue
                      : post.ctr + " CTR"}
                </span>
              </div>
            </div>
            <Delta value={post.delta} positive={post.positive} />
          </div>
        ))}
      </div>

      <button className="mt-4 w-full border border-[#ECE7E2] text-[#111111] font-semibold text-[13px] py-2.5 rounded-full hover:bg-[#F6F3F0] transition-colors">
        See all content
      </button>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-canvas font-sans">
      <main className="max-w-[1280px] mx-auto px-6 pt-5 pb-8">
        {/* Row 2 — Profile + Stats */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          <ProfileCard />
          <StatCard
            label="Total views"
            value="2.4M"
            delta="+12.3%"
            positive={true}
            sparkData={[62, 71, 58, 84, 77, 91, 86, 95]}
            accentColor="#FF6A00"
          />
          <StatCard
            label="Revenue"
            value="$8,240"
            delta="+8.1%"
            positive={true}
            sparkData={[48, 55, 62, 58, 71, 68, 79, 85]}
            accentColor="#6BB8B1"
          />
          <StatCard
            label="New followers"
            value="+3,890"
            delta="−2.3%"
            positive={false}
            sparkData={[82, 75, 88, 70, 79, 72, 68, 65]}
            accentColor="#E36A6A"
          />
        </div>

        {/* Row 3 — Charts + Promo */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="col-span-2">
            <EarningsCard />
          </div>
          <AudienceCard />
          <PromoCard />
        </div>

        {/* Row 4 — Activity + Top Content */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <ActivityCard />
          <TopContentCard />
        </div>
      </main>
    </div>
  );
}
