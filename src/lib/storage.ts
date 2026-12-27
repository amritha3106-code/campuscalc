import { UniversitySlug } from "./universities";
import { SubjectRow } from "./calculations";

export interface SavedSemester {
  id: string;
  label: string;
  credits: number;
  sgpa: number;
}

export interface TrackedCourseAttendance {
  id: string;
  name: string;
  attended: number;
  total: number;
}

export interface SavedInternalSubject {
  id: string;
  name: string;
  internalMarks: number;
}

const KEYS = {
  university: "campuscalc_uni_v1",
  theme: "campuscalc_theme_v1",
  subjects: (uni: UniversitySlug) => `campuscalc_subjects_${uni}_v1`,
  semesters: (uni: UniversitySlug) => `campuscalc_semesters_${uni}_v1`,
  attendance: "campuscalc_attendance_courses_v1",
  internals: (uni: UniversitySlug) => `campuscalc_internals_${uni}_v1`,
};

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

export function loadUniversity(): UniversitySlug | null {
  if (!canUseStorage()) return null;
  try {
    const val = window.localStorage.getItem(KEYS.university);
    if (
      val === "anna-university" ||
      val === "vtu" ||
      val === "jntu" ||
      val === "srm" ||
      val === "vit"
    ) {
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveUniversity(uni: UniversitySlug) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(KEYS.university, uni);
  } catch {
    // ignore quota errors
  }
}

export function loadSubjects(uni: UniversitySlug): SubjectRow[] | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(KEYS.subjects(uni));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSubjects(uni: UniversitySlug, subjects: SubjectRow[]) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(KEYS.subjects(uni), JSON.stringify(subjects));
  } catch {
    // ignore
  }
}

export function loadSemesters(uni: UniversitySlug): SavedSemester[] | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(KEYS.semesters(uni));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSemesters(uni: UniversitySlug, semesters: SavedSemester[]) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(KEYS.semesters(uni), JSON.stringify(semesters));
  } catch {
    // ignore
  }
}

export function loadAttendanceCourses(): TrackedCourseAttendance[] | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(KEYS.attendance);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveAttendanceCourses(courses: TrackedCourseAttendance[]) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(KEYS.attendance, JSON.stringify(courses));
  } catch {
    // ignore
  }
}

export function loadInternals(uni: UniversitySlug): SavedInternalSubject[] | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(KEYS.internals(uni));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveInternals(uni: UniversitySlug, items: SavedInternalSubject[]) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(KEYS.internals(uni), JSON.stringify(items));
  } catch {
    // ignore
  }
}
