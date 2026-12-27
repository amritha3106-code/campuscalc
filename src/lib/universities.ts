export type UniversitySlug =
  | "anna-university"
  | "vtu"
  | "jntu"
  | "srm"
  | "vit";

export interface GradePoint {
  grade: string;
  points: number;
  range: string;
  label: string;
}

export interface RegulationMarksRule {
  id: string;
  label: string;
  shortLabel: string;
  internalMax: number;
  externalMax: number;
  /** Raw exam paper max before scaling (e.g., VTU 100 scaled to 50, VIT 100 scaled to 40). Defaults to externalMax. */
  externalRawMax?: number;
  /** Minimum internal marks required to be eligible for external exam (0 if no gate). */
  minInternal: number;
  /** Minimum scaled external marks required to pass. */
  minExternal: number;
  /** Optional explicit raw minimum external marks (e.g., VIT 40/100 raw). */
  minExternalRaw?: number;
  /** Minimum combined total out of 100 required to pass. */
  minTotal: number;
  /** Formula display for CGPA to Percentage */
  cgpaFormulaLabel: string;
  /** Subtract offset before multiplying by 10 (e.g. 0, 0.5, 0.75) */
  cgpaOffset: number;
  /** Helper note specific to this regulation */
  note: string;
  /** Optional VIT-style sub-component helper */
  hasVitBreakdown?: boolean;
}

export interface UniversityFAQ {
  question: string;
  answer: string;
}

export interface SubjectPreset {
  name: string;
  credits: number;
  grade: string;
}

export interface UniversityConfig {
  slug: UniversitySlug;
  name: string;
  shortName: string;
  location: string;
  accentHex: string;
  accentSoftBg: string;
  accentTextClass: string;
  accentBadgeClass: string;
  tagline: string;
  overview: string;
  attendanceMin: number;
  attendanceCondonationMin: number;
  attendancePolicyNote: string;
  attendanceDetentionGrade: string;
  defaultRegulationId: string;
  regulations: RegulationMarksRule[];
  grades: GradePoint[];
  passGradeLabel: string;
  minDegreeCgpa: number;
  sampleSubjects: SubjectPreset[];
  faqs: UniversityFAQ[];
  seoTitle: string;
  seoDescription: string;
  highlights: string[];
}

export const UNIVERSITIES: UniversityConfig[] = [
  {
    slug: "anna-university",
    name: "Anna University",
    shortName: "Anna Univ",
    location: "Chennai, Tamil Nadu",
    accentHex: "#be123c",
    accentSoftBg: "rgba(190, 18, 60, 0.1)",
    accentTextClass: "text-rose-700 dark:text-rose-400",
    accentBadgeClass:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900",
    tagline: "Regulation 2021 & 2017 · CBCS 10-Point Scale",
    overview:
      "Anna University follows a 10-point Choice Based Credit System (CBCS) across affiliated engineering colleges in Tamil Nadu. Under both Regulation 2017 and Regulation 2021, GPA and CGPA convert directly to percentage by multiplying by 10. Passing a theory course requires meeting both the 45% end-semester minimum and the 50% overall aggregate threshold.",
    attendanceMin: 75,
    attendanceCondonationMin: 65,
    attendancePolicyNote:
      "Students need at least 75% overall attendance in a semester. Attendance between 65% and 74.9% may be condoned on valid medical grounds with a Principal recommendation and prescribed fee. Below 65% results in an SA (Shortage of Attendance) grade requiring semester repetition.",
    attendanceDetentionGrade: "SA (Shortage of Attendance)",
    defaultRegulationId: "anna-r2021",
    regulations: [
      {
        id: "anna-r2021",
        label: "Regulation 2021 (40:60)",
        shortLabel: "R-2021",
        internalMax: 40,
        externalMax: 60,
        externalRawMax: 100,
        minInternal: 0,
        minExternal: 27,
        minExternalRaw: 45,
        minTotal: 50,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        note: "R-2021 splits theory courses into 40 internal marks (2 tests + assignments) and 60 external marks (end-sem paper of 100 scaled to 60). You must score at least 27/60 external (45%) AND 50/100 overall.",
      },
      {
        id: "anna-r2017",
        label: "Regulation 2017 (20:80)",
        shortLabel: "R-2017",
        internalMax: 20,
        externalMax: 80,
        externalRawMax: 100,
        minInternal: 0,
        minExternal: 36,
        minExternalRaw: 45,
        minTotal: 50,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        note: "R-2017 splits theory courses into 20 internal marks and 80 external marks (end-sem paper of 100 scaled to 80). Minimum pass requires 36/80 external (45%) AND 50/100 combined.",
      },
    ],
    grades: [
      { grade: "O", points: 10, range: "91–100", label: "Outstanding" },
      { grade: "A+", points: 9, range: "81–90", label: "Excellent" },
      { grade: "A", points: 8, range: "71–80", label: "Very Good" },
      { grade: "B+", points: 7, range: "61–70", label: "Good" },
      { grade: "B", points: 6, range: "51–60", label: "Average" },
      { grade: "C", points: 5, range: "41–50", label: "Satisfactory / Pass" },
      { grade: "RA / U", points: 0, range: "< 41", label: "Re-appearance (Fail)" },
    ],
    passGradeLabel: "C (5 pts)",
    minDegreeCgpa: 5.0,
    sampleSubjects: [
      { name: "Data Structures & Algorithms", credits: 4, grade: "A+" },
      { name: "Database Management Systems", credits: 3, grade: "O" },
      { name: "Operating Systems", credits: 4, grade: "A" },
      { name: "Computer Networks", credits: 3, grade: "A+" },
      { name: "Discrete Mathematics", credits: 4, grade: "B+" },
      { name: "Algorithms Lab", credits: 2, grade: "O" },
    ],
    highlights: [
      "CGPA × 10 official conversion",
      "R-2021 (40:60) & R-2017 (20:80) split",
      "75% min attendance · 65% medical condonation",
      "Min 45% external + 50/100 overall to pass",
    ],
    faqs: [
      {
        question: "How is Anna University CGPA converted to percentage?",
        answer:
          "Under Anna University Regulations 2013, 2017, and 2021, the standard formula is Percentage = CGPA × 10. For example, an 8.25 CGPA equals 82.5%.",
      },
      {
        question:
          "What is the minimum external mark to pass Anna University R-2021?",
        answer:
          "In Regulation 2021 theory papers (40 internal + 60 external), you must score at least 27 out of 60 in the end-semester exam (45% of 60, i.e., 45/100 raw) and at least 50 out of 100 combined.",
      },
      {
        question:
          "If I score 38/40 in internals, do I still need 27/60 in the external exam?",
        answer:
          "Yes. Anna University enforces the external minimum independently. Even with 38/40 internal marks, scoring below 27/60 in the external exam results in an RA/U grade.",
      },
      {
        question: "What happens if Anna University attendance drops below 75%?",
        answer:
          "Attendance between 65% and 74.9% may be condoned on documented medical grounds. Falling below 65% leads to an SA (Shortage of Attendance) grade and you cannot write end-semester exams.",
      },
    ],
    seoTitle:
      "Anna University CGPA to Percentage, Attendance & Passing Marks Calculator (R-2021 / R-2017)",
    seoDescription:
      "Free Anna University calculator hub for R-2021 and R-2017 students. Convert CGPA to percentage (×10), calculate SGPA, track 75% attendance bunks, and check internal/external passing marks.",
  },
  {
    slug: "vtu",
    name: "Visvesvaraya Technological University (VTU)",
    shortName: "VTU",
    location: "Belagavi, Karnataka",
    accentHex: "#1d4ed8",
    accentSoftBg: "rgba(29, 78, 216, 0.1)",
    accentTextClass: "text-blue-700 dark:text-blue-400",
    accentBadgeClass:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900",
    tagline: "2022/2021 Scheme & 2018 Scheme · Strict 85% Attendance",
    overview:
      "VTU updated its percentage conversion rule starting with the 2021 and 2022 schemes to direct multiplication (CGPA × 10), replacing the older 2018 scheme formula ((CGPA − 0.75) × 10). VTU is also known for its strict 85% per-subject attendance rule and mandatory 40% CIE eligibility gate before writing the Semester End Examination (SEE).",
    attendanceMin: 85,
    attendanceCondonationMin: 75,
    attendancePolicyNote:
      "VTU requires 85% attendance in EACH individual subject (not aggregate). A shortage down to 75% can be condoned by the Vice-Chancellor on valid medical or university-representation grounds. Below 75% leads to NSAR/DX status, barring you from writing that subject's SEE.",
    attendanceDetentionGrade: "NSAR / DX (Not Satisfied Attendance)",
    defaultRegulationId: "vtu-2022",
    regulations: [
      {
        id: "vtu-2022",
        label: "2022 / 2021 Scheme (CGPA × 10)",
        shortLabel: "2022 Scheme",
        internalMax: 50,
        externalMax: 50,
        externalRawMax: 100,
        minInternal: 20,
        minExternal: 18,
        minExternalRaw: 35,
        minTotal: 40,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        note: "CIE is 50 marks (min 20/50 required to write SEE). SEE paper is conducted for 100 marks (min 35/100 raw required) and scaled to 50. Combined CIE + SEE must be ≥ 40/100.",
      },
      {
        id: "vtu-2018",
        label: "2018 / 2015 Scheme ((CGPA − 0.75) × 10)",
        shortLabel: "2018 Scheme",
        internalMax: 40,
        externalMax: 60,
        externalRawMax: 100,
        minInternal: 16,
        minExternal: 21,
        minExternalRaw: 35,
        minTotal: 40,
        cgpaFormulaLabel: "(CGPA − 0.75) × 10",
        cgpaOffset: 0.75,
        note: "Older 2018 scheme uses 40 CIE (min 16/40) + 60 SEE (min 21/60 scaled, 35/100 raw) and converts CGPA via (CGPA − 0.75) × 10.",
      },
    ],
    grades: [
      { grade: "O", points: 10, range: "90–100", label: "Outstanding" },
      { grade: "A+", points: 9, range: "80–89", label: "Excellent" },
      { grade: "A", points: 8, range: "70–79", label: "Very Good" },
      { grade: "B+", points: 7, range: "60–69", label: "Good" },
      { grade: "B", points: 6, range: "55–59", label: "Above Average" },
      { grade: "C", points: 5, range: "50–54", label: "Average" },
      { grade: "P", points: 4, range: "40–49", label: "Pass" },
      { grade: "F", points: 0, range: "< 40", label: "Fail" },
    ],
    passGradeLabel: "P (4 pts)",
    minDegreeCgpa: 5.0,
    sampleSubjects: [
      { name: "Analysis & Design of Algorithms", credits: 4, grade: "A+" },
      { name: "Microcontrollers", credits: 4, grade: "A" },
      { name: "Database Management Systems", credits: 4, grade: "O" },
      { name: "Discrete Mathematical Structures", credits: 3, grade: "B+" },
      { name: "Artificial Intelligence", credits: 3, grade: "A+" },
      { name: "DBMS Lab", credits: 1, grade: "O" },
    ],
    highlights: [
      "2022 Scheme: CGPA × 10 · 2018: (CGPA − 0.75) × 10",
      "Strict 85% per-subject attendance rule",
      "Min 20/50 CIE gate to qualify for SEE",
      "Min 35/100 raw SEE + 40/100 total to pass",
    ],
    faqs: [
      {
        question: "Which VTU CGPA to percentage formula should I use?",
        answer:
          "Use Percentage = CGPA × 10 for the 2021 and 2022 schemes. If you belong to the 2015 or 2018 scheme, use Percentage = (CGPA − 0.75) × 10 as printed on your official VTU marks card.",
      },
      {
        question: "How much attendance is mandatory in VTU?",
        answer:
          "VTU requires a minimum of 85% attendance in each individual subject. Attendance between 75% and 84.9% may be condoned by the Vice-Chancellor on valid medical or official event grounds.",
      },
      {
        question: "What is the minimum CIE mark needed in VTU 2022 scheme?",
        answer:
          "You need at least 40% in Continuous Internal Evaluation (20 out of 50 marks) to be eligible to appear for the Semester End Exam (SEE).",
      },
      {
        question: "How many marks do I need in the VTU SEE exam paper to pass?",
        answer:
          "You need at least 35 out of 100 in the SEE question paper itself (scaled to 18/50), plus a combined CIE + SEE score of at least 40 out of 100.",
      },
    ],
    seoTitle:
      "VTU CGPA to Percentage Calculator (2022 & 2018 Scheme), 85% Attendance & CIE/SEE Marks",
    seoDescription:
      "Accurate VTU calculator for 2022, 2021, and 2018 schemes. Convert CGPA to percentage, check how many classes you can skip under the 85% rule, and calculate SEE marks needed to pass.",
  },
  {
    slug: "jntu",
    name: "JNTU (JNTUH / JNTUK)",
    shortName: "JNTU",
    location: "Hyderabad & Kakinada",
    accentHex: "#047857",
    accentSoftBg: "rgba(4, 120, 87, 0.1)",
    accentTextClass: "text-emerald-700 dark:text-emerald-400",
    accentBadgeClass:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900",
    tagline: "JNTUH R22 & R18 · JNTUK R20 Support",
    overview:
      "Jawaharlal Nehru Technological University Hyderabad (JNTUH) R18 and R22 regulations officially convert CGPA to percentage using (CGPA − 0.5) × 10. A major change in JNTUH R22 is the 40:60 internal-external split along with a strict 14/40 internal minimum gate — failing internals cancels the external exam score.",
    attendanceMin: 75,
    attendanceCondonationMin: 65,
    attendancePolicyNote:
      "JNTU enforces a 75% aggregate attendance requirement per semester. Attendance between 65% and 74.9% can be condoned by the college on medical grounds with a fine. Dropping below 65% leads to immediate semester detention.",
    attendanceDetentionGrade: "Detained (Repeat Semester)",
    defaultRegulationId: "jntuh-r22",
    regulations: [
      {
        id: "jntuh-r22",
        label: "JNTUH R22 (40:60 · Strict Internal Gate)",
        shortLabel: "R22",
        internalMax: 40,
        externalMax: 60,
        externalRawMax: 60,
        minInternal: 14,
        minExternal: 21,
        minTotal: 40,
        cgpaFormulaLabel: "(CGPA − 0.5) × 10",
        cgpaOffset: 0.5,
        note: "CRITICAL R22 RULE: You must score at least 14/40 in internals (35%) AND 21/60 in externals (35%) AND 40/100 overall. Scoring below 14 in internals cancels your external score.",
      },
      {
        id: "jntuh-r18",
        label: "JNTUH R18 (25:75)",
        shortLabel: "R18",
        internalMax: 25,
        externalMax: 75,
        externalRawMax: 75,
        minInternal: 0,
        minExternal: 26,
        minTotal: 40,
        cgpaFormulaLabel: "(CGPA − 0.5) × 10",
        cgpaOffset: 0.5,
        note: "R18 has no mandatory internal minimum gate, but you must score at least 26/75 (35%) in the external exam and 40/100 overall.",
      },
      {
        id: "jntuk-r20",
        label: "JNTUK R16/R19/R20 ((CGPA − 0.75) × 10)",
        shortLabel: "JNTUK",
        internalMax: 30,
        externalMax: 70,
        externalRawMax: 70,
        minInternal: 0,
        minExternal: 24,
        minTotal: 40,
        cgpaFormulaLabel: "(CGPA − 0.75) × 10",
        cgpaOffset: 0.75,
        note: "Always cross-check the footnote printed on the back of your CMM. Older JNTUK batches commonly use (CGPA − 0.75) × 10 with 30:70 internal/external marks.",
      },
    ],
    grades: [
      { grade: "O", points: 10, range: "90–100", label: "Outstanding" },
      { grade: "A+", points: 9, range: "80–89", label: "Excellent" },
      { grade: "A", points: 8, range: "70–79", label: "Very Good" },
      { grade: "B+", points: 7, range: "60–69", label: "Good" },
      { grade: "B", points: 6, range: "50–59", label: "Average" },
      { grade: "C", points: 5, range: "40–49", label: "Pass" },
      { grade: "F", points: 0, range: "< 40", label: "Fail" },
    ],
    passGradeLabel: "C (5 pts)",
    minDegreeCgpa: 5.0,
    sampleSubjects: [
      { name: "Data Structures", credits: 4, grade: "A+" },
      { name: "Computer Organization", credits: 3, grade: "A" },
      { name: "Object Oriented Programming", credits: 3, grade: "O" },
      { name: "Probability & Statistics", credits: 4, grade: "B+" },
      { name: "Operating Systems", credits: 3, grade: "A+" },
      { name: "Java Programming Lab", credits: 1.5, grade: "O" },
    ],
    highlights: [
      "JNTUH R18/R22: (CGPA − 0.5) × 10",
      "JNTUK legacy preset: (CGPA − 0.75) × 10",
      "R22 strict 14/40 internal minimum check",
      "75% attendance · 65% medical condonation",
    ],
    faqs: [
      {
        question: "What is the official JNTUH R22 & R18 CGPA to percentage formula?",
        answer:
          "According to JNTUH academic regulations, Percentage = (CGPA − 0.5) × 10. For example, a 7.50 CGPA converts to 70.00%.",
      },
      {
        question: "Does JNTUH R22 have a minimum internal pass mark?",
        answer:
          "Yes! Unlike R18, JNTUH R22 mandates at least 35% in internal exams (14 out of 40 marks). If you score less than 14 in internals, your external exam performance stands cancelled.",
      },
      {
        question: "How does JNTUK differ from JNTUH percentage conversion?",
        answer:
          "Many JNTUK regulations (R16/R19/R20) historically use (CGPA − 0.75) × 10, while newer batches sometimes follow (CGPA − 0.5) × 10. Always verify the formula printed on the reverse side of your CMM.",
      },
      {
        question: "What is the condonation limit for JNTU attendance?",
        answer:
          "75% attendance is required. Between 65% and 74.9%, condonation may be granted with medical proof and a prescribed fee. Below 65% results in semester detention.",
      },
    ],
    seoTitle:
      "JNTU CGPA to Percentage Calculator (JNTUH R22, R18 & JNTUK), Attendance & Pass Marks",
    seoDescription:
      "Calculate JNTUH R22/R18 and JNTUK percentage from CGPA ((CGPA − 0.5) × 10), check the 14/40 R22 internal gate, external marks needed to pass, and 75% attendance bunks.",
  },
  {
    slug: "srm",
    name: "SRM IST",
    shortName: "SRM",
    location: "Kattankulathur, Chennai",
    accentHex: "#b45309",
    accentSoftBg: "rgba(180, 83, 9, 0.1)",
    accentTextClass: "text-amber-700 dark:text-amber-400",
    accentBadgeClass:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
    tagline: "60:40 CLA Evaluation · 50% Pass Threshold",
    overview:
      "SRM Institute of Science and Technology (SRM IST) follows a 10-point grading system where CGPA converts directly via CGPA × 10. Theory courses typically follow a 60:40 split between Continuous Learning Assessments (CLA internals) and the End-Semester Examination, requiring 50% overall to pass.",
    attendanceMin: 75,
    attendanceCondonationMin: 65,
    attendancePolicyNote:
      "SRM enforces a strict 75% minimum attendance in every individual course. Shortage between 65% and 74.9% may receive medical concession on approved grounds. Falling below 65% results in a detention / I grade and requires re-enrolling in the course.",
    attendanceDetentionGrade: "I / Detention (Repeat Course)",
    defaultRegulationId: "srm-60-40",
    regulations: [
      {
        id: "srm-60-40",
        label: "SRM Theory 60:40 (CLA 60 + End-Sem 40)",
        shortLabel: "60:40",
        internalMax: 60,
        externalMax: 40,
        externalRawMax: 100,
        minInternal: 0,
        minExternal: 20,
        minExternalRaw: 50,
        minTotal: 50,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        note: "SRM requires at least 50/100 overall (Grade C) to pass. The end-semester exam (often out of 100) scales to 40 marks, with typical external floor of 20/40 (50%).",
      },
      {
        id: "srm-50-50",
        label: "SRM Alternate 50:50 Split",
        shortLabel: "50:50",
        internalMax: 50,
        externalMax: 50,
        externalRawMax: 100,
        minInternal: 0,
        minExternal: 25,
        minExternalRaw: 50,
        minTotal: 50,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        note: "Some lab-integrated or older courses use a 50:50 internal/external split requiring 50/100 total to clear.",
      },
    ],
    grades: [
      { grade: "O", points: 10, range: "91–100", label: "Outstanding" },
      { grade: "A+", points: 9, range: "81–90", label: "Excellent" },
      { grade: "A", points: 8, range: "71–80", label: "Very Good" },
      { grade: "B+", points: 7, range: "61–70", label: "Good" },
      { grade: "B", points: 6, range: "56–60", label: "Above Average" },
      { grade: "C", points: 5, range: "50–55", label: "Average / Pass" },
      { grade: "F", points: 0, range: "< 50", label: "Fail / Backlog" },
    ],
    passGradeLabel: "C (5 pts)",
    minDegreeCgpa: 5.0,
    sampleSubjects: [
      { name: "Data Structures & Algorithms", credits: 4, grade: "O" },
      { name: "Operating Systems", credits: 3, grade: "A+" },
      { name: "Computer Organization", credits: 4, grade: "A" },
      { name: "Transforms & Boundary Values", credits: 4, grade: "A+" },
      { name: "Software Engineering", credits: 3, grade: "O" },
      { name: "Professional Ethics", credits: 2, grade: "O" },
    ],
    highlights: [
      "CGPA × 10 direct conversion",
      "60:40 CLA internal & end-semester calculator",
      "Minimum 50% (Grade C) required to pass",
      "75% per-course attendance tracker",
    ],
    faqs: [
      {
        question: "How do I convert SRM CGPA to percentage?",
        answer:
          "SRM IST uses the direct formula Percentage = CGPA × 10. For instance, an 8.6 CGPA equals 86%.",
      },
      {
        question: "What are the minimum passing marks at SRM IST?",
        answer:
          "You need at least 50% overall (Grade C, 50 out of 100 combined) to pass a course. For standard 60:40 theory courses, aim for at least 20/40 in the scaled end-semester component as well.",
      },
      {
        question: "Is SRM's 75% attendance rule aggregate or per subject?",
        answer:
          "SRM tracks attendance per individual course. You must stay at or above 75% in each theory and lab subject to avoid an I (Incomplete) / detention status.",
      },
    ],
    seoTitle:
      "SRM CGPA to Percentage, SGPA, Attendance & Internal Marks Calculator (60:40)",
    seoDescription:
      "Fast SRM IST calculator for KTR and all campuses. Convert CGPA to percentage (×10), plan your 75% attendance bunks, and compute end-sem marks needed from your 60-mark CLA internals.",
  },
  {
    slug: "vit",
    name: "VIT Vellore",
    shortName: "VIT",
    location: "Vellore, Chennai, AP & Bhopal",
    accentHex: "#6d28d9",
    accentSoftBg: "rgba(109, 40, 217, 0.1)",
    accentTextClass: "text-violet-700 dark:text-violet-400",
    accentBadgeClass:
      "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-900",
    tagline: "FFCS Relative Grading · CAT-1 + CAT-2 + DA + FAT",
    overview:
      "Vellore Institute of Technology (VIT) uses the Fully Flexible Credit System (FFCS) with a 10-point S-to-F grading scale. Officially certified by the Office of the Controller of Examinations, VIT converts CGPA directly via CGPA × 10. Theory evaluation combines CAT-1 (15%), CAT-2 (15%), DA/Quizzes (30%), and FAT (40%).",
    attendanceMin: 75,
    attendanceCondonationMin: 65,
    attendancePolicyNote:
      "VIT enforces a strict 75% attendance rule per registered course (theory and lab separately). 9-pointer students may qualify for specific exemptions on some campuses — always confirm on VTOP! Dropping below 75% (without approved medical condonation down to 65%) results in an N grade (debarred from FAT).",
    attendanceDetentionGrade: "N Grade (Debarred from FAT)",
    defaultRegulationId: "vit-ffcs",
    regulations: [
      {
        id: "vit-ffcs",
        label: "VIT FFCS Theory (CAT-1 15 + CAT-2 15 + DA 30 + FAT 40)",
        shortLabel: "FFCS 60:40",
        internalMax: 60,
        externalMax: 40,
        externalRawMax: 100,
        minInternal: 0,
        minExternal: 16,
        minExternalRaw: 40,
        minTotal: 50,
        cgpaFormulaLabel: "CGPA × 10",
        cgpaOffset: 0,
        hasVitBreakdown: true,
        note: "CRITICAL VIT RULE: You MUST score at least 40/100 raw marks in FAT (16/40 scaled weightage) AND meet the overall pass threshold (~50/100, adjusted slightly under relative grading).",
      },
    ],
    grades: [
      { grade: "S", points: 10, range: "≥ 90*", label: "Outstanding" },
      { grade: "A", points: 9, range: "80–89*", label: "Excellent" },
      { grade: "B", points: 8, range: "70–79*", label: "Very Good" },
      { grade: "C", points: 7, range: "60–69*", label: "Good" },
      { grade: "D", points: 6, range: "55–59*", label: "Average" },
      { grade: "E", points: 5, range: "50–54*", label: "Pass" },
      { grade: "F / N", points: 0, range: "< 50*", label: "Fail / Debarred" },
    ],
    passGradeLabel: "E (5 pts)",
    minDegreeCgpa: 5.0,
    sampleSubjects: [
      { name: "Data Structures & Algorithms", credits: 4, grade: "S" },
      { name: "Database Systems", credits: 4, grade: "A" },
      { name: "Operating Systems", credits: 4, grade: "A" },
      { name: "Discrete Mathematics", credits: 4, grade: "B" },
      { name: "Computer Architecture", credits: 3, grade: "S" },
      { name: "STS Soft Skills", credits: 1.5, grade: "S" },
    ],
    highlights: [
      "CGPA × 10 officially certified by CoE",
      "Built-in CAT-1, CAT-2 & DA weightage calculator",
      "40/100 raw FAT minimum pass check",
      "75% FFCS course attendance & bunk planner",
    ],
    faqs: [
      {
        question: "What is VIT's official CGPA to percentage formula?",
        answer:
          "Certified by the VIT Office of the Controller of Examinations, Percentage = CGPA × 10. For example, 8.95 CGPA equals 89.50%.",
      },
      {
        question: "How are CAT-1, CAT-2, DA, and FAT weighted at VIT?",
        answer:
          "CAT-1 (out of 50) counts for 15%, CAT-2 (out of 50) counts for 15%, Digital Assignments/Quizzes count for 30% (total 60% internal), and FAT (out of 100) counts for 40%.",
      },
      {
        question: "What is the minimum FAT mark needed to pass at VIT?",
        answer:
          "Regardless of your CAT and DA marks, you must score at least 40 out of 100 raw marks in the FAT exam (16/40 weightage) and meet the overall pass threshold (~50/100, subject to relative grading).",
      },
      {
        question: "Do grade ranges differ in VIT relative grading?",
        answer:
          "Yes! The * ranges shown reflect typical absolute benchmarks; in standard class sizes, VIT assigns S/A/B/C/D/E grades based on the class mean and standard deviation.",
      },
    ],
    seoTitle:
      "VIT CGPA to Percentage, GPA (FFCS), CAT/FAT Marks & Attendance Calculator",
    seoDescription:
      "Built for VIT Vellore, Chennai, AP & Bhopal students. Convert CGPA to percentage (×10), calculate CAT-1/CAT-2/DA weightage & minimum FAT marks, and track 75% FFCS attendance.",
  },
];

export const UNIVERSITY_MAP: Record<UniversitySlug, UniversityConfig> =
  UNIVERSITIES.reduce(
    (acc, uni) => {
      acc[uni.slug] = uni;
      return acc;
    },
    {} as Record<UniversitySlug, UniversityConfig>
  );

export function getUniversityBySlug(slug: string): UniversityConfig | undefined {
  return UNIVERSITIES.find((u) => u.slug === slug);
}
