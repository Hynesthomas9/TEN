"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ACCOUNTS, AccountSummary, RiskLevel, ACCOUNT_DETAILS,
  CLIENT, METRICS, REQUEST_BREAKDOWN, HEADLINE_MOMENTS, VERBATIMS, CURRENT_QUARTER,
} from "@/lib/data";
import { supabase, SavedQBR } from "@/lib/supabase";

type Mode = "qbr" | "reframe" | "objections";

const C = {
  purple:     "#6B3DE8",
  purpleLight:"#ede8fd",
  purplePale: "#f3f0fe",
  bg:         "#f7f6fb",
  sidebar:    "#faf9fd",
  white:      "#ffffff",
  border:     "#e8e3f5",
  text:       "#1a1040",
  textSub:    "#5b4f8a",
  textMuted:  "#9689c4",
  green:      "#059669",
  greenBg:    "#f0fdf4",
  greenBorder:"#bbf7d0",
  red:        "#dc2626",
  redBg:      "#fff5f5",
  redBorder:  "#fecaca",
  amber:      "#d97706",
  amberBg:    "#fffbeb",
  amberBorder:"#fde68a",
};

const RISK_DOT: Record<RiskLevel, string> = {
  high:   C.red,
  medium: C.amber,
  low:    C.green,
};

// ─── Sidebar account row ───────────────────────────

function AccountRow({
  account, active, onClick,
}: { account: AccountSummary; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left transition-all group"
      style={{
        borderLeft: `3px solid ${active ? RISK_DOT[account.risk] : "transparent"}`,
        backgroundColor: active ? C.white : "transparent",
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 10,
        paddingBottom: 10,
      }}
    >
      <p
        className="text-[12px] font-semibold leading-tight truncate mb-1"
        style={{ color: active ? C.purple : C.text }}
      >
        {account.name}
      </p>
      <p className="text-[10px] truncate" style={{ color: C.textMuted }}>
        {account.sponsor}
      </p>
      <div className="flex items-center gap-2 mt-1.5">
        <span className="text-[9px] font-semibold" style={{ color: C.textMuted }}>
          Renewal {account.renewalDate}
        </span>
        {account.renewalQuartersLeft <= 1 && (
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded"
            style={{ backgroundColor: C.redBg, color: C.red }}>
            Imminent
          </span>
        )}
      </div>
    </button>
  );
}

// ─── Landing state ─────────────────────────────────

function LandingPanel() {
  return (
    <div className="flex-1 min-h-0 overflow-auto flex items-start justify-center py-12" style={{ backgroundColor: C.bg }}>
      <div className="max-w-lg w-full px-8">

        {/* Logo mark */}
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
          style={{ backgroundColor: C.purple }}>
          <span className="text-white text-xl font-black">T</span>
        </div>

        <h1 className="text-xl font-bold mb-2" style={{ color: C.text }}>
          Ten QBR Studio
        </h1>
        <p className="text-[14px] leading-relaxed mb-8" style={{ color: C.textSub }}>
          AI-powered Quarterly Business Review preparation for Ten Lifestyle Group Account Directors.
          Select a client account from the sidebar to get started.
        </p>

        {/* How it works — 3 steps */}
        <div className="space-y-3 mb-8">
          {[
            {
              n: "1",
              title: "Review account data",
              desc: "Member engagement, NPS, request volume, headline moments and verbatims — everything you need for the meeting.",
            },
            {
              n: "2",
              title: "Generate the QBR narrative",
              desc: "Claude writes a structured narrative in your voice: what's working, what to watch, and how to frame the renewal.",
            },
            {
              n: "3",
              title: "Re-frame or stress-test",
              desc: "Rewrite around a specific board pressure, or surface the hardest questions your sponsor might ask — with prep responses.",
            },
          ].map(({ n, title, desc }) => (
            <div key={n} className="flex gap-4 p-4 rounded-xl border" style={{ backgroundColor: C.white, borderColor: C.border }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: C.purpleLight }}>
                <span className="text-[11px] font-bold" style={{ color: C.purple }}>{n}</span>
              </div>
              <div>
                <p className="text-[13px] font-semibold mb-0.5" style={{ color: C.text }}>{title}</p>
                <p className="text-[12px] leading-relaxed" style={{ color: C.textMuted }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech note */}
        <div className="rounded-xl p-4 border" style={{ backgroundColor: C.white, borderColor: C.border }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: C.textMuted }}>
            Stack
          </p>
          <p className="text-[12px] leading-relaxed" style={{ color: C.textMuted }}>
            Next.js 14 App Router · TypeScript · Tailwind · shadcn/ui · Anthropic SDK (Claude Sonnet).
            Account data is typed in <code className="px-1 py-0.5 rounded text-[11px]" style={{ backgroundColor: C.bg }}>lib/data.ts</code> —
            in production this connects to Ten's CRM. Generation streams via <code className="px-1 py-0.5 rounded text-[11px]" style={{ backgroundColor: C.bg }}>/api/generate</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── QBR Studio ────────────────────────────────────

function Metric({ label, value, sub, change, trend, watchout }: {
  label: string; value: string; sub?: string; change?: string; trend?: "up"|"down"; watchout?: boolean;
}) {
  return (
    <div className="rounded-xl border p-3" style={{
      backgroundColor: watchout ? C.amberBg : C.white,
      borderColor: watchout ? C.amberBorder : C.border,
    }}>
      <p className="text-[9px] font-bold uppercase tracking-wide mb-1 flex items-center gap-1.5"
        style={{ color: watchout ? "#92400e" : C.textMuted }}>
        {label}
        {watchout && (
          <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-amber-100 text-amber-700 border border-amber-200">
            ⚠ Watchout
          </span>
        )}
      </p>
      <p className="text-[20px] font-bold leading-none" style={{ color: watchout ? C.amber : C.text }}>{value}</p>
      {sub && <p className="text-[10px] mt-0.5" style={{ color: C.textMuted }}>{sub}</p>}
      {change && (
        <p className="text-[10px] font-semibold mt-1" style={{ color: trend === "up" ? C.green : C.red }}>
          {trend === "up" ? "▲" : "▼"} {change} vs Q2
        </p>
      )}
    </div>
  );
}

function ReqBar({ category, pct, requests, color }: { category: string; pct: number; requests: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-[80px] text-[11px] font-medium text-right shrink-0" style={{ color: C.textSub }}>{category}</div>
      <div className="flex-1 rounded-full h-1.5 overflow-hidden" style={{ backgroundColor: C.purpleLight }}>
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-[11px] font-bold w-7 text-right" style={{ color: C.text }}>{pct}%</span>
      <span className="text-[10px] w-12 text-right" style={{ color: C.textMuted }}>{requests.toLocaleString()}</span>
    </div>
  );
}

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  return (
    <button onClick={copy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-all"
      style={{ backgroundColor: copied ? "#f0fdf4" : C.white, borderColor: copied ? "#bbf7d0" : C.border, color: copied ? C.green : C.textSub }}>
      {copied ? "✓ Copied" : "⎘ Copy"}
    </button>
  );
}

function renderOutput(text: string) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let key = 0;
  for (const line of lines) {
    if (line.startsWith("## ")) {
      out.push(
        <h2 key={key++} className="text-[10px] font-bold uppercase tracking-[0.15em] mt-8 mb-3 first:mt-0 pb-2 border-b"
          style={{ color: C.purple, borderColor: C.border }}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.match(/^\*\*Question \d+:/)) {
      out.push(
        <p key={key++} className="font-semibold text-[14px] mt-6 mb-1" style={{ color: C.text }}>
          {line.replace(/\*\*/g, "")}
        </p>
      );
    } else if (line.startsWith("*Why she")) {
      out.push(
        <p key={key++} className="text-[11px] italic mb-2" style={{ color: C.textMuted }}>
          {line.replace(/\*/g, "")}
        </p>
      );
    } else if (line.startsWith("*Recommended response:*")) {
      const content = line.replace("*Recommended response:*", "").trim();
      out.push(
        <div key={key++} className="rounded-xl px-4 py-3 mb-4 border-l-4" style={{ backgroundColor: C.purplePale, borderColor: C.purple }}>
          <p className="text-[9px] font-bold uppercase tracking-widest mb-1" style={{ color: C.purple }}>Recommended response</p>
          <p className="text-[13px] leading-relaxed" style={{ color: C.text }}>{content}</p>
        </div>
      );
    } else if (line.trim()) {
      out.push(
        <p key={key++} className="text-[14px] leading-[1.8] mb-3" style={{ color: "#2d2060" }}>{line}</p>
      );
    }
  }
  return out;
}

function QBRStudio({ account }: { account: AccountSummary }) {
  const [mode, setMode] = useState<Mode>("qbr");
  const [customFocus, setCustomFocus] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState<SavedQBR[]>([]);
  const [selectedHistory, setSelectedHistory] = useState<SavedQBR | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadHistory = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from("saved_qbrs")
      .select("*")
      .eq("account_id", account.id)
      .order("created_at", { ascending: false });
    if (data) setHistory(data as SavedQBR[]);
  }, [account.id]);

  useEffect(() => {
    loadHistory();
    setOutput("");
    setSelectedHistory(null);
    setShowHistory(false);
  }, [account.id, loadHistory]);

  async function generate() {
    setLoading(true); setOutput(""); setSelectedHistory(null); setSaved(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, customFocus }),
      });
      if (!res.ok || !res.body) { setOutput("Error: check ANTHROPIC_API_KEY in .env.local"); setLoading(false); return; }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setOutput(p => p + decoder.decode(value));
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    } catch { setOutput("Error: could not reach the API."); }
    setLoading(false);
  }

  async function saveQBR() {
    if (!output || saving || !supabase) return;
    setSaving(true);
    await supabase.from("saved_qbrs").insert({
      account_id: account.id,
      account_name: account.name,
      quarter: CURRENT_QUARTER.label,
      mode,
      custom_focus: customFocus || null,
      content: output,
    });
    setSaving(false);
    setSaved(true);
    loadHistory();
  }

  async function deleteQBR(id: string) {
    if (!supabase) return;
    await supabase.from("saved_qbrs").delete().eq("id", id);
    loadHistory();
    if (selectedHistory?.id === id) setSelectedHistory(null);
  }

  const displayContent = selectedHistory ? selectedHistory.content : output;

  const modes: { id: Mode; label: string; hint: string }[] = [
    { id: "qbr",        label: "Generate QBR",         hint: "6-section narrative · ~700 words · streams live" },
    { id: "reframe",    label: "Re-frame for Sarah",    hint: "Rewrite around a specific board pressure" },
    { id: "objections", label: "Anticipate Objections", hint: "3 hard questions + prep responses" },
  ];

  return (
    <div className="flex flex-1 overflow-hidden">

      {/* Data panel */}
      <div className="w-[340px] shrink-0 border-r flex flex-col min-h-0" style={{ backgroundColor: C.bg, borderColor: C.border }}>
        <ScrollArea className="flex-1 min-h-0">
          <div className="p-4 space-y-3">

            {/* Sponsor */}
            <div className="rounded-xl p-3 border" style={{ backgroundColor: C.purplePale, borderColor: C.purple + "25" }}>
              <p className="text-[9px] font-bold uppercase tracking-widest mb-1.5" style={{ color: C.purple }}>Sponsor</p>
              <p className="text-[13px] font-bold" style={{ color: C.text }}>{account.sponsor}</p>
              <p className="text-[11px]" style={{ color: C.textSub }}>{account.sponsorTitle}</p>
              <p className="text-[11px] mt-1.5" style={{ color: C.textMuted }}>{account.region} · {account.type}</p>
            </div>

            {/* Key metrics — always from AccountSummary */}
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest px-0.5 mb-2" style={{ color: C.textMuted }}>
                Performance — {CURRENT_QUARTER.label}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Metric label="Member Engagement" value={`${account.activeRate}%`}
                  sub="used concierge this quarter"
                  change={`${account.activeRateChange > 0 ? "+" : ""}${account.activeRateChange}pp`}
                  trend={account.activeRateChange >= 0 ? "up" : "down"} />
                <Metric label="NPS" value={String(account.nps)}
                  sub="Portfolio benchmark: 64"
                  change={`${account.npsChange > 0 ? "+" : ""}${account.npsChange}`}
                  trend={account.npsChange >= 0 ? "up" : "down"} />
                <Metric label="Enrolled Members" value={account.membersOnTen.toLocaleString()}
                  sub={`of ${account.totalClients.toLocaleString()} eligible clients`} />
                <Metric label="Renewal" value={account.renewalDate}
                  sub={`${account.renewalQuartersLeft}Q away`}
                  watchout={account.renewalQuartersLeft <= 1} />
              </div>
            </div>

            {/* Risk status */}
            <div className="rounded-xl p-3 border" style={{
              backgroundColor: account.risk === "high" ? C.redBg : account.risk === "medium" ? C.amberBg : C.greenBg,
              borderColor: account.risk === "high" ? C.redBorder : account.risk === "medium" ? C.amberBorder : C.greenBorder,
            }}>
              <p className="text-[9px] font-bold uppercase tracking-widest mb-1" style={{
                color: account.risk === "high" ? C.red : account.risk === "medium" ? C.amber : C.green,
              }}>
                {account.risk === "high" ? "⚠ At Risk" : account.risk === "medium" ? "◐ Watch" : "✓ On Track"}
              </p>
              <p className="text-[11px] leading-relaxed" style={{ color: C.text }}>{account.riskReason}</p>
            </div>

            {/* Request mix */}
            {(() => {
              const detail = ACCOUNT_DETAILS[account.id];
              if (!detail) return null;
              return (
                <>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest px-0.5 mb-2" style={{ color: C.textMuted }}>Request Mix</p>
                    <div className="space-y-2">
                      {detail.requestBreakdown.map(r => <ReqBar key={r.category} {...r} />)}
                    </div>
                  </div>

                  {account.id === "meridian" && (
                    <Metric label="Top-Decile Engagement" value="−6% QoQ"
                      sub="Highest-value cohort · renewal risk" trend="down" watchout />
                  )}

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest px-0.5 mb-2" style={{ color: C.textMuted }}>Headline Moments</p>
                    <div className="space-y-2">
                      {detail.moments.map(m => (
                        <div key={m.title} className="rounded-xl p-3 border" style={{ backgroundColor: C.white, borderColor: C.border }}>
                          <div className="flex justify-between items-start mb-1">
                            <p className="text-[11px] font-bold" style={{ color: C.text }}>{m.title}</p>
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                              style={{ backgroundColor: C.purpleLight, color: C.purple }}>{m.category}</span>
                          </div>
                          <p className="text-[10px] leading-relaxed" style={{ color: C.textMuted }}>{m.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {(detail.verbatims.positive.length > 0 || detail.verbatims.negative.length > 0) && (
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest px-0.5 mb-2" style={{ color: C.textMuted }}>Member Voice</p>
                      <div className="space-y-2">
                        {detail.verbatims.positive.map((v, i) => (
                          <div key={i} className="rounded-xl p-2.5 border" style={{ backgroundColor: C.greenBg, borderColor: C.greenBorder }}>
                            <p className="text-[11px] leading-relaxed italic" style={{ color: "#065f46" }}>"{v.quote}"</p>
                            <p className="text-[9px] mt-1" style={{ color: "#6b7280" }}>{v.source}</p>
                          </div>
                        ))}
                        {detail.verbatims.negative.map((v, i) => (
                          <div key={i} className="rounded-xl p-2.5 border" style={{ backgroundColor: C.redBg, borderColor: C.redBorder }}>
                            <p className="text-[11px] leading-relaxed italic" style={{ color: "#7f1d1d" }}>"{v.quote}"</p>
                            <p className="text-[9px] mt-1" style={{ color: "#6b7280" }}>{v.source}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}

            <div className="h-2" />
          </div>
        </ScrollArea>
      </div>

      {/* Generation panel */}
      <main className="flex-1 min-h-0 flex flex-col overflow-hidden" style={{ backgroundColor: C.white }}>

        {/* Controls */}
        <div className="shrink-0 border-b px-5 py-3.5" style={{ borderColor: C.border }}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {/* Tab strip */}
              <div className="flex gap-1 p-1 rounded-xl w-fit mb-3" style={{ backgroundColor: C.bg }}>
                {modes.map(({ id, label }) => (
                  <button key={id} onClick={() => { setMode(id); setOutput(""); setSaved(false); }}
                    className="px-3.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all"
                    style={mode === id
                      ? { backgroundColor: C.white, color: C.purple, boxShadow: "0 1px 4px rgba(107,61,232,0.15)" }
                      : { color: C.textMuted, backgroundColor: "transparent" }}>
                    {label}
                  </button>
                ))}
              </div>

              {mode === "reframe" && (
                <div className="mb-3">
                  <input type="text" value={customFocus} onChange={e => setCustomFocus(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && customFocus.trim() && generate()}
                    placeholder='Describe the board pressure, e.g. "cost per member is being challenged"'
                    className="w-full rounded-xl px-3.5 py-2 text-[12px] outline-none border"
                    style={{ backgroundColor: C.bg, borderColor: C.border, color: C.text }}
                    onFocus={e => { e.currentTarget.style.borderColor = C.purple; e.currentTarget.style.boxShadow = `0 0 0 3px ${C.purple}15`; }}
                    onBlur={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <button onClick={generate}
                  disabled={loading || (mode === "reframe" && !customFocus.trim())}
                  className="px-4 py-2 rounded-xl text-[12px] font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ backgroundColor: C.purple, boxShadow: `0 2px 10px ${C.purple}35` }}>
                  {loading
                    ? <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />Generating</span>
                    : "↗ Generate"}
                </button>

                {output && !loading && <CopyBtn text={output} />}

                {output && !loading && !saved && (
                  <button onClick={saveQBR} disabled={saving}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-all"
                    style={{ backgroundColor: C.purplePale, borderColor: C.purple + "40", color: C.purple }}>
                    {saving ? "Saving…" : "↓ Save"}
                  </button>
                )}

                {saved && (
                  <span className="text-[11px] font-semibold" style={{ color: C.green }}>✓ Saved</span>
                )}
              </div>
            </div>

            {/* History toggle */}
            <button
              onClick={() => setShowHistory(h => !h)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-all mt-0.5 shrink-0"
              style={{
                backgroundColor: showHistory ? C.purplePale : C.white,
                borderColor: showHistory ? C.purple + "40" : C.border,
                color: showHistory ? C.purple : C.textMuted,
              }}>
              ◷ History {history.length > 0 && <span className="w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold"
                style={{ backgroundColor: C.purple, color: C.white }}>{history.length}</span>}
            </button>
          </div>
        </div>

        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Output */}
          <ScrollArea className="flex-1 min-h-0">
            <div className="px-6 py-5">

              {selectedHistory && (
                <div className="mb-4 px-3 py-2 rounded-lg border flex items-center justify-between"
                  style={{ backgroundColor: C.purplePale, borderColor: C.purple + "30" }}>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: C.purple }}>
                      Saved · {selectedHistory.quarter} · {selectedHistory.mode === "qbr" ? "QBR" : selectedHistory.mode === "reframe" ? "Re-frame" : "Objections"}
                    </span>
                    <span className="text-[10px] ml-2" style={{ color: C.textMuted }}>
                      {new Date(selectedHistory.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <button onClick={() => setSelectedHistory(null)} className="text-[10px]" style={{ color: C.textMuted }}>
                    ✕ Close
                  </button>
                </div>
              )}

              {!displayContent && !loading && (
                <div className="pt-10 text-center">
                  <p className="text-[13px] font-medium mb-1" style={{ color: C.textSub }}>Ready to generate</p>
                  <p className="text-[12px]" style={{ color: C.textMuted }}>
                    Choose a mode and click Generate.<br />
                    Claude writes from the {account.name} data on the left.
                  </p>
                </div>
              )}

              {loading && !output && (
                <div className="flex items-center gap-2 pt-4">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.purple }} />
                  <span className="text-[12px]" style={{ color: C.textSub }}>Claude is writing…</span>
                </div>
              )}

              {displayContent && (
                <article>
                  {renderOutput(displayContent)}
                  {loading && <span className="inline-block w-0.5 h-[14px] ml-0.5 align-middle animate-pulse rounded" style={{ backgroundColor: C.purple }} />}
                  <div ref={bottomRef} />
                </article>
              )}
            </div>
          </ScrollArea>

          {/* History panel */}
          {showHistory && (
            <div className="w-[240px] shrink-0 border-l flex flex-col min-h-0" style={{ borderColor: C.border, backgroundColor: C.bg }}>
              <div className="px-3 py-2.5 border-b" style={{ borderColor: C.border }}>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>
                  Saved QBRs · {account.name}
                </p>
              </div>
              <ScrollArea className="flex-1 min-h-0">
                {history.length === 0 ? (
                  <div className="px-3 py-6 text-center">
                    <p className="text-[11px]" style={{ color: C.textMuted }}>No saved QBRs yet.</p>
                    <p className="text-[10px] mt-1" style={{ color: C.textMuted }}>Generate one and hit Save.</p>
                  </div>
                ) : (
                  <div className="p-2 space-y-1">
                    {history.map(h => (
                      <div key={h.id}
                        className="rounded-xl p-3 border cursor-pointer group transition-all"
                        style={{
                          backgroundColor: selectedHistory?.id === h.id ? C.purplePale : C.white,
                          borderColor: selectedHistory?.id === h.id ? C.purple + "40" : C.border,
                        }}
                        onClick={() => setSelectedHistory(h)}>
                        <div className="flex items-start justify-between gap-1">
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-semibold" style={{ color: C.text }}>
                              {h.mode === "qbr" ? "QBR" : h.mode === "reframe" ? "Re-frame" : "Objections"}
                            </p>
                            <p className="text-[10px] mt-0.5" style={{ color: C.textMuted }}>{h.quarter}</p>
                            {h.custom_focus && (
                              <p className="text-[9px] mt-1 truncate italic" style={{ color: C.textMuted }}>"{h.custom_focus}"</p>
                            )}
                            <p className="text-[9px] mt-1" style={{ color: C.textMuted }}>
                              {new Date(h.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                            </p>
                          </div>
                          <button
                            onClick={e => { e.stopPropagation(); deleteQBR(h.id); }}
                            className="opacity-0 group-hover:opacity-100 text-[10px] transition-opacity shrink-0"
                            style={{ color: C.red }}>
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── Root ──────────────────────────────────────────

export default function Home() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = ACCOUNTS.find(a => a.id === activeId) ?? null;

  const byRisk = {
    high:   ACCOUNTS.filter(a => a.risk === "high"),
    medium: ACCOUNTS.filter(a => a.risk === "medium"),
    low:    ACCOUNTS.filter(a => a.risk === "low"),
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: C.bg, fontFamily: "var(--font-inter, Inter, ui-sans-serif, sans-serif)" }}>

      {/* Top bar */}
      <header className="shrink-0 flex items-center px-5 border-b" style={{ height: 52, backgroundColor: C.white, borderColor: C.border }}>
        <button className="flex items-center gap-2.5 mr-5" onClick={() => setActiveId(null)}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: C.purple }}>
            <span className="text-white text-xs font-black">T</span>
          </div>
          <span className="text-[13px] font-bold" style={{ color: C.text }}>Ten QBR Studio</span>
        </button>
        <div className="w-px h-4 mr-4" style={{ backgroundColor: C.border }} />
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[12px]">
          <button
            onClick={() => setActiveId(null)}
            className="font-medium transition-colors hover:underline"
            style={{ color: active ? C.textMuted : C.text }}
          >
            Accounts
          </button>
          {active && (
            <>
              <span style={{ color: C.border }}>›</span>
              <span className="font-semibold" style={{ color: C.text }}>{active.name}</span>
              <span className="text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                style={{ backgroundColor: C.purpleLight, color: C.purple }}>QBR Studio</span>
            </>
          )}
        </div>
        <div className="ml-auto flex items-center gap-2 text-[11px]" style={{ color: C.textMuted }}>
          <span>{CURRENT_QUARTER.label}</span>
          <span className="text-[9px] px-2 py-0.5 rounded-full border font-medium"
            style={{ backgroundColor: C.bg, borderColor: C.border }}>Demo · Simulated data</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <aside className="w-[240px] shrink-0 border-r flex flex-col"
          style={{ backgroundColor: C.sidebar, borderColor: C.border }}>

          {/* Sidebar header */}
          <div className="px-4 py-3 border-b" style={{ borderColor: C.border }}>
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>
              {CURRENT_QUARTER.label} · {ACCOUNTS.length} Accounts
            </p>
          </div>

          <div className="flex-1 min-h-0 overflow-auto py-2">
            {(["high", "medium", "low"] as RiskLevel[]).map((risk, idx) => {
              const group = byRisk[risk];
              if (!group.length) return null;
              const label = risk === "high" ? "At Risk" : risk === "medium" ? "Watch" : "On Track";
              return (
                <div key={risk}>
                  {idx > 0 && <div className="mx-4 my-2 border-t" style={{ borderColor: C.border }} />}
                  <div className="flex items-center gap-2 px-4 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: RISK_DOT[risk] }} />
                    <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>
                      {label} · {group.length}
                    </p>
                  </div>
                  {group.map(a => (
                    <AccountRow key={a.id} account={a} active={activeId === a.id} onClick={() => setActiveId(a.id)} />
                  ))}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main area */}
        {active ? <QBRStudio account={active} /> : <LandingPanel />}
      </div>
    </div>
  );
}
