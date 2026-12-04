import type { StudentDetails } from "../types/kiet";

export interface ExamSlot {
  date: string; // "YYYY-MM-DD"
  day: string;
  time: string;
  subjectCode: string;
  subjectName: string;
  mode?: string;
}

export interface StudentExamInfo {
  degree: string;
  semester: number;
  branch: string;
  examSlots: ExamSlot[];
  examDates: Set<string>;
  allExcludedDates: Set<string>;
}

/**
 * Odd Semester 2026-27 end-of-semester timeline:
 * - Dec 9, 2026 is the last day of regular college classes.
 * - Dec 10–13, 2026 is the Preparation Break (no regular classes).
 * - Dec 14–31, 2026 is End Semester Examination (ESE).
 */
export const LAST_CLASS_DATE = "2026-12-09";
export const PREP_BREAK_START = "2026-12-10";
export const PREP_BREAK_END = "2026-12-13";
export const ESE_START_DATE = "2026-12-14";
export const ESE_END_DATE = "2026-12-31";

/**
 * Universal holidays/off-days when no classes take place across the entire college.
 */
export const GLOBAL_HOLIDAYS: Record<string, string> = {
  "2026-11-06": "No Classes (College Off)",
  "2026-12-10": "Prep Break (No Classes)",
  "2026-12-11": "Prep Break (No Classes)",
  "2026-12-12": "Prep Break (No Classes)",
  "2026-12-13": "Prep Break (No Classes)",
};

export type AcademicPhase =
  | { kind: "holiday"; label: string }
  | { kind: "prep_break"; label: string }
  | { kind: "ese_window"; label: string }
  | { kind: "semester_over"; label: string }
  | { kind: "regular"; label: string };

export function getAcademicPhaseForDate(dateIso: string): AcademicPhase {
  if (dateIso === "2026-11-06") {
    return { kind: "holiday", label: GLOBAL_HOLIDAYS[dateIso] };
  }
  if (dateIso >= PREP_BREAK_START && dateIso <= PREP_BREAK_END) {
    return { kind: "prep_break", label: "Prep Break (No Classes)" };
  }
  if (dateIso >= ESE_START_DATE && dateIso <= ESE_END_DATE) {
    return { kind: "ese_window", label: "End Semester Exams (ESE)" };
  }
  if (dateIso > LAST_CLASS_DATE) {
    return { kind: "semester_over", label: "Classes Concluded (After Dec 9)" };
  }
  return { kind: "regular", label: "Regular Classes" };
}

/**
 * Normalized Exam Schedule for ESE (Session: 2026-27) Odd Semester
 */
export const ESE_SCHEDULE_BY_DEGREE_SEM_BRANCH: Record<
  string, // "DEGREE_SEM" e.g. "BTECH_1", "BTECH_3", "BTECH_5", "MCA_1", "MBA_1", etc.
  Record<
    string, // Normalized branch key e.g. "CSE", "CS", "ECE", "DEFAULT"
    ExamSlot[]
  >
> = {
  // ---------------------------------------------------------------------------
  // B.TECH I YEAR (I SEMESTER) - Page 11
  // ---------------------------------------------------------------------------
  BTECH_1: {
    CSE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Sec A: Slot 2; Sec B–E: Slot 3)", mode: "Activity Based" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH103BSL", subjectName: "Engineering Physics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME101ESB", subjectName: "Design & Realization", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CS: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 1)", mode: "Activity Based" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH103BSL", subjectName: "Engineering Physics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME101ESB", subjectName: "Design & Realization", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CSIT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH103BSL", subjectName: "Engineering Physics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME101ESB", subjectName: "Design & Realization", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CSEDS: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH103BSL", subjectName: "Engineering Physics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CSECS: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 4)", mode: "Activity Based" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA201ESL", subjectName: "Discrete Structures & Theory of Logic", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    IT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 4)", mode: "Activity Based" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA201ESL", subjectName: "Discrete Structures & Theory of Logic", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CSAI: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA201ESL", subjectName: "Discrete Structures & Theory of Logic", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 1)", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    CSEAIML: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA201ESL", subjectName: "Discrete Structures & Theory of Logic", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CS101ESB", subjectName: "Digital Logic Design", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT101ESB", subjectName: "Programming for Problem Solving", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Sec A–C: Slot 2; Sec D–E: Slot 3)", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT103PCP", subjectName: "Web Designing and Cloud Foundations", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26CE102PCP", subjectName: "Integrated Business Processes in Cloud ERP-I", mode: "Activity Based" },
    ],
    ECE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH101BSL", subjectName: "Semiconductor Physics and Devices", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME106PCB / 26EC106PCB", subjectName: "Pneumatic Control / Azure / Robotics & COBOTS / Product Design / EV Tech", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26EC101PCL", subjectName: "Digital Electronics", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME101ESB", subjectName: "Design & Realization", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 1)", mode: "Activity Based" },
    ],
    ECEVLSI: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26PH101BSL", subjectName: "Semiconductor Physics and Devices", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME106PCB / 26EC106PCB", subjectName: "Pneumatic Control / Azure / Robotics & COBOTS / Product Design / EV Tech", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26EC101PCL", subjectName: "Digital Electronics", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME101ESB", subjectName: "Design & Realization", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 1)", mode: "Activity Based" },
    ],
    AMIA: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26CH101BSL", subjectName: "Industrial Chemistry", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME108PCB / 26EC106PCB", subjectName: "Microsoft Azure / Electronic Product Design / EV Tech", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26EE102ESL", subjectName: "Explorations in Electrical Engineering", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
    ],
    ELCE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26CH101BSL", subjectName: "Industrial Chemistry", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME106PCB / 26EC106PCB", subjectName: "Pneumatic Control / Azure / Robotics & COBOTS / Product Design / EV Tech", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26EE107PCB", subjectName: "Smart Energy Systems and Smart Grid Fundamentals", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26EE102ESL", subjectName: "Explorations in Electrical Engineering", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
    ],
    EEE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26CH101BSL", subjectName: "Industrial Chemistry", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME106PCB / 26EC106PCB", subjectName: "Pneumatic Control / Azure / Robotics & COBOTS / Product Design / EV Tech", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26EE107PCB", subjectName: "Smart Energy Systems and Smart Grid Fundamentals", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26EE102ESL", subjectName: "Explorations in Electrical Engineering", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
    ],
    ME: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA101BSL", subjectName: "Calculus for Engineers", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26CH101BSL", subjectName: "Industrial Chemistry", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME108PCB / 26EC104PCB", subjectName: "Microsoft Azure / Robotics & COBOTS / EV Tech", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "26IT102ESB", subjectName: "Logic Building Using C", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 4:30 PM", subjectCode: "26ME106PCB", subjectName: "Pneumatic Control and PLC Fundamentals", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "26EE102ESL", subjectName: "Explorations in Electrical Engineering", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26EE101ESB", subjectName: "Introduction to IoT", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Slot 2)", mode: "Activity Based" },
    ],
  },

  // ---------------------------------------------------------------------------
  // B.TECH II YEAR (III SEMESTER) - Page 19
  // ---------------------------------------------------------------------------
  BTECH_3: {
    CSE: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "CS205B", subjectName: "Artificial Intelligence and It's Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "CS206L", subjectName: "Operating System", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CS: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "CS205B", subjectName: "Artificial Intelligence and It's Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "CS206L", subjectName: "Operating System", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CSEDS: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "CS205B", subjectName: "Artificial Intelligence and It's Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "CS206L", subjectName: "Operating System", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    IT: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CSECS: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "IT209B", subjectName: "Cyber Security Techniques & Tools", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CSIT: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "HS112L", subjectName: "Universal Human Values", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "CS205B", subjectName: "Artificial Intelligence and It's Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "CS206L", subjectName: "Operating System", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CSAI: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    CSAIML: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS336B", subjectName: "Object Oriented Programming with Java", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L", subjectName: "Financial Accounting & Analysis", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS302B", subjectName: "Advance Data Structure", mode: "Activity Based" },
    ],
    ECE: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI101B", subjectName: "Introduction to AI", mode: "Activity Based" },
      { date: "2026-12-17", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "EC205L", subjectName: "Analog Communication", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS201L / AI201B", subjectName: "Financial Accounting & Analysis / ML Essentials", mode: "Pen-Paper / Activity" },
      { date: "2026-12-23", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "EC203B", subjectName: "Basics of Signals and Systems", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "EC220E / EC212E", subjectName: "Minor / Dept Elective (PLC / Smart Grid / System Eng / VLSI / Robotics)", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 3:30 PM", subjectCode: "EC204L", subjectName: "Network Analysis", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "EC301L", subjectName: "Microelectronic Circuits", mode: "Pen-Paper" },
    ],
    ECEVLSI: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI101B", subjectName: "Introduction to AI", mode: "Activity Based" },
      { date: "2026-12-17", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "EC223L", subjectName: "Communication Engineering", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "IT301L", subjectName: "Database Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "EC203B", subjectName: "Basics of Signals and Systems", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "EC227E / EC212E", subjectName: "Minor / Dept Elective (PLC / VLSI RTL to GDS / Digital IC / Robotics)", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 3:30 PM", subjectCode: "EC204L", subjectName: "Network Analysis", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "EC301L", subjectName: "Microelectronic Circuits", mode: "Pen-Paper" },
    ],
    ELCE: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "EL201B", subjectName: "Advance Data Structures and Applications", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "EL205B", subjectName: "Operating System Concepts", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "EL106B", subjectName: "Introduction to AI & ML", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "EL107L", subjectName: "Electric Circuit Analysis", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "EL206E / EC212E", subjectName: "Smart Grid / Dynamic Systems / Digital Integrated Circuit Design", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "EL104L", subjectName: "Electrical Machines", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "EL103B", subjectName: "Modern Instrumentation and Data Acquisition", mode: "Pen-Paper" },
    ],
    EEE: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "HS112L", subjectName: "Universal Human Values", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "EE202L", subjectName: "Electrical Machine-I", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "EL106B", subjectName: "Introduction to AI & ML", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "EE106L", subjectName: "Signals & Systems", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "EL206E / EC212E", subjectName: "Smart Grid / Dynamic Systems / Digital Integrated Circuit Design", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "EE107L", subjectName: "Electrical Measurements and Data Acquisition", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "EE108L", subjectName: "Analog Electronics", mode: "Pen-Paper" },
    ],
    ME: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA201L", subjectName: "Statistics, & Numerical Analysis", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 3:30 PM", subjectCode: "ME201L", subjectName: "Manufacturing Technology - 1", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "EL106B", subjectName: "Introduction to AI & ML", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "ME204L", subjectName: "Engineering Thermodynamics", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "ME208E / EC235E", subjectName: "CAD / PLC / MATLab / Kinematics of Robotics", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "ME202L", subjectName: "Materials Engineering & Metallurgy", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "ME203L", subjectName: "Fluid Mechanics & Machinery", mode: "Pen-Paper" },
    ],
    AMIA: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MA105L", subjectName: "Probability and Statistics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 3:30 PM", subjectCode: "HS110L", subjectName: "Aptitude-1", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "ME214L", subjectName: "Applied Mechanics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 3:30 PM", subjectCode: "ME215L", subjectName: "Manufacturing Processes", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "EE213L", subjectName: "Electrical Machines and Control", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "AI201B", subjectName: "Machine Learning Essentials", mode: "Activity Based" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "HS111L", subjectName: "Soft Skills Essential-1", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "ME208E / EC212E", subjectName: "Computer Aided Design / MATLab / Digital Integrated Circuit Design", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "ME216B", subjectName: "Pneumatic Systems and PLC Automation", mode: "Activity Based" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 3:30 PM", subjectCode: "EC233L", subjectName: "Analog and Digital Electronics", mode: "Pen-Paper" },
    ],
  },

  // ---------------------------------------------------------------------------
  // B.TECH III YEAR (V SEMESTER) - Page 22
  // ---------------------------------------------------------------------------
  BTECH_5: {
    CSE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS319E / CS308E / IT307E", subjectName: "Backend Servers / AIOps / CI/CD / AWS Cloud / Azure Security", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "CS311L", subjectName: "Software Engineering and Design Principles", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "CS310L", subjectName: "Theory of Computation", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT401B", subjectName: "Advance Databases", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "CS312B", subjectName: "Deep Learning & Gen AI", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    CS: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS319E / CS308E / IT307E", subjectName: "Backend Servers / AIOps / CI/CD / AWS Cloud / Azure Security", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "CS311L", subjectName: "Software Engineering and Design Principles", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "CS310L", subjectName: "Theory of Computation", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT401B", subjectName: "Advance Databases", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "CS312B", subjectName: "Deep Learning & Gen AI", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    IT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "IT206E / IT317E", subjectName: "ML Essentials using Python / DevOps Engineering", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "CS311L", subjectName: "Software Engineering and Design Principles", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "CS310L", subjectName: "Theory of Computation", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT207B", subjectName: "Principles of Quantum Computing", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "IT208B", subjectName: "Computer Vision & Digital Image Processing", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    CSIT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "CS319E / IT307E", subjectName: "Backend Servers & API Development / Azure Security", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "CS311L", subjectName: "Software Engineering and Design Principles", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "CS310L", subjectName: "Theory of Computation", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT401B", subjectName: "Advance Databases", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "CS312B", subjectName: "Deep Learning & Gen AI", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    CSAI: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "AI405E / AI406E / AI407E", subjectName: "Agentic AI / Cloud Security Foundations / Advanced Analytics", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "AI316B", subjectName: "Software System Engineering and DevOps", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "IT302L", subjectName: "Computer Networks", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT401B", subjectName: "Advance Databases", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    CSAIML: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 4:30 PM", subjectCode: "AI405E / AI406E / AI407E", subjectName: "Agentic AI / Cloud Security Foundations / Advanced Analytics", mode: "Activity Based" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 4:30 PM", subjectCode: "AI316B", subjectName: "Software System Engineering and DevOps", mode: "Activity Based" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "IT302L", subjectName: "Computer Networks", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT401B", subjectName: "Advance Databases", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
    ELCE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "EL301E / EC314E", subjectName: "Advanced Metering / EV Systems / IIoT / ASIC RTL Design", mode: "Pen-Paper / Activity" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "EE201B", subjectName: "Machine and Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "EE209L", subjectName: "Embedded Controllers and Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 11:30 AM", subjectCode: "EL303L", subjectName: "Advanced Control and Robotics", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 11:30 AM", subjectCode: "EL209L", subjectName: "Introduction to Deep Learning", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "EL210L", subjectName: "Digital Signal Processing and Applications", mode: "Pen-Paper" },
    ],
    ECE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "EE305E / EC310E", subjectName: "IIoT / Advanced Metering / 5G / ASIC / Satellite Comm / Comp Arch", mode: "Pen-Paper / Activity" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "EC222B", subjectName: "Microprocessor & Microcontroller", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "EC306L", subjectName: "Digital Signal Processing", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "EC307L", subjectName: "Antenna & Microwave Engineering", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "IT202B", subjectName: "Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "EC308B", subjectName: "Drone Engineering and Applications", mode: "Pen-Paper" },
    ],
    EEE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "EL301E / EC314E", subjectName: "Advanced Metering / EV Systems / IIoT / ASIC RTL Design", mode: "Pen-Paper / Activity" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "EE201B", subjectName: "Machine and Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "EE209L", subjectName: "Embedded Controllers and Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "EE211L", subjectName: "Analog and Digital Communication", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "EE210L", subjectName: "Power Systems-I", mode: "Pen-Paper" },
    ],
    ME: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "ME310E / ME308E", subjectName: "Automotive Safety / EV / IIoT / Piping Design for Process", mode: "Pen-Paper / Activity" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 11:30 AM", subjectCode: "HS203L", subjectName: "Aptitude - 3", mode: "OMR (Pen-Paper)" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "ME221B", subjectName: "AI in Manufacturing Systems", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "ME306L", subjectName: "Mechanics of Machines", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "ME305L", subjectName: "Heat & Mass Transfer", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "ME220L", subjectName: "Industrial Engineering & Operation Research", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "MS301L", subjectName: "Securities Market Primer with Industry Certification", mode: "Pen-Paper" },
    ],
  },

  // ---------------------------------------------------------------------------
  // MCA I SEMESTER - Page 1
  // ---------------------------------------------------------------------------
  MCA_1: {
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26CA202PCL", subjectName: "Object Oriented Programming Concepts Using JAVA", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CA213ESL", subjectName: "Foundation of Mathematics", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CA201PCL", subjectName: "Software Engineering", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26MA202ESL", subjectName: "Mathematical Foundation for Computer Applications", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26CA203PCL", subjectName: "Operating System", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CA214PCL", subjectName: "Foundation of Computer", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 4:30 PM", subjectCode: "26CA204PCL", subjectName: "AI Fundamentals", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "26CA205PCB", subjectName: "Front End Web Development", mode: "Activity Based" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 4:30 PM", subjectCode: "26AS101HSP", subjectName: "Communication Skills (Sec A, B: Slot 3; Sec C–E: Slot 4)", mode: "Activity Based" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 11:30 AM", subjectCode: "26AS108HSL", subjectName: "Analytical Reasoning & Quantitative Techniques", mode: "OMR (Pen-Paper)" },
    ],
  },

  // ---------------------------------------------------------------------------
  // MCA III SEMESTER - Page 15
  // ---------------------------------------------------------------------------
  MCA_3: {
    DEFAULT: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "CA205L", subjectName: "Analysis & Design of Algorithms", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "CA222B", subjectName: "Web Development-II", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "CA220L", subjectName: "Fundamentals of Machine Learning", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "CA212E / CA213E", subjectName: "Robotic Agentic Automation / Fundamental of Salesforce", mode: "Activity Based" },
    ],
  },

  // ---------------------------------------------------------------------------
  // MBA I SEMESTER - Pages 3 & 4
  // ---------------------------------------------------------------------------
  MBA_1: {
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS503PCL", subjectName: "Business Statistics & Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS505PCL", subjectName: "Marketing Management", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS502PCL", subjectName: "Economics for Managers", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS501PCL", subjectName: "Organizational Behaviour", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS504PCL", subjectName: "Accounting for Managers", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS506PCL", subjectName: "Business Concepts and Legislation", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS507PCL", subjectName: "Design Thinking & Entrepreneurship", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS604PEP / 26MS606PEP", subjectName: "Digital Payments / Data-driven Analytics / SAP Success Factors / S/4HANA", mode: "Pen-Paper / Activity" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS605PEP / 26MS607PEP", subjectName: "Digital Lending / Excel Mastery / SAP Success Factors Platform", mode: "Pen-Paper / Activity" },
      { date: "2026-12-28", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26MS608PEP", subjectName: "Data Discovery and Predictive Intelligence (EY-BA)", mode: "Pen-Paper" },
    ],
  },

  // ---------------------------------------------------------------------------
  // MBA III SEMESTER - Page 16
  // ---------------------------------------------------------------------------
  MBA_3: {
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MS607E", subjectName: "Investment Analysis and Portfolio Management (Finance)", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS606E", subjectName: "Financial Analytics (Finance)", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MS608E", subjectName: "Financial Derivatives (Finance)", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "MS611E", subjectName: "Employee Relations & Labour Laws (HR)", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MS612E", subjectName: "HR Analytics (HR)", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS613E", subjectName: "Compensation Management and Negotiation Skills (HR)", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS602E", subjectName: "Sales & Distribution Management (Marketing)", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MS603E", subjectName: "Service Marketing (Marketing)", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "1:30 PM - 4:30 PM", subjectCode: "MS601E", subjectName: "Marketing Analytics (Marketing)", mode: "Pen-Paper" },
      { date: "2026-12-28", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MS616E / MS621E / MS631E", subjectName: "Data Visualization (BA) / SCM Modeling (Op) / Emerging Markets (IB)", mode: "Pen-Paper" },
      { date: "2026-12-29", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS617E / MS622E / MS632E", subjectName: "Data Mining Using R (BA) / Logistics (Op) / Export & Import Docs (IB)", mode: "Pen-Paper" },
      { date: "2026-12-30", day: "Wednesday", time: "1:30 PM - 4:30 PM", subjectCode: "MS618E / MS623E / MS633E", subjectName: "DBMS (BA) / Service Operations (Op) / International Trade Laws (IB)", mode: "Pen-Paper" },
      { date: "2026-12-31", day: "Thursday", time: "9:30 AM - 4:30 PM", subjectCode: "MS651P", subjectName: "Summer Internship Project (Viva)", mode: "Activity Based" },
    ],
  },

  // ---------------------------------------------------------------------------
  // B.PHARMA (I, III, V) - Pages 13, 20, 23
  // ---------------------------------------------------------------------------
  BPHARMA_1: {
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "BP104T", subjectName: "Human Anatomy, Physiology and Pathophysiology I", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "BP103T", subjectName: "Healthcare Psychology and Communication Skills", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "BP102T", subjectName: "General Pharmacy", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "BP105T", subjectName: "Introduction to Pharmacognosy", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "BP101T", subjectName: "Basics of Python Programming for Pharmaceutical Sciences", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "BP106T", subjectName: "Pharmaceutical Inorganic and Analytical Chemistry", mode: "Pen-Paper" },
    ],
  },
  BPHARMA_3: {
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "BP301T", subjectName: "Pharmaceutical Organic Chemistry II – Theory", mode: "Pen-Paper" },
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "BPH2309", subjectName: "Human Values and Professional Ethics", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "BP303T", subjectName: "Pharmaceutical Microbiology – Theory", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "BP304T", subjectName: "Pharmaceutical Engineering – Theory", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "BP302T", subjectName: "Physical Pharmaceutics I – Theory", mode: "Pen-Paper" },
    ],
  },
  BPHARMA_5: {
    DEFAULT: [
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "BP501T", subjectName: "Medicinal Chemistry-II", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "BP502T", subjectName: "Industrial Pharmacy-I", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "BP503T", subjectName: "Pharmacology-II", mode: "Pen-Paper" },
      { date: "2026-12-23", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "BP505T", subjectName: "Pharmaceutical Jurisprudence", mode: "Pen-Paper" },
      { date: "2026-12-26", day: "Saturday", time: "9:30 AM - 12:30 PM", subjectCode: "BP504T", subjectName: "Pharmacognosy and Phytochemistry-II", mode: "Pen-Paper" },
    ],
  },

  // ---------------------------------------------------------------------------
  // M.TECH (I, III) - Pages 6, 7, 17
  // ---------------------------------------------------------------------------
  MTECH_1: {
    CSEAIML: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26ML501PCL", subjectName: "Mathematical Foundations for AI & ML", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26ML502PCB", subjectName: "Machine Learning", mode: "Activity Based" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26ML503PCB", subjectName: "Data Engineering", mode: "Activity Based" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26ML504PCB", subjectName: "Programming for AI", mode: "Activity Based" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 12:30 PM", subjectCode: "26ML505PCB", subjectName: "Professional Learning", mode: "Activity Based" },
    ],
    CSE: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE501PCL", subjectName: "Advanced Data Structures", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE503PCL", subjectName: "Foundation of Artificial Intelligence and Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE502PCL", subjectName: "Advanced Software Engineering", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE504PCB", subjectName: "Digital Image Processing and Computer Vision", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE505PCB", subjectName: "Advanced Machine Learning", mode: "Pen-Paper" },
    ],
    DEFAULT: [
      { date: "2026-12-14", day: "Monday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE501PCL", subjectName: "Advanced Data Structures", mode: "Pen-Paper" },
      { date: "2026-12-16", day: "Wednesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE503PCL", subjectName: "Foundation of Artificial Intelligence and Data Analytics", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE502PCL", subjectName: "Advanced Software Engineering", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE504PCB", subjectName: "Digital Image Processing and Computer Vision", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "9:30 AM - 12:30 PM", subjectCode: "26CE505PCB", subjectName: "Advanced Machine Learning", mode: "Pen-Paper" },
    ],
  },
  MTECH_3: {
    DEFAULT: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS522L", subjectName: "Advanced Computer Architecture", mode: "Pen-Paper" },
      { date: "2026-12-17", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "CS519E", subjectName: "Network Security and Cryptography", mode: "Pen-Paper" },
      { date: "2026-12-22", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "CS520E", subjectName: "Wireless Sensor Networks", mode: "Pen-Paper" },
    ],
  },

  // ---------------------------------------------------------------------------
  // M.PHARMA (I, III) - Pages 9, 18
  // ---------------------------------------------------------------------------
  MPHARM_1: {
    PHARMACEUTICS: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH101T", subjectName: "Modern Pharmaceutical Analytical Techniques", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH102T", subjectName: "Drug Delivery System", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH103T", subjectName: "Modern Pharmaceutics", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH104T", subjectName: "Regulatory Affairs", mode: "Pen-Paper" },
    ],
    PHARMACOLOGY: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MPL103T", subjectName: "Pharmacological and Toxicological Screening Methods-I", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "MPL101T", subjectName: "Modern Pharmaceutical Analytical Techniques", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MPL104T", subjectName: "Cellular and Molecular Pharmacology", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MPL102T", subjectName: "Advanced Pharmacology-I", mode: "Pen-Paper" },
    ],
    QUALITYASSURANCE: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MQA101T", subjectName: "Modern Pharmaceutical Analytical Techniques", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "MQA102T", subjectName: "Quality Management System", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MQA104T", subjectName: "Product Development and Technology Transfer", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MQA103T", subjectName: "Quality Control and Quality Assurance", mode: "Pen-Paper" },
    ],
    DEFAULT: [
      { date: "2026-12-15", day: "Tuesday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH101T / MPL103T / MQA101T", subjectName: "M.Pharma I Sem Paper 1", mode: "Pen-Paper" },
      { date: "2026-12-18", day: "Friday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH102T / MPL101T / MQA102T", subjectName: "M.Pharma I Sem Paper 2", mode: "Pen-Paper" },
      { date: "2026-12-21", day: "Monday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH103T / MPL104T / MQA104T", subjectName: "M.Pharma I Sem Paper 3", mode: "Pen-Paper" },
      { date: "2026-12-24", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MPH104T / MPL102T / MQA103T", subjectName: "M.Pharma I Sem Paper 4", mode: "Pen-Paper" },
    ],
  },
  MPHARM_3: {
    DEFAULT: [
      { date: "2026-12-17", day: "Thursday", time: "1:30 PM - 4:30 PM", subjectCode: "MRM301T", subjectName: "Research Methodology and Biostatistics", mode: "Pen-Paper" },
    ],
  },
};

/**
 * Normalizes degree string (e.g. "Bachelor of Technology", "B.Tech", "MCA")
 */
export function normalizeDegree(degreeRaw?: string | null): string {
  const d = (degreeRaw || "").toUpperCase();
  if (d.includes("MCA")) return "MCA";
  if (d.includes("MBA")) return "MBA";
  if (d.includes("M.TECH") || d.includes("MTECH") || d.includes("MASTER OF TECHNOLOGY")) return "MTECH";
  if (d.includes("PHARM") && d.includes("M")) return "MPHARM";
  if (d.includes("PHARM")) return "BPHARMA";
  return "BTECH"; // Default to B.Tech
}

/**
 * Normalizes semester string into numeric semester (1, 3, 5, 7)
 */
export function normalizeSemester(semRaw?: string | null): number {
  const s = (semRaw || "").toUpperCase();
  if (s.includes("VII") || s.includes("7")) return 7;
  if (s.includes("V") || s.includes("5")) return 5;
  if (s.includes("III") || s.includes("3")) return 3;
  if (s.includes("I") || s.includes("1")) return 1;
  return 1;
}

/**
 * Normalizes branch string into clean alphanumeric code (e.g. "CSE-AIML" -> "CSEAIML")
 */
export function normalizeBranch(branchRaw?: string | null): string {
  const b = (branchRaw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (b.includes("AIML") || (b.includes("AI") && b.includes("ML"))) {
    return "CSEAIML";
  }
  if (b.includes("CSAI") || (b.includes("CS") && b.includes("AI"))) {
    return "CSAI";
  }
  if (b.includes("CSDS") || (b.includes("CS") && b.includes("DS"))) {
    return "CSEDS";
  }
  if (b.includes("CSCS") || (b.includes("CS") && b.includes("CYBER"))) {
    return "CSECS";
  }
  if (b.includes("CSIT")) return "CSIT";
  if (b.includes("CSE")) return "CSE";
  if (b.includes("CS")) return "CS";
  if (b.includes("IT")) return "IT";
  if (b.includes("VLSI")) return "ECEVLSI";
  if (b.includes("ECE")) return "ECE";
  if (b.includes("EEE")) return "EEE";
  if (b.includes("ELCE")) return "ELCE";
  if (b.includes("AMIA")) return "AMIA";
  if (b.includes("ME")) return "ME";
  if (b.includes("PHARMACEUTIC")) return "PHARMACEUTICS";
  if (b.includes("PHARMACOLOG")) return "PHARMACOLOGY";
  if (b.includes("QUALITY")) return "QUALITYASSURANCE";
  return b;
}

/**
 * Resolves the student's exact ESE exam slots and excluded dates based on StudentDetails.
 */
export function getStudentExamSchedule(student?: StudentDetails | null): StudentExamInfo {
  const degree = normalizeDegree(student?.degreeName);
  const semester = normalizeSemester(student?.semesterName);
  const branch = normalizeBranch(student?.branchShortName);

  const degreeSemKey = `${degree}_${semester}`;
  const degreeSemGroup = ESE_SCHEDULE_BY_DEGREE_SEM_BRANCH[degreeSemKey];

  let matchedSlots: ExamSlot[] = [];

  if (degreeSemGroup) {
    if (degreeSemGroup[branch]) {
      matchedSlots = degreeSemGroup[branch];
    } else if (degreeSemGroup["DEFAULT"]) {
      matchedSlots = degreeSemGroup["DEFAULT"];
    } else {
      // Fallback: match by course codes in student's registered subjects
      const registeredCodes = (student?.attendanceCourseComponentInfoList || []).map((c) =>
        c.courseCode.toUpperCase().replace(/[^A-Z0-9]/g, "")
      );

      for (const branchKey of Object.keys(degreeSemGroup)) {
        const slots = degreeSemGroup[branchKey];
        const matchCount = slots.filter((slot) => {
          const sCode = slot.subjectCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
          return registeredCodes.some((rc) => rc === sCode || rc.includes(sCode) || sCode.includes(rc));
        }).length;

        if (matchCount > 0) {
          matchedSlots = slots;
          break;
        }
      }

      // If still no branch-specific match found, use first branch slots as conservative template
      if (matchedSlots.length === 0) {
        const firstBranch = Object.keys(degreeSemGroup)[0];
        matchedSlots = degreeSemGroup[firstBranch] || [];
      }
    }
  }

  const examDates = new Set<string>();
  const allExcludedDates = new Set<string>(Object.keys(GLOBAL_HOLIDAYS));

  for (const slot of matchedSlots) {
    examDates.add(slot.date);
    allExcludedDates.add(slot.date);
  }

  return {
    degree,
    semester,
    branch,
    examSlots: matchedSlots,
    examDates,
    allExcludedDates,
  };
}
