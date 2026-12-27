"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, Copy, Check, Share2, Sparkles } from "lucide-react";
import { useAppContext } from "./AppProvider";
import { UNIVERSITIES, UniversitySlug } from "@/lib/universities";
import { cgpaToPercentage } from "@/lib/calculations";
import { loadSubjects, loadAttendanceCourses } from "@/lib/storage";

type CardTheme = "obsidian" | "university" | "minimal" | "indigo";
type CardFormat = "square" | "story";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function SemesterCardStudio() {
  const searchParams = useSearchParams();
  const { university, setUniversitySlug } = useAppContext();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [studentName, setStudentName] = useState("Aarav Nair");
  const [branch, setBranch] = useState("B.E. Computer Science");
  const [semester, setSemester] = useState("Semester 5");
  const [sgpa, setSgpa] = useState("8.84");
  const [cgpa, setCgpa] = useState("8.62");
  const [attendance, setAttendance] = useState("86.5");
  const [note, setNote] = useState("All papers cleared · Zero backlogs");
  const [theme, setTheme] = useState<CardTheme>("obsidian");
  const [format, setFormat] = useState<CardFormat>("square");
  const [showName, setShowName] = useState(true);
  const [gradeSummary, setGradeSummary] = useState<string[]>([
    "DSA: A+",
    "DBMS: O",
    "OS: A",
    "CN: A+",
  ]);

  const [copiedImg, setCopiedImg] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Import query params or saved browser data on mount
  useEffect(() => {
    const qUni = searchParams.get("uni") as UniversitySlug | null;
    if (qUni && UNIVERSITIES.some((u) => u.slug === qUni)) {
      setUniversitySlug(qUni);
    }
    const qSgpa = searchParams.get("sgpa");
    const qCgpa = searchParams.get("cgpa");
    const qSem = searchParams.get("sem");
    const qName = searchParams.get("name");
    const qBranch = searchParams.get("branch");
    const qAtt = searchParams.get("att");

    if (qSgpa) setSgpa(qSgpa);
    if (qCgpa) setCgpa(qCgpa);
    if (qSem) setSemester(qSem);
    if (qName) setStudentName(qName);
    if (qBranch) setBranch(qBranch);
    if (qAtt) setAttendance(qAtt);

    // Populate grades from saved SGPA calculator if available
    const activeSlug =
      qUni && UNIVERSITIES.some((u) => u.slug === qUni) ? qUni : university.slug;
    const savedSubs = loadSubjects(activeSlug);
    if (savedSubs && savedSubs.length > 0) {
      setGradeSummary(
        savedSubs.slice(0, 4).map((s) => {
          const shortTitle =
            s.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .toUpperCase()
              .slice(0, 5) || "SUB";
          return `${s.name.length <= 10 ? s.name : shortTitle}: ${s.grade}`;
        })
      );
    }

    if (!qAtt) {
      const savedAtt = loadAttendanceCourses();
      if (savedAtt && savedAtt.length > 0) {
        const sumA = savedAtt.reduce((acc, c) => acc + c.attended, 0);
        const sumT = savedAtt.reduce((acc, c) => acc + c.total, 0);
        if (sumT > 0) {
          setAttendance(((sumA / sumT) * 100).toFixed(1));
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const regulation = university.regulations[0];
  const parsedCgpa = parseFloat(cgpa) || 0;
  const parsedSgpa = parseFloat(sgpa) || 0;
  const equivPct = cgpaToPercentage(parsedCgpa, regulation.cgpaOffset);

  const drawCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = format === "story" ? 1350 : 1080;
    canvas.width = W;
    canvas.height = H;

    // Color palettes
    const palettes: Record<
      CardTheme,
      {
        bg1: string;
        bg2: string;
        card: string;
        cardBorder: string;
        textPrimary: string;
        textMuted: string;
        accent: string;
        pillBg: string;
        pillText: string;
      }
    > = {
      obsidian: {
        bg1: "#090d1a",
        bg2: "#111827",
        card: "rgba(255,255,255,0.05)",
        cardBorder: "rgba(255,255,255,0.12)",
        textPrimary: "#f8fafc",
        textMuted: "#94a3b8",
        accent: university.accentHex === "#1d4ed8" ? "#60a5fa" : "#818cf8",
        pillBg: "rgba(255,255,255,0.08)",
        pillText: "#e2e8f0",
      },
      university: {
        bg1: university.accentHex,
        bg2: "#0f172a",
        card: "rgba(255,255,255,0.09)",
        cardBorder: "rgba(255,255,255,0.18)",
        textPrimary: "#ffffff",
        textMuted: "rgba(255,255,255,0.72)",
        accent: "#fde68a",
        pillBg: "rgba(255,255,255,0.14)",
        pillText: "#ffffff",
      },
      indigo: {
        bg1: "#312e81",
        bg2: "#0f172a",
        card: "rgba(255,255,255,0.08)",
        cardBorder: "rgba(255,255,255,0.16)",
        textPrimary: "#ffffff",
        textMuted: "#c7d2fe",
        accent: "#34d399",
        pillBg: "rgba(255,255,255,0.12)",
        pillText: "#f8fafc",
      },
      minimal: {
        bg1: "#f8fafc",
        bg2: "#eef2ff",
        card: "#ffffff",
        cardBorder: "#e2e8f0",
        textPrimary: "#0f172a",
        textMuted: "#64748b",
        accent: university.accentHex,
        pillBg: "#f1f5f9",
        pillText: "#0f172a",
      },
    };

    const p = palettes[theme];

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, p.bg1);
    bgGrad.addColorStop(1, p.bg2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative radial glow
    const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 20, W * 0.85, H * 0.15, 420);
    glow.addColorStop(
      0,
      theme === "minimal" ? "rgba(79,70,229,0.10)" : "rgba(255,255,255,0.10)"
    );
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Outer frame margin
    const pad = 64;
    const innerW = W - pad * 2;
    const innerH = H - pad * 2;

    roundRect(ctx, pad, pad, innerW, innerH, 36);
    ctx.fillStyle = p.card;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = p.cardBorder;
    ctx.stroke();

    const fontSans = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
    const fontMono = "'JetBrains Mono', ui-monospace, monospace";

    // Top row: Brand & University badge
    ctx.textBaseline = "middle";
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.arc(pad + 56, pad + 68, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = p.textPrimary;
    ctx.font = `700 28px ${fontSans}`;
    ctx.fillText("CampusCalc", pad + 80, pad + 68);

    // Semester pill on top right
    const badgeText = `${university.shortName.toUpperCase()} · ${semester.toUpperCase()}`;
    ctx.font = `700 20px ${fontMono}`;
    const bw = ctx.measureText(badgeText).width + 44;
    roundRect(ctx, W - pad - 48 - bw, pad + 44, bw, 48, 24);
    ctx.fillStyle = p.pillBg;
    ctx.fill();
    ctx.fillStyle = p.pillText;
    ctx.fillText(badgeText, W - pad - 48 - bw + 22, pad + 69);

    // Divider line
    ctx.strokeStyle = p.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad + 48, pad + 124);
    ctx.lineTo(W - pad - 48, pad + 124);
    ctx.stroke();

    // Student Identity
    const contentTop = format === "story" ? pad + 200 : pad + 168;
    ctx.fillStyle = p.textMuted;
    ctx.font = `600 24px ${fontSans}`;
    ctx.fillText(branch || "Engineering Undergraduate", pad + 48, contentTop);

    ctx.fillStyle = p.textPrimary;
    ctx.font = `800 54px ${fontSans}`;
    ctx.fillText(
      showName && studentName.trim() ? studentName.trim() : "Semester Wrap-Up",
      pad + 48,
      contentTop + (format === "story" ? 62 : 56)
    );

    // Big SGPA Hero block
    const heroY = format === "story" ? contentTop + 144 : contentTop + 110;
    const heroH = format === "story" ? 290 : 230;
    roundRect(ctx, pad + 48, heroY, innerW - 96, heroH, 28);
    ctx.fillStyle =
      theme === "minimal" ? "#f8fafc" : "rgba(0,0,0,0.22)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = p.cardBorder;
    ctx.stroke();

    ctx.fillStyle = p.textMuted;
    ctx.font = `700 21px ${fontSans}`;
    ctx.fillText("SEMESTER GPA (SGPA)", pad + 92, heroY + (format === "story" ? 56 : 48));

    ctx.fillStyle = p.accent;
    ctx.font = `800 ${format === "story" ? 132 : 112}px ${fontMono}`;
    ctx.fillText(parsedSgpa.toFixed(2), pad + 88, heroY + (format === "story" ? 160 : 132));

    ctx.fillStyle = p.textMuted;
    ctx.font = `500 28px ${fontMono}`;
    ctx.fillText("/ 10.00", pad + (format === "story" ? 440 : 390), heroY + (format === "story" ? 176 : 146));

    // Classification tag
    const statusLine =
      parsedSgpa >= 9
        ? "★ OUTSTANDING SEMESTER"
        : parsedSgpa >= 7.5
          ? "FIRST CLASS DISTINCTION"
          : parsedSgpa >= 6
            ? "FIRST CLASS"
            : "PASSED & PROGRESSING";
    ctx.fillStyle = p.textPrimary;
    ctx.font = `700 21px ${fontSans}`;
    ctx.fillText(statusLine, pad + 92, heroY + heroH - (format === "story" ? 44 : 36));

    // Stats Row (3 cards)
    const statsY = heroY + heroH + (format === "story" ? 38 : 30);
    const gap = 24;
    const boxW = (innerW - 96 - gap * 2) / 3;
    const boxH = format === "story" ? 172 : 148;

    const stats = [
      { label: "CGPA", value: parsedCgpa.toFixed(2), sub: "Cumulative" },
      { label: "PERCENTAGE", value: `${equivPct.toFixed(1)}%`, sub: regulation.cgpaFormulaLabel },
      { label: "ATTENDANCE", value: `${parseFloat(attendance || "0").toFixed(1)}%`, sub: `Min ${university.attendanceMin}%` },
    ];

    stats.forEach((st, idx) => {
      const bx = pad + 48 + idx * (boxW + gap);
      roundRect(ctx, bx, statsY, boxW, boxH, 22);
      ctx.fillStyle = p.pillBg;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = p.cardBorder;
      ctx.stroke();

      ctx.fillStyle = p.textMuted;
      ctx.font = `700 18px ${fontSans}`;
      ctx.fillText(st.label, bx + 28, statsY + 38);

      ctx.fillStyle = p.textPrimary;
      ctx.font = `800 42px ${fontMono}`;
      ctx.fillText(st.value, bx + 28, statsY + (format === "story" ? 96 : 84));

      ctx.fillStyle = p.textMuted;
      ctx.font = `500 16px ${fontMono}`;
      ctx.fillText(st.sub, bx + 28, statsY + boxH - 26);
    });

    // Grade Pills Row
    const pillsY = statsY + boxH + (format === "story" ? 54 : 36);
    ctx.fillStyle = p.textMuted;
    ctx.font = `700 18px ${fontSans}`;
    ctx.fillText("HIGHLIGHTS", pad + 48, pillsY);

    let px = pad + 48;
    const py = pillsY + 26;
    ctx.font = `600 22px ${fontMono}`;
    gradeSummary.slice(0, 4).forEach((item) => {
      const tw = ctx.measureText(item).width + 38;
      if (px + tw > W - pad - 48) return;
      roundRect(ctx, px, py, tw, 50, 14);
      ctx.fillStyle = p.pillBg;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = p.cardBorder;
      ctx.stroke();
      ctx.fillStyle = p.pillText;
      ctx.fillText(item, px + 19, py + 26);
      px += tw + 14;
    });

    if (format === "story" && note.trim()) {
      ctx.fillStyle = p.textPrimary;
      ctx.font = `600 28px ${fontSans}`;
      ctx.fillText(`“${note.trim()}”`, pad + 48, py + 118);
    }

    // Bottom footer strip
    const footY = H - pad - 50;
    ctx.strokeStyle = p.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad + 48, footY - 46);
    ctx.lineTo(W - pad - 48, footY - 46);
    ctx.stroke();

    ctx.fillStyle = p.textMuted;
    ctx.font = `500 22px ${fontSans}`;
    ctx.fillText(
      format === "square" && note.trim() ? note.trim() : `${university.name} · ${regulation.shortLabel}`,
      pad + 48,
      footY
    );

    ctx.fillStyle = p.accent;
    ctx.font = `700 22px ${fontMono}`;
    const brandUrl = "campuscalc.in";
    const uw = ctx.measureText(brandUrl).width;
    ctx.fillText(brandUrl, W - pad - 48 - uw, footY);
  }, [
    attendance,
    branch,
    equivPct,
    format,
    gradeSummary,
    note,
    parsedCgpa,
    parsedSgpa,
    regulation.cgpaFormulaLabel,
    regulation.shortLabel,
    semester,
    showName,
    studentName,
    theme,
    university.accentHex,
    university.attendanceMin,
    university.name,
    university.shortName,
  ]);

  useEffect(() => {
    drawCard();
  }, [drawCard]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `campuscalc-${university.slug}-${semester.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !navigator.clipboard || typeof ClipboardItem === "undefined") {
      handleDownload();
      return;
    }
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setCopiedImg(true);
        setTimeout(() => setCopiedImg(false), 1800);
      }, "image/png");
    } catch {
      handleDownload();
    }
  };

  const handleShareLink = () => {
    const params = new URLSearchParams({
      uni: university.slug,
      sgpa,
      cgpa,
      sem: semester,
      branch,
      att: attendance,
      ...(showName && studentName ? { name: studentName } : {}),
    });
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard?.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          Customize Your Semester Card
        </div>

        {/* University */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            University
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {UNIVERSITIES.map((u) => (
              <button
                key={u.slug}
                type="button"
                onClick={() => setUniversitySlug(u.slug)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                  u.slug === university.slug
                    ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: u.accentHex }}
                />
                {u.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Theme & Format */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Card Theme
            </span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as CardTheme)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="obsidian">Midnight Obsidian</option>
              <option value="university">{university.shortName} Branded</option>
              <option value="indigo">Indigo Gradient</option>
              <option value="minimal">Clean Light</option>
            </select>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Size / Format
            </span>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as CardFormat)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="square">Square (1080×1080)</option>
              <option value="story">Story (1080×1350)</option>
            </select>
          </div>
        </div>

        {/* Name & toggle */}
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <label htmlFor="card-name" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Student Name
            </label>
            <label className="flex items-center gap-1.5 text-xs text-slate-500">
              <input
                type="checkbox"
                checked={showName}
                onChange={(e) => setShowName(e.target.checked)}
                className="rounded border-slate-300"
              />
              Show on card
            </label>
          </div>
          <input
            id="card-name"
            type="text"
            value={studentName}
            disabled={!showName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Branch / Degree
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium normal-case text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Semester Label
            <input
              type="text"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium normal-case text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            SGPA
            <input
              type="number"
              min={0}
              max={10}
              step={0.01}
              value={sgpa}
              onChange={(e) => setSgpa(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            CGPA
            <input
              type="number"
              min={0}
              max={10}
              step={0.01}
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Attend %
            <input
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-bold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
        </div>

        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Caption / Flex Note
          <input
            type="text"
            value={note}
            maxLength={54}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium normal-case text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>

        {/* Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={handleDownload}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" />
            Download Crisp PNG ({format === "story" ? "1080×1350" : "1080×1080"})
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopyImage}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {copiedImg ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Copied PNG
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Image
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleShareLink}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Share Link
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Live Canvas Preview */}
      <div className="flex flex-col items-center justify-start lg:col-span-7">
        <div className="w-full max-w-[540px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <canvas
            ref={canvasRef}
            className="h-auto w-full rounded-2xl"
            aria-label="Live preview of shareable semester card"
          />
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Rendered 100% locally on HTML5 Canvas — your grades never leave your device.
        </p>
      </div>
    </div>
  );
}
