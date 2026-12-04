import React from "react";
import { Panel, EmptyMessage } from "../components/UI";
import { Clock, MapPin, User } from "../components/Icons";
import type { ScheduleEntry } from "../types/kiet";
import type { StudentExamInfo } from "../data/eseDatesheet";
import { LAST_CLASS_DATE, getAcademicPhaseForDate } from "../data/eseDatesheet";
import type { AcademicEvent } from "../services/academicEvents";
import { formatIsoDate, formatScheduleDay, formatScheduleTime, parseKietDateTime } from "../utils/date";

export interface CalendarData {
  upcomingClasses: ScheduleEntry[];
  currentWeekFullClasses: ScheduleEntry[];
  studentExamInfo?: StudentExamInfo | null;
  applicableAcademicEvents?: AcademicEvent[];
}

export function CalendarPage({ data }: { data: CalendarData }) {
  const groupedClasses = data.currentWeekFullClasses.reduce((acc, cls) => {
    const dayLabel = formatScheduleDay(cls.start);
    if (!acc[dayLabel]) acc[dayLabel] = [];
    acc[dayLabel].push(cls);
    return acc;
  }, {} as Record<string, ScheduleEntry[]>);

  const dayLabels = Object.keys(groupedClasses);
  dayLabels.sort((a, b) => {
    return parseKietDateTime(groupedClasses[a][0].start).getTime() - parseKietDateTime(groupedClasses[b][0].start).getTime();
  });

  const todayIso = formatIsoDate(new Date());
  const academicPhase = getAcademicPhaseForDate(todayIso);

  return (
    <section style={{ display: "grid", gap: 14 }}>
      <Panel
        title="Weekly Timetable"
        subtitle={
          todayIso <= LAST_CLASS_DATE
            ? "Remaining classes for this week (last day of college: Dec 9, followed by Prep Break)."
            : "Odd Semester 2026-27 classes concluded on Dec 9."
        }
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 12px",
            borderRadius: 8,
            marginBottom: 12,
            background: academicPhase.kind === "regular" ? "var(--info-soft)" : "var(--warning-soft)",
            border: `1px solid ${academicPhase.kind === "regular" ? "var(--info-border)" : "var(--warning-border)"}`,
            color: "var(--text-primary)",
            fontSize: 12.5,
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span>
            <strong>Semester Timeline:</strong> Last day of classes is <strong>Dec 9</strong> • Prep Break <strong>Dec 10–13</strong> • ESE <strong>Dec 14–31</strong>.
          </span>
        </div>
        {data.applicableAcademicEvents && data.applicableAcademicEvents.length > 0 && (
          <div style={{ display: "grid", gap: 8, marginBottom: 14 }}>
            {data.applicableAcademicEvents.map((ev) => (
              <div
                key={ev.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: ev.is_off_day ? "var(--warning-soft)" : "var(--info-soft)",
                  border: `1px solid ${ev.is_off_day ? "var(--warning-border)" : "var(--info-border)"}`,
                  color: "var(--text-primary)",
                  fontSize: 12.5,
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <span>
                  <strong>{ev.title}</strong>: {ev.is_off_day ? "Classes Off" : `Working Day (${ev.mirror_day || "Normal"} Timetable)`} ({ev.start_date === ev.end_date ? ev.start_date : `${ev.start_date} to ${ev.end_date}`})
                </span>
                <span className="status-badge status-badge--neutral" style={{ fontSize: 11 }}>
                  {ev.affected_branches.includes("ALL") ? "All Branches" : ev.affected_branches.join(", ")}
                </span>
              </div>
            ))}
          </div>
        )}

        {dayLabels.length === 0 ? (
          <EmptyMessage
            message={
              academicPhase.kind === "prep_break"
                ? "Prep Break active (Dec 10–13). No classes scheduled."
                : academicPhase.kind === "ese_window"
                ? "End Semester Exams are underway (Dec 14–31). Check the Exam tab for your datesheet."
                : "No remaining classes found for this week."
            }
          />
        ) : (
          <div className="schedule-scroll-container">
            <div style={{ display: "flex", gap: 14, minWidth: "max-content", paddingBottom: 6 }}>
              {dayLabels.map((dayLabel) => {
                const [weekday, datePart] = dayLabel.split(",");

                return (
                  <div key={dayLabel} className="schedule-day-column" style={{ width: 280, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ 
                      fontWeight: 700, 
                      fontSize: 14, 
                      color: "var(--text-primary)",
                      borderBottom: "1.5px solid var(--border)", 
                      paddingBottom: 8, 
                      marginBottom: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between"
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>{weekday}</span>
                      {datePart && (
                        <span className="status-badge status-badge--neutral" style={{ fontSize: 11, padding: "2px 6px" }}>
                          {datePart.trim()}
                        </span>
                      )}
                    </div>
                    
                    {groupedClasses[dayLabel].map((entry) => (
                      <div
                        className="standard-card schedule-reference-card interactive-row"
                        key={`${entry.courseCode ?? "holiday"}-${entry.start}-${entry.end}`}
                        style={{
                          display: "grid",
                          gap: 6,
                          padding: "12px 14px",
                          borderRadius: 10,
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
                          <div style={{ display: "grid", gap: 2 }}>
                            <strong style={{ lineHeight: 1.3, fontSize: 14, color: "var(--text-primary)" }}>
                              {entry.courseName ?? entry.title}
                            </strong>
                            <div style={{ color: "var(--text-secondary)", fontSize: 12, fontWeight: 500 }}>
                              {(entry.courseCode ?? "NA") + " • " + (entry.courseCompName ?? "CLASS")}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)", fontSize: 12, fontWeight: 500, marginTop: 2 }}>
                          <Clock size={12} style={{ color: "var(--primary)" }} />
                          <span>{formatScheduleTime(entry.start)} - {formatScheduleTime(entry.end)}</span>
                        </div>
                        
                        <div style={{ display: "flex", flexDirection: "column", gap: 3, marginTop: 2 }}>
                          {entry.classRoom && (
                            <div style={{ color: "var(--text-secondary)", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                              <MapPin size={12} style={{ color: "var(--text-muted)" }} />
                              <span>{entry.classRoom}</span>
                            </div>
                          )}
                          <div style={{ color: "var(--text-secondary)", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                            <User size={12} style={{ color: "var(--text-muted)" }} />
                            <span>{entry.facultyName || "Faculty unavailable"}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Panel>
    </section>
  );
}
