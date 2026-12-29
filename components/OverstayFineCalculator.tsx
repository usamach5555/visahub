"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

interface Rule {
  id: string;
  label: string;
  currency: string;
  guide: string;
  guideLabel: string;
  cap?: number;
  note: string;
  fine: (days: number) => number;
  rateText: string;
}

const RULES: Rule[] = [
  {
    id: "uae-visit",
    label: "UAE: visit or tourist visa",
    currency: "AED",
    guide: "/guides/uae-visa-overstay-fine-per-day-grace-period-2026",
    guideLabel: "UAE overstay fine guide",
    note: "Reported: AED 50 for each day after the permitted stay ends, with no grace period for visit visas. Extras such as the AED 100 Smart Services fee and an exit permit fee reported at AED 250 to 350 are not included.",
    rateText: "AED 50 per day, no cap reported",
    fine: (d) => d * 50,
  },
  {
    id: "qatar-visit",
    label: "Qatar: visit or tourist visa",
    currency: "QAR",
    guide: "/guides/qatar-visa-overstay-fine-qar-200-per-day-2026",
    guideLabel: "Qatar overstay fine guide",
    cap: 12000,
    note: "Reported: QAR 200 per day from the day after expiry, no grace period, and a reported cap of QAR 12,000. The cap is a reported figure, so confirm it before you rely on it.",
    rateText: "QAR 200 per day, reported cap QAR 12,000",
    fine: (d) => Math.min(d * 200, 12000),
  },
  {
    id: "kuwait-visit",
    label: "Kuwait: visit visa",
    currency: "KD",
    guide: "/guides/kuwait-visa-overstay-fine-kd-10-per-day-2026",
    guideLabel: "Kuwait overstay fine guide",
    cap: 2000,
    note: "Reported by Gulf News, Deloitte and others: KD 10 per day from the day after the visa expires, maximum KD 2,000. Sources disagree on residency fines, so use the residency option below only as a guide.",
    rateText: "KD 10 per day, maximum KD 2,000",
    fine: (d) => Math.min(d * 10, 2000),
  },
  {
    id: "kuwait-residency",
    label: "Kuwait: expired residency (non-domestic)",
    currency: "KD",
    guide: "/guides/kuwait-visa-overstay-fine-kd-10-per-day-2026",
    guideLabel: "Kuwait overstay fine guide",
    cap: 1200,
    note: "Reported: KD 2 per day for the first 30 days, then KD 4 per day, maximum KD 1,200. One source gives a different scale, so this is less certain than the visit visa figure.",
    rateText: "KD 2 per day for 30 days, then KD 4 per day, maximum KD 1,200",
    fine: (d) => Math.min(Math.min(d, 30) * 2 + Math.max(d - 30, 0) * 4, 1200),
  },
  {
    id: "oman-visit",
    label: "Oman: visit visa",
    currency: "OMR",
    guide: "/guides/oman-visa-overstay-fine-omr-10-per-day-2026",
    guideLabel: "Oman overstay fine guide",
    note: "Reported by Sanad Service and Oman Visa Check: a fine applies only once you exceed 24 hours past expiry, then OMR 10 for each day. We count whole calendar days, so one day shows no fine here. No cap is published. Residence visa fines are reported differently, so this tool does not cover them.",
    rateText: "OMR 10 per day after the first 24 hours, no cap published",
    fine: (d) => (d >= 2 ? d * 10 : 0),
  },
];

function daysBetween(from: string, to: string): number {
  if (!from || !to) return 0;
  const a = new Date(from + "T00:00:00Z").getTime();
  const b = new Date(to + "T00:00:00Z").getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86400000));
}

function fmt(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export default function OverstayFineCalculator() {
  const [ruleId, setRuleId] = useState(RULES[0].id);
  const [mode, setMode] = useState<"dates" | "days">("dates");
  const [expiry, setExpiry] = useState("");
  const [exitDate, setExitDate] = useState("");
  const [daysInput, setDaysInput] = useState("");

  const rule = RULES.find((r) => r.id === ruleId) ?? RULES[0];

  const days = useMemo(() => {
    if (mode === "days") {
      const n = parseInt(daysInput, 10);
      return Number.isFinite(n) && n > 0 ? Math.min(n, 3650) : 0;
    }
    return daysBetween(expiry, exitDate);
  }, [mode, expiry, exitDate, daysInput]);

  const raw = rule.id === "oman-visit" ? (days >= 2 ? days * 10 : 0) : undefined;
  const fine = rule.fine(days);
  const capped = rule.cap !== undefined && days > 0 && fine === rule.cap;
  const ready = mode === "days" ? days > 0 : expiry !== "" && exitDate !== "";

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="rule" className="block text-sm font-semibold text-gray-800 mb-1">
            Country and visa type
          </label>
          <select
            id="rule"
            value={ruleId}
            onChange={(e) => setRuleId(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm"
          >
            {RULES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 flex gap-2 text-sm">
          <button
            type="button"
            onClick={() => setMode("dates")}
            className={`px-4 py-2 rounded-full border font-semibold ${mode === "dates" ? "bg-primary-800 text-white border-primary-800" : "bg-white text-gray-700 border-gray-300"}`}
          >
            Use dates
          </button>
          <button
            type="button"
            onClick={() => setMode("days")}
            className={`px-4 py-2 rounded-full border font-semibold ${mode === "days" ? "bg-primary-800 text-white border-primary-800" : "bg-white text-gray-700 border-gray-300"}`}
          >
            Enter number of days
          </button>
        </div>

        {mode === "dates" ? (
          <>
            <div>
              <label htmlFor="expiry" className="block text-sm font-semibold text-gray-800 mb-1">
                Last permitted day of stay
              </label>
              <input
                id="expiry"
                type="date"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">Use the expiry or permitted-stay date on your visa record, not the date you arrived.</p>
            </div>
            <div>
              <label htmlFor="exit" className="block text-sm font-semibold text-gray-800 mb-1">
                Date you leave or pay
              </label>
              <input
                id="exit"
                type="date"
                value={exitDate}
                onChange={(e) => setExitDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>
          </>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor="days" className="block text-sm font-semibold text-gray-800 mb-1">
              Days overstayed (calendar days)
            </label>
            <input
              id="days"
              type="number"
              min={1}
              max={3650}
              inputMode="numeric"
              value={daysInput}
              onChange={(e) => setDaysInput(e.target.value)}
              placeholder="e.g. 12"
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm"
            />
          </div>
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-primary-200 bg-primary-50 p-5" aria-live="polite">
        {ready ? (
          <>
            <p className="text-sm text-gray-600">Estimated overstay fine</p>
            <p className="text-3xl font-extrabold text-primary-800 mt-1">
              {rule.currency} {fmt(fine)}
            </p>
            <p className="text-sm text-gray-700 mt-2">
              {days === 0
                ? "No days overstayed, so no fine is shown."
                : `${fmt(days)} calendar day${days === 1 ? "" : "s"} over. Rule used: ${rule.rateText}.`}
            </p>
            {capped && (
              <p className="text-sm text-amber-800 mt-2">
                The reported maximum ({rule.currency} {fmt(rule.cap as number)}) applies at this length of stay.
              </p>
            )}
            {raw === 0 && days === 1 && (
              <p className="text-sm text-amber-800 mt-2">
                Oman reports no fine within the first 24 hours. Confirm the exact time threshold with the Royal Oman Police.
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-gray-600">Enter the dates or the number of days to see the estimate.</p>
        )}
      </div>

      <div className="mt-5 text-sm text-gray-700 space-y-2">
        <p>{rule.note}</p>
        <p>
          Read the source-by-source detail in our{" "}
          <Link href={rule.guide} className="font-semibold text-primary-700 hover:underline">
            {rule.guideLabel}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
