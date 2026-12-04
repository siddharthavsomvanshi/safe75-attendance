import React from "react";
import { Link } from "react-router-dom";
import type { StudentExamInfo } from "../data/eseDatesheet";
import { LAST_CLASS_DATE, getAcademicPhaseForDate } from "../data/eseDatesheet";
import { LoginScreen } from "../components/LoginScreen";
import { NotificationBanner } from "../components/NotificationBanner";
import {
  SetupCard,
  StatusCard,
  ProgressBar,
  Metric,
} from "../App";
import {
  Notice,
  primaryButtonStyle,
  secondaryButtonStyle,
  AttendanceSniper,
  formatPercentageDelta,
  formatStreakMetricValue,
  formatDatewiseLectureDate,
  getAttendanceStatusTheme,
  getScheduleEntryKey,
} from "../App";
import { Panel, EmptyMessage, OverlayDialog } from "../components/UI";
import {
  RefreshCw,
  LogOut,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Flame,
  Stethoscope,
  Target,
  History as HistoryIcon,
  ChevronRight,
  MapPin,
  User,
} from "../components/Icons";
import type {
  LoadState,
  SubjectSummary,
  OverallSummary,
  BunkableDay,
  StudentContext,
  DatewiseAttendanceState,
  SubjectOverlayState,
} from "../App";
import type { ScheduleEntry, StudentDetails } from "../types/kiet";
import type { StreakResult } from "../utils/streak";
import { formatCapturedAt, formatIsoDate, formatScheduleDay, formatScheduleTime } from "../utils/date";

export interface DashboardData {
  extensionDetected: boolean;
  loadState: LoadState;
  sessionCapturedAt: number | null;
  attendance: StudentDetails | null;
  upcomingClasses: ScheduleEntry[];
  streakResult: StreakResult | null;
  streakLoading: boolean;
  error: string;
  studentContext: StudentContext | null;
  subjectSummaries: SubjectSummary[];
  overallSummary: OverallSummary | null;
  activeSubjectOverlay: SubjectOverlayState;
  datewiseLoading: Set<string>;
  datewiseErrors: Record<string, string>;
  datewiseAttendance: Record<string, DatewiseAttendanceState>;
  plannedBunks: Set<string>;
  bunkableDays: BunkableDay[];
  studentExamInfo?: StudentExamInfo | null;
}

export interface DashboardHandlers {
  handleConnectClick: () => void;
  syncDashboard: () => void;
  handleClearSession: () => void;
  openPlannerOverlay: (subjectId: string) => void;
  openDetailsOverlay: (subjectId: string) => void;
  openDatewiseOverlay: (subject: SubjectSummary) => void;
  closeSubjectOverlay: () => void;
  handleBunkToggle: (entry: ScheduleEntry) => void;
}

function formatClassCount(count: number) {
  return `${count} ${count === 1 ? "class" : "classes"}`;
}

function getSubjectAttendanceGuidance(subject: SubjectSummary) {
  if (subject.percentage < 75) {
    return {
      text: `Attend ${formatClassCount(subject.classesNeeded)} to reach 75%.`,
      tone: "var(--danger)",
      isDanger: true,
    };
  }

  if (subject.safeBunks > 0) {
    return {
      text: `Safe to miss ${formatClassCount(subject.safeBunks)}.`,
      tone: "var(--success)",
      isSafe: true,
    };
  }

  return {
    text: `At threshold. Try not to miss any class.`,
    tone: "var(--warning)",
    isWarning: true,
  };
}

export function Dashboard({ data, handlers }: { data: DashboardData; handlers: DashboardHandlers }) {
  const activeOverlaySubject = data.activeSubjectOverlay
    ? data.subjectSummaries.find((subject) => subject.id === data.activeSubjectOverlay?.subjectId) ?? null
    : null;
  const activeDatewiseSubject =
    data.activeSubjectOverlay?.kind === "attendance" ? activeOverlaySubject : null;
  const activeDetailsSubject =
    data.activeSubjectOverlay?.kind === "details" ? activeOverlaySubject : null;
  const activePlannerSubject =
    data.activeSubjectOverlay?.kind === "planner" ? activeOverlaySubject : null;
  const activeDatewiseState = activeDatewiseSubject
    ? data.datewiseAttendance[activeDatewiseSubject.id]
    : null;
  const activeDatewiseError = activeDatewiseSubject
    ? data.datewiseErrors[activeDatewiseSubject.id]
    : null;
  const isActiveDatewiseLoading = activeDatewiseSubject
    ? data.datewiseLoading.has(activeDatewiseSubject.id)
    : false;
  const activeOverlayGuidance = activeOverlaySubject
    ? getSubjectAttendanceGuidance(activeOverlaySubject)
    : null;
  const [showDatewiseDetails, setShowDatewiseDetails] = React.useState(false);

  return (
    <>
      {!data.attendance ? (
        <LoginScreen
          initialError={data.error}
          onSuccess={handlers.syncDashboard}
          onClearSession={handlers.handleClearSession}
        />
      ) : (
        <>
          {/* COMPACT STUDENT IDENTITY HEADER */}
          <section
            className="standard-card rise-in"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 14,
              padding: "14px 18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "var(--bg-section)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                {data.attendance.fullName ? data.attendance.fullName.charAt(0).toUpperCase() : "S"}
              </div>
              <div style={{ display: "grid", gap: 3 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <h1 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "var(--text-primary)" }}>
                    {data.attendance.fullName}
                  </h1>
                  <span className="status-badge status-badge--success" style={{ fontSize: 11, padding: "2px 7px" }}>
                    ● Synced
                  </span>
                </div>
                <div style={{ color: "var(--text-secondary)", fontSize: 12.5, fontWeight: 500, display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                  <span style={{ color: "var(--text-muted)" }}>ID:</span>
                  <strong style={{ color: "var(--text-primary)" }}>{data.attendance.registrationNumber}</strong>
                  <span style={{ color: "var(--border-strong)" }}>•</span>
                  <span>{data.attendance.branchShortName}-{data.attendance.sectionName}</span>
                  <span style={{ color: "var(--border-strong)" }}>•</span>
                  <span>{data.attendance.semesterName}</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                className="action-button action-button--secondary"
                type="button"
                onClick={handlers.syncDashboard}
                style={{ ...secondaryButtonStyle, padding: "7px 12px", fontSize: 12.5 }}
                title="Refresh attendance"
              >
                <RefreshCw size={13} /> Refresh
              </button>
              <button
                className="action-button action-button--secondary"
                type="button"
                onClick={handlers.handleClearSession}
                style={{ ...secondaryButtonStyle, padding: "7px 12px", fontSize: 12.5 }}
              >
                <LogOut size={13} /> Log out
              </button>
            </div>
          </section>

          {data.error && <Notice tone="var(--danger)" background="var(--danger-soft)">{data.error}</Notice>}

          <NotificationBanner studentName={data.attendance?.fullName} />

          {(() => {
            const todayIso = formatIsoDate(new Date());
            const phase = getAcademicPhaseForDate(todayIso);
            const hasEseSlots = Boolean(data.studentExamInfo && data.studentExamInfo.examSlots.length > 0);
            if (!hasEseSlots && todayIso > "2026-12-31") return null;

            const titleText =
              phase.kind === "prep_break"
                ? "Prep Break Active (Dec 10–13)"
                : phase.kind === "ese_window"
                ? `ESE Examination Schedule (${data.studentExamInfo?.degree} Sem ${data.studentExamInfo?.semester} • ${data.studentExamInfo?.branch})`
                : "Last Day of College: Dec 9 • Prep Break Next";

            const subtitleText =
              phase.kind === "prep_break"
                ? "Regular classes concluded on Dec 9. End Semester Exams begin Dec 14."
                : phase.kind === "ese_window"
                ? "End Semester Exams run Dec 14–31. Regular classes concluded on Dec 9."
                : "Classes run through Dec 9, followed by Prep Break (Dec 10–13) and ESE (Dec 14–31).";

            return (
              <div
                className="standard-card rise-in border-l-primary"
                style={{
                  padding: "12px 16px",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: "var(--primary-soft)",
                      color: "var(--primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={18} />
                  </div>
                  <div style={{ display: "grid", gap: 2 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>
                      {titleText}
                    </div>
                    <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
                      {subtitleText}
                    </div>
                  </div>
                </div>
                {hasEseSlots && (
                  <Link
                    to="/exam"
                    className="action-button action-button--secondary"
                    style={{ padding: "6px 12px", fontSize: 12.5, textDecoration: "none" }}
                  >
                    View ESE Datesheet →
                  </Link>
                )}
              </div>
            );
          })()}

          {/* PROMINENT OVERALL ATTENDANCE CARD */}
          {data.overallSummary && (
            <section
              className={`standard-card rise-in ${
                data.overallSummary.percentage >= 75 ? "border-l-success" : "border-l-danger"
              }`}
              style={{
                display: "grid",
                gap: 16,
                textAlign: "center",
                padding: "24px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  CUMULATIVE ATTENDANCE STANDING
                </span>
                <span
                  className={`status-badge ${
                    data.overallSummary.percentage >= 75
                      ? "status-badge--success"
                      : "status-badge--danger"
                  }`}
                  style={{ fontSize: 12, padding: "4px 10px" }}
                >
                  {data.overallSummary.percentage >= 75 ? (
                    <>
                      <CheckCircle2 size={13} />
                      Safe Zone (75%+)
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={13} />
                      Below 75% Threshold
                    </>
                  )}
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "clamp(3rem, 7vw, 4.4rem)",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.035em",
                    fontVariantNumeric: "tabular-nums",
                    color:
                      data.overallSummary.percentage >= 75
                        ? "var(--success)"
                        : "var(--danger)",
                  }}
                >
                  {data.overallSummary.percentage.toFixed(1)}%
                </div>
                <div
                  style={{
                    color: "var(--text-muted)",
                    fontSize: 13,
                    fontWeight: 500,
                    marginTop: 6,
                  }}
                >
                  Overall Cumulative Attendance
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "center",
                  alignItems: "center",
                  flexWrap: "wrap",
                  fontSize: 13,
                  color: "var(--text-secondary)",
                  fontWeight: 500,
                }}
              >
                <span>
                  Current:{" "}
                  <strong style={{ color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}>
                    {data.overallSummary.percentage.toFixed(1)}%
                  </strong>
                </span>
                <span style={{ opacity: 0.35 }}>•</span>
                <span>
                  If you attend all remaining:{" "}
                  <strong style={{ color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}>
                    {data.overallSummary.projectedPercentage.toFixed(1)}%
                  </strong>
                </span>
              </div>

              <div style={{ justifySelf: "center" }}>
                <span
                  className="status-badge status-badge--info"
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Clock size={12} />
                  {formatIsoDate(new Date()) <= LAST_CLASS_DATE
                    ? `${data.overallSummary.upcomingCount} classes remaining until Dec 9 (Prep Break)`
                    : `${data.overallSummary.upcomingCount} classes remaining in schedule`}
                </span>
              </div>

              <div style={{ marginTop: 2, textAlign: "left" }}>
                <ProgressBar
                  label="Progress to 75% Minimum Criteria"
                  percentage={data.overallSummary.percentage}
                  healthy={data.overallSummary.percentage >= 75}
                  showThreshold={true}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                  gap: 8,
                  marginTop: 4,
                }}
              >
                <Metric label="Attended" value={String(data.overallSummary.present)} />
                <Metric label="Total Classes" value={String(data.overallSummary.total)} />
                <Metric
                  label="Projected"
                  value={`${data.overallSummary.projectedPresent}/${data.overallSummary.projectedTotal}`}
                />
                <Metric label="Planned Bunks" value={String(data.overallSummary.plannedBunkCount)} />
                <Metric label="Upcoming" value={String(data.overallSummary.upcomingCount)} />
                <Metric
                  label="Streak"
                  value={formatStreakMetricValue(data.streakResult, data.streakLoading)}
                />
              </div>
            </section>
          )}

          {data.overallSummary && data.overallSummary.percentage < 75 && (
            <div
              className="surface-card rise-in border-l-warning"
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "var(--warning-soft)",
                    color: "var(--warning)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Stethoscope size={18} />
                </div>
                <div style={{ display: "grid", gap: 2 }}>
                  <strong style={{ color: "var(--text-primary)", fontSize: 13.5 }}>
                    Need medical leave to cross the 75% safe mark?
                  </strong>
                  <div style={{ color: "var(--text-secondary)", fontSize: 12.5 }}>
                    Discover the highest-impact consecutive absence windows from the last 30–50 days with attendance projections.
                  </div>
                </div>
              </div>
              <Link
                to="/strategy?tab=medical"
                className="action-button action-button--primary"
                style={{
                  padding: "8px 14px",
                  fontSize: 12.5,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                Open Medical Optimizer →
              </Link>
            </div>
          )}

          <section style={{ display: "grid", gap: 16 }}>
            <Panel
              title="Subject Attendance Overview"
              subtitle="Track your attendance by subject, monitor margins, and plan upcoming classes."
            >
              {data.subjectSummaries.length === 0 ? (
                <EmptyMessage message="Connect your student portal and refresh to load subject attendance." />
              ) : (
                <div style={{ display: "grid", gap: 14 }}>
                  <div
                    className="overview-subject-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                      gap: 12,
                      alignItems: "start",
                    }}
                  >
                    {data.subjectSummaries.map((subject) => {
                      const isDanger = subject.percentage < 75;
                      const isWarning = subject.percentage >= 75 && subject.percentage < 80;
                      const borderClass = isDanger ? "border-l-danger" : isWarning ? "border-l-warning" : "border-l-success";
                      const attendanceGuidance = getSubjectAttendanceGuidance(subject);
                      return (
                      <div
                        className={`standard-card rise-in subject-card-compact ${borderClass}`}
                        key={subject.id}
                        style={{
                          display: "grid",
                          gap: 10,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            alignItems: "flex-start",
                          }}
                        >
                          <div style={{ flex: 1, minWidth: 140 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                              <span
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 700,
                                  padding: "2px 6px",
                                  borderRadius: 5,
                                  background: "var(--bg-section)",
                                  color: "var(--text-muted)",
                                  letterSpacing: "0.02em",
                                }}
                              >
                                {subject.courseCode}
                              </span>
                              <span
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 600,
                                  color: "var(--text-muted)",
                                  textTransform: "uppercase",
                                }}
                              >
                                {subject.componentName}
                              </span>
                            </div>
                            <div style={{ fontWeight: 650, fontSize: 14.5, color: "var(--text-primary)", lineHeight: 1.35 }}>
                              {subject.title}
                            </div>
                          </div>
                          <div style={{ display: "grid", gap: 2, justifyItems: "end" }}>
                            <strong
                              style={{
                                fontWeight: 800,
                                fontSize: 18,
                                lineHeight: 1,
                                fontVariantNumeric: "tabular-nums",
                                color: subject.percentage >= 75 ? "var(--success)" : "var(--danger)",
                              }}
                            >
                              {subject.percentage.toFixed(1)}%
                            </strong>
                            <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
                              {subject.present}/{subject.total} classes
                            </span>
                          </div>
                        </div>

                        <ProgressBar
                          label="Current"
                          percentage={subject.percentage}
                          healthy={subject.percentage >= 75}
                          showMeta={false}
                        />

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "6px 10px",
                            borderRadius: 6,
                            fontSize: 12,
                            fontWeight: 550,
                            background: isDanger ? "var(--danger-soft)" : isWarning ? "var(--warning-soft)" : "var(--success-soft)",
                            color: attendanceGuidance.tone,
                          }}
                        >
                          {attendanceGuidance.text}
                        </div>

                        <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                          {subject.upcomingCount > 0 && (
                            <button
                              className="action-button action-button--secondary"
                              type="button"
                              onClick={() => handlers.openPlannerOverlay(subject.id)}
                              style={{
                                ...secondaryButtonStyle,
                                flex: 1,
                                padding: "6px 10px",
                                fontSize: 12,
                                textAlign: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Target size={13} /> Plan bunks
                            </button>
                          )}
                          <button
                            className="action-button action-button--secondary"
                            type="button"
                            onClick={() => handlers.openDatewiseOverlay(subject)}
                            style={{
                              ...secondaryButtonStyle,
                              flex: 1,
                              padding: "6px 10px",
                              fontSize: 12,
                              textAlign: "center",
                              justifyContent: "center",
                            }}
                          >
                            <HistoryIcon size={13} /> Attendance log
                          </button>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Panel>
          </section>

          <section style={{ display: "grid", gap: 14 }}>
            <AttendanceSniper data={data.overallSummary} schedule={data.bunkableDays} />
          </section>

          {data.upcomingClasses.length > 0 && (
            <section style={{ display: "grid", gap: 14 }}>
              <Panel
                title="Upcoming Classes"
                subtitle="Next classes scheduled on your timetable."
              >
                <div
                  className="schedule-reference-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 12,
                  }}
                >
                  {data.upcomingClasses.slice(0, 3).map((entry) => (
                    <div
                      className="surface-card schedule-reference-card interactive-row"
                      key={`${entry.courseCode ?? "holiday"}-${entry.start}-${entry.end}`}
                      style={{
                        display: "grid",
                        gap: 8,
                        padding: 14,
                        borderRadius: 12,
                        border: "1px solid var(--border)",
                        background: "var(--bg-card)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 10,
                          alignItems: "start",
                        }}
                      >
                        <div style={{ display: "grid", gap: 3 }}>
                          <strong style={{ fontSize: 14, lineHeight: 1.35 }}>{entry.courseName ?? entry.title}</strong>
                          <div style={{ color: "var(--text-secondary)", fontSize: 12.5, fontWeight: 500 }}>
                            {(entry.courseCode ?? "NA") + " • " + (entry.courseCompName ?? "CLASS")}
                          </div>
                        </div>
                        <span
                          className="status-badge status-badge--info"
                          style={{
                            padding: "4px 8px",
                            borderRadius: 6,
                            fontSize: 11.5,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {formatScheduleDay(entry.start)}
                        </span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: 12.5 }}>
                        <Clock size={12} />
                        {formatScheduleTime(entry.start)} - {formatScheduleTime(entry.end)}
                        {entry.classRoom ? ` • ${entry.classRoom}` : ""}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: 12 }}>
                        <User size={12} />
                        {entry.facultyName ? `Faculty: ${entry.facultyName}` : "Faculty unavailable"}
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </section>
          )}

          {activeDetailsSubject && (
            <OverlayDialog
              title={activeDetailsSubject.title}
              subtitle={`${activeDetailsSubject.courseCode} • ${activeDetailsSubject.componentName}`}
              onClose={handlers.closeSubjectOverlay}
              headerAction={
                <span
                  className={`status-badge ${
                    activeDetailsSubject.percentage >= 75
                      ? "status-badge--success"
                      : "status-badge--danger"
                  }`}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Current {activeDetailsSubject.percentage.toFixed(1)}%
                </span>
              }
            >
              <div style={{ display: "grid", gap: 14 }}>
                <div style={{ color: "var(--text-secondary)", fontSize: 13.5 }}>
                  Full breakdown for this subject.
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: 8,
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                  }}
                >
                  <Metric label="Present" value={String(activeDetailsSubject.present)} />
                  <Metric label="Extra" value={String(activeDetailsSubject.extraAttendance)} />
                  <Metric label="Total" value={String(activeDetailsSubject.total)} />
                  <Metric label="Upcoming" value={String(activeDetailsSubject.upcomingCount)} />
                  <Metric label="Selected" value={String(activeDetailsSubject.plannedBunkCount)} />
                  <Metric
                    label="If all attended"
                    value={`${activeDetailsSubject.projectedPresent}/${activeDetailsSubject.projectedTotal}`}
                  />
                  <Metric label="Safe bunks" value={String(activeDetailsSubject.safeBunks)} />
                  <Metric label="Needed to 75%" value={String(activeDetailsSubject.classesNeeded)} />
                </div>

                {activeOverlayGuidance && (
                  <div
                    style={{
                      color: activeOverlayGuidance.tone,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {activeOverlayGuidance.text}
                  </div>
                )}
              </div>
            </OverlayDialog>
          )}

          {activePlannerSubject && (
            <OverlayDialog
              title={activePlannerSubject.title}
              subtitle={`${activePlannerSubject.courseCode} • ${activePlannerSubject.componentName}`}
              onClose={handlers.closeSubjectOverlay}
              headerAction={
                <span
                  className="status-badge status-badge--info"
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Selected {activePlannerSubject.plannedBunkCount}
                </span>
              }
            >
              <div
                style={{
                  display: "grid",
                  gap: 14,
                  minHeight: 0,
                  height: "100%",
                  gridTemplateRows: "auto auto minmax(0, 1fr)",
                }}
              >
                <div style={{ color: "var(--text-secondary)", fontSize: 13.5 }}>
                  Choose the classes you may skip this week to preview the impact.
                </div>

                <div
                  style={{
                    display: "grid",
                    gap: 10,
                    padding: 12,
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "baseline",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--text-primary)" }}>
                      After selected bunks
                    </div>
                    <div
                      style={{
                        color:
                          activePlannerSubject.bunkAdjustedPercentage >= 75
                            ? "var(--success)"
                            : "var(--danger)",
                        fontWeight: 700,
                        fontSize: 16,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {activePlannerSubject.bunkAdjustedPercentage.toFixed(1)}%
                    </div>
                  </div>

                  <ProgressBar
                    label={`After bunks (${activePlannerSubject.plannedBunkCount} selected)`}
                    percentage={activePlannerSubject.bunkAdjustedPercentage}
                    healthy={activePlannerSubject.bunkAdjustedPercentage >= 75}
                  />

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                      gap: 8,
                      color: "var(--text-secondary)",
                      fontSize: 13,
                    }}
                  >
                    <Metric label="Current" value={`${activePlannerSubject.percentage.toFixed(1)}%`} />
                    <Metric
                      label="After"
                      value={`${activePlannerSubject.bunkAdjustedPercentage.toFixed(1)}%`}
                    />
                    <Metric
                      label="Change"
                      value={formatPercentageDelta(activePlannerSubject.bunkImpact)}
                    />
                    <Metric label="Selected" value={String(activePlannerSubject.plannedBunkCount)} />
                  </div>
                </div>

                {activePlannerSubject.matchingUpcomingClasses.length > 0 ? (
                  <div
                    style={{
                      display: "grid",
                      gap: 8,
                      minHeight: 0,
                      overflowY: "auto",
                      paddingRight: 4,
                      alignContent: "start",
                    }}
                  >
                    {activePlannerSubject.matchingUpcomingClasses.map((entry) => {
                      const entryKey = getScheduleEntryKey(entry);
                      const isChecked = data.plannedBunks.has(entryKey);

                      return (
                        <label
                          className="surface-card interactive-row"
                          key={entryKey}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "20px minmax(0, 1fr)",
                            gap: 10,
                            alignItems: "start",
                            padding: 12,
                            borderRadius: 10,
                            border: `1px solid ${isChecked ? "var(--primary)" : "var(--border)"}`,
                            background: isChecked ? "var(--primary-soft)" : "var(--bg-card)",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handlers.handleBunkToggle(entry)}
                            style={{ marginTop: 3 }}
                          />
                          <div style={{ display: "grid", gap: 3 }}>
                            <div style={{ fontWeight: 650, fontSize: 13.5, color: "var(--text-primary)" }}>
                              {formatScheduleDay(entry.start)}
                            </div>
                            <div style={{ color: "var(--text-secondary)", fontSize: 13 }}>
                              {formatScheduleTime(entry.start)} - {formatScheduleTime(entry.end)}
                            </div>
                            <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                              {entry.courseName ?? activePlannerSubject.title}
                              {entry.classRoom ? ` • ${entry.classRoom}` : ""}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <EmptyMessage message="No bunkable classes are available for this subject right now." />
                )}
              </div>
            </OverlayDialog>
          )}

          {activeDatewiseSubject && (
            <OverlayDialog
              title={activeDatewiseSubject.title}
              subtitle={`${activeDatewiseSubject.courseCode} • ${activeDatewiseSubject.componentName}`}
              onClose={handlers.closeSubjectOverlay}
              headerAction={
                <span
                  className={`status-badge ${
                    activeDatewiseSubject.percentage >= 75
                      ? "status-badge--success"
                      : "status-badge--danger"
                  }`}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Current {activeDatewiseSubject.percentage.toFixed(1)}%
                </span>
              }
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  minHeight: 0,
                  height: "100%",
                }}
              >
                {/* COMPACT SUMMARY HEADER */}
                <div
                  style={{
                    display: "grid",
                    gap: 8,
                    padding: "10px 14px",
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card-subtle)",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}>
                      {activeDatewiseState
                        ? `${activeDatewiseState.presentCount}/${activeDatewiseState.lectureCount} Present (${activeDatewiseState.percent?.toFixed(1) ?? activeDatewiseSubject.percentage.toFixed(1)}%)`
                        : `${activeDatewiseSubject.present}/${activeDatewiseSubject.total} Present (${activeDatewiseSubject.percentage.toFixed(1)}%)`}
                    </div>

                    <button
                      className="action-button action-button--secondary"
                      type="button"
                      onClick={() => setShowDatewiseDetails((prev) => !prev)}
                      style={{ padding: "3px 9px", fontSize: 11.5, borderRadius: 6 }}
                    >
                      {showDatewiseDetails ? "Hide stats" : "Show stats"}
                    </button>
                  </div>

                  {activeOverlayGuidance && (
                    <div
                      style={{
                        color: activeOverlayGuidance.tone,
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      {activeOverlayGuidance.text}
                    </div>
                  )}

                  {showDatewiseDetails && (
                    <div style={{ display: "grid", gap: 8, paddingTop: 4 }}>
                      <ProgressBar
                        label="Current"
                        percentage={activeDatewiseSubject.percentage}
                        healthy={activeDatewiseSubject.percentage >= 75}
                      />
                      <ProgressBar
                        label={`If attended all classes this week (${activeDatewiseSubject.upcomingCount} left)`}
                        percentage={activeDatewiseSubject.projectedPercentage}
                        healthy={activeDatewiseSubject.projectedPercentage >= 75}
                      />
                      {activeDatewiseState && (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                            gap: 8,
                            paddingTop: 2,
                          }}
                        >
                          <Metric label="Present" value={String(activeDatewiseState.presentCount)} />
                          <Metric label="Lectures" value={String(activeDatewiseState.lectureCount)} />
                          <Metric label="Extra" value={String(activeDatewiseState.extraAttendance)} />
                          <Metric
                            label="Effective"
                            value={`${activeDatewiseState.percent?.toFixed(1) ?? "0.0"}%`}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {isActiveDatewiseLoading ? (
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      background: "var(--bg-card)",
                      color: "var(--text-secondary)",
                      border: "1px solid var(--border)",
                      textAlign: "center",
                      fontSize: 13,
                    }}
                  >
                    Loading attendance log...
                  </div>
                ) : activeDatewiseError ? (
                  <Notice tone="var(--danger)" background="var(--danger-soft)">
                    {activeDatewiseError}
                  </Notice>
                ) : activeDatewiseState ? (
                  activeDatewiseState.lectures.length > 0 ? (
                    <div
                      style={{
                        display: "grid",
                        gap: 8,
                        flex: 1,
                        minHeight: 0,
                        overflowY: "auto",
                        paddingRight: 2,
                        alignContent: "start",
                        WebkitOverflowScrolling: "touch",
                      }}
                    >
                      {activeDatewiseState.lectures.map((lecture, index) => {
                        const statusTheme = getAttendanceStatusTheme(lecture.attendance);

                        return (
                          <div
                            className="surface-card interactive-row"
                            key={`${lecture.planLecDate ?? "unknown"}-${lecture.timeSlot ?? index}-${lecture.attendance ?? "na"}`}
                            style={{
                              display: "grid",
                              gap: 6,
                              padding: 12,
                              borderRadius: 10,
                              border: "1px solid var(--border)",
                              background: "var(--bg-card)",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: 12,
                                alignItems: "start",
                                flexWrap: "wrap",
                              }}
                            >
                              <div style={{ display: "grid", gap: 3 }}>
                                <div style={{ fontWeight: 650, fontSize: 13.5, color: "var(--text-primary)" }}>
                                  {formatDatewiseLectureDate(
                                    lecture.planLecDate,
                                    lecture.dayName,
                                  )}
                                </div>
                                <div style={{ color: "var(--text-secondary)", fontSize: 13 }}>
                                  {lecture.timeSlot ?? "Time not available"}
                                </div>
                                <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                                  {lecture.lectureType ?? "Lecture type unavailable"}
                                </div>
                              </div>

                              <span
                                className="status-badge"
                                style={{
                                  padding: "4px 8px",
                                  borderRadius: 6,
                                  background: statusTheme.background,
                                  color: statusTheme.color,
                                  fontWeight: 600,
                                  fontSize: 11.5,
                                }}
                              >
                                {lecture.attendance ?? "Not marked"}
                              </span>
                            </div>

                            {lecture.attendanceAdjustmentDetails && (
                              <div
                                style={{
                                  padding: "8px 10px",
                                  borderRadius: 8,
                                  background: "var(--bg-card-subtle)",
                                  color: "var(--text-secondary)",
                                  fontSize: 12,
                                }}
                              >
                                {lecture.attendanceAdjustmentDetails}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <EmptyMessage message="No lecture entries were returned for this subject." />
                  )
                ) : (
                  <EmptyMessage message="Open this to load the attendance log." />
                )}
              </div>
            </OverlayDialog>
          )}
        </>
      )}
    </>
  );
}
