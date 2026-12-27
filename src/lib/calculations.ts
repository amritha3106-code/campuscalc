import { RegulationMarksRule, UniversityConfig } from "./universities";

export function cgpaToPercentage(cgpa: number, offset: number): number {
  const safe = Math.max(0, Math.min(10, Number.isFinite(cgpa) ? cgpa : 0));
  if (safe === 0) return 0;
  return Math.max(0, Math.min(100, (safe - offset) * 10));
}

export function percentageToCgpa(percentage: number, offset: number): number {
  const safe = Math.max(
    0,
    Math.min(100, Number.isFinite(percentage) ? percentage : 0)
  );
  if (safe === 0) return 0;
  return Math.max(0, Math.min(10, safe / 10 + offset));
}

export function getClassificationLabel(percentage: number): {
  label: string;
  tone: "emerald" | "indigo" | "amber" | "rose";
} {
  if (percentage >= 75) return { label: "First Class with Distinction", tone: "emerald" };
  if (percentage >= 60) return { label: "First Class", tone: "indigo" };
  if (percentage >= 50) return { label: "Second Class / Pass", tone: "amber" };
  return { label: "Below Pass Threshold", tone: "rose" };
}

export interface SubjectRow {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

export function calculateSgpa(
  subjects: SubjectRow[],
  uni: UniversityConfig
): { sgpa: number; totalCredits: number; earnedCredits: number; weightedPoints: number } {
  const gradeMap = new Map(uni.grades.map((g) => [g.grade, g.points]));
  let totalCredits = 0;
  let earnedCredits = 0;
  let weightedPoints = 0;

  for (const sub of subjects) {
    const c = Number(sub.credits) || 0;
    if (c <= 0) continue;
    const pts = gradeMap.get(sub.grade) ?? 0;
    totalCredits += c;
    if (pts > 0) earnedCredits += c;
    weightedPoints += c * pts;
  }

  return {
    sgpa: totalCredits > 0 ? weightedPoints / totalCredits : 0,
    totalCredits,
    earnedCredits,
    weightedPoints,
  };
}

export interface AttendanceStatus {
  currentPercent: number;
  status: "safe" | "condonation" | "detained";
  canSkip: number;
  mustAttend: number;
  nextClassIfPresent: number;
  nextClassIfAbsent: number;
  classesNeededForCondonation: number;
}

export function calculateAttendance(
  attended: number,
  total: number,
  targetPercent: number,
  condonationMin: number
): AttendanceStatus {
  const a = Math.max(0, Math.floor(attended));
  const t = Math.max(a, Math.floor(total));
  const target = Math.max(1, Math.min(99, targetPercent)) / 100;
  const cond = Math.max(1, Math.min(targetPercent, condonationMin)) / 100;

  if (t === 0) {
    return {
      currentPercent: 100,
      status: "safe",
      canSkip: 0,
      mustAttend: 0,
      nextClassIfPresent: 100,
      nextClassIfAbsent: 0,
      classesNeededForCondonation: 0,
    };
  }

  const currentPercent = (a / t) * 100;
  const nextClassIfPresent = ((a + 1) / (t + 1)) * 100;
  const nextClassIfAbsent = (a / (t + 1)) * 100;

  let canSkip = 0;
  let mustAttend = 0;

  if (a / t >= target) {
    // a / (t + x) >= target => x <= a/target - t
    canSkip = Math.max(0, Math.floor(a / target - t + 1e-9));
  } else {
    // (a + x) / (t + x) >= target => x >= (target*t - a) / (1 - target)
    mustAttend = Math.max(0, Math.ceil((target * t - a) / (1 - target) - 1e-9));
  }

  let classesNeededForCondonation = 0;
  if (a / t < cond) {
    classesNeededForCondonation = Math.max(
      0,
      Math.ceil((cond * t - a) / (1 - cond) - 1e-9)
    );
  }

  const status: AttendanceStatus["status"] =
    currentPercent >= targetPercent - 1e-6
      ? "safe"
      : currentPercent >= condonationMin - 1e-6
        ? "condonation"
        : "detained";

  return {
    currentPercent,
    status,
    canSkip,
    mustAttend,
    nextClassIfPresent,
    nextClassIfAbsent,
    classesNeededForCondonation,
  };
}

export interface TargetScoreRow {
  label: string;
  targetTotal: number;
  requiredScaled: number;
  requiredRaw: number;
  achievable: boolean;
  alreadySecured: boolean;
}

export interface MarksAnalysis {
  internalMarks: number;
  internalPercent: number;
  internalFailed: boolean;
  minExternalScaled: number;
  minExternalRaw: number;
  maxPossibleTotal: number;
  passImpossible: boolean;
  targets: TargetScoreRow[];
}

export function analyzeMarks(
  internalMarks: number,
  rule: RegulationMarksRule
): MarksAnalysis {
  const internal = Math.max(0, Math.min(rule.internalMax, internalMarks));
  const rawMax = rule.externalRawMax ?? rule.externalMax;
  const scaleFactor = rawMax / rule.externalMax;

  const internalFailed = rule.minInternal > 0 && internal < rule.minInternal;

  // Minimum external required to satisfy BOTH external gate and total minimum
  const neededForTotal = Math.max(0, rule.minTotal - internal);
  const minExternalScaled = Math.max(rule.minExternal, neededForTotal);
  const minExternalRawFromScaled = minExternalScaled * scaleFactor;
  const minExternalRaw = Math.max(
    rule.minExternalRaw ?? 0,
    minExternalRawFromScaled
  );

  // Align scaled back up if minExternalRaw dictates higher
  const finalMinScaled = Math.max(minExternalScaled, minExternalRaw / scaleFactor);
  const maxPossibleTotal = internal + rule.externalMax;
  const passImpossible = internalFailed || finalMinScaled > rule.externalMax + 1e-6;

  const presets = [
    { label: "Pass", total: rule.minTotal },
    { label: "First Class", total: 60 },
    { label: "Very Good", total: 70 },
    { label: "Distinction", total: 75 },
    { label: "Excellent (A+)", total: 80 },
    { label: "Outstanding (O/S)", total: 90 },
  ].filter((p, idx, arr) => idx === 0 || p.total > arr[0].total);

  const targets: TargetScoreRow[] = presets.map((p) => {
    const reqForTotal = Math.max(0, p.total - internal);
    const floorScaled = Math.max(
      rule.minExternal,
      (rule.minExternalRaw ?? 0) / scaleFactor
    );
    const requiredScaled = Math.max(floorScaled, reqForTotal);
    const requiredRaw = requiredScaled * scaleFactor;
    const achievable = !internalFailed && requiredScaled <= rule.externalMax + 1e-6;
    const alreadySecured = !internalFailed && reqForTotal <= 0 && p.total > rule.minTotal;
    return {
      label: p.label,
      targetTotal: p.total,
      requiredScaled: Math.min(requiredScaled, rule.externalMax + 1),
      requiredRaw,
      achievable,
      alreadySecured,
    };
  });

  return {
    internalMarks: internal,
    internalPercent: rule.internalMax > 0 ? (internal / rule.internalMax) * 100 : 0,
    internalFailed,
    minExternalScaled: finalMinScaled,
    minExternalRaw,
    maxPossibleTotal,
    passImpossible,
    targets,
  };
}
