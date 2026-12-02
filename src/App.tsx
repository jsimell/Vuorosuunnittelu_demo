import { useEffect, useRef, useState } from "react";
import type { Employee, Location, Weekday } from "./mock-data/types";
import { employees } from "./mock-data/employees";
import { fetchEmployeeAvailability } from "./mock-data/availability";
import { oneTime } from "./mock-data/one-time";
import { recurring } from "./mock-data/recurring";
import { getTravelTime } from "./mock-data/travel-times";
import Header from "./components/layout/Header";
import MainSection from "./components/layout/MainSection";
import Sidebar from "./components/layout/Sidebar";
import LocationList, { type SortKey } from "./components/locations/LocationList";
import DaySchedule from "./components/schedule/DaySchedule";
import {
  TIMELINE_START_MINUTE,
  type Assignment,
  type EmployeeGroup,
  type Plan,
  type PositionedJob,
} from "./components/schedule/types";
import { getScheduledWorkMinutes } from "./components/schedule/workTime";
import { addDays, dateStamp, dayKey, demoWeek } from "./utils/date";

const STORE = "vuorosuunnittelu-demo-plan-v1";
const availabilityWeekdays: Weekday[] = ["monday", "tuesday", "wednesday", "thursday", "friday"];

const storedPlan = (): Plan => {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "{}") as Plan;
  } catch {
    // A stale browser value should not prevent the demo planner from opening.
    return {};
  }
};

function App() {
  const [week, setWeek] = useState(demoWeek);
  const [day, setDay] = useState(0);
  const [plan, setPlan] = useState<Plan>(storedPlan);
  const [availableEmployeeIds, setAvailableEmployeeIds] = useState<Set<string> | null>(null);
  const [sorts, setSorts] = useState<Record<"recurring" | "one-time", SortKey>>({
    recurring: "duration",
    "one-time": "duration",
  });
  const [direction, setDirection] = useState<Record<SortKey, boolean>>({
    age: true,
    duration: true,
    address: true,
    orderDate: true,
  });
  const [notice, setNotice] = useState("");
  const [assignmentLocationId, setAssignmentLocationId] = useState<string | null>(null);
  const [previewEmployeeId, setPreviewEmployeeId] = useState<string | null>(null);
  const [visibleRecurring, setVisibleRecurring] = useState(5);
  const [visibleOneTime, setVisibleOneTime] = useState(5);
  const [showScheduledRecurring, setShowScheduledRecurring] = useState(false);
  const [showScheduledOneTime, setShowScheduledOneTime] = useState(false);
  const scheduleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    setAvailableEmployeeIds(null);
    fetchEmployeeAvailability(dateStamp(week)).then((availability) => {
      if (!active) return;
      const currentWeekday = availabilityWeekdays[day] ?? "monday";
      setAvailableEmployeeIds(
        new Set(
          availability
            .filter((entry) => entry.availableWeekdays.includes(currentWeekday))
            .map((entry) => entry.employeeId),
        ),
      );
    });
    return () => {
      active = false;
    };
  }, [week, day]);

  const key = dayKey(week, day);
  const assignments = plan[key] ?? [];
  // This plan is the source of truth for planned dates; empty mock data stays unchanged.
  const scheduledDateByLocation = new Map<string, string>();
  const scheduledEmployeeByLocation = new Map<string, string>();
  for (let weekday = 0; weekday < 5; weekday++) {
    const date = dateStamp(addDays(week, weekday));
    for (const assignment of plan[dayKey(week, weekday)] ?? []) {
      if (!scheduledDateByLocation.has(assignment.locationId)) {
        scheduledDateByLocation.set(assignment.locationId, date);
        const employeeName = employees.find(
          (employee) => employee.id === assignment.employeeId,
        )?.name;
        if (employeeName) {
          scheduledEmployeeByLocation.set(assignment.locationId, employeeName);
        }
      }
    }
  }
  const locationsPlacedThisWeek = new Set(scheduledDateByLocation.keys());
  const allLocations = [...recurring, ...oneTime];
  const locationsById = new Map<string, Location>(
    allLocations.map((location) => [location.id, location] as const),
  );
  const assignmentLocation = assignmentLocationId
    ? locationsById.get(assignmentLocationId)
    : undefined;
  const isAssigning = assignmentLocation !== undefined;

  // Assignment mode is deliberately transient: only confirmation writes to the persisted plan.
  useEffect(() => {
    if (assignmentLocationId) {
      scheduleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setPreviewEmployeeId(null);
    }
  }, [assignmentLocationId]);

  useEffect(() => {
    if (!isAssigning) return;
    const cancelOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAssignmentLocationId(null);
    };
    window.addEventListener("keydown", cancelOnEscape);
    return () => window.removeEventListener("keydown", cancelOnEscape);
  }, [isAssigning]);

  const save = (next: Plan) => {
    setPlan(next);
    localStorage.setItem(STORE, JSON.stringify(next));
  };
  const beginAssignment = (location: Location) => {
    if (isAssigning) return;
    if (locationsPlacedThisWeek.has(location.id)) {
      setNotice("Kohde on jo aikataulutettu tälle viikolle.");
      return;
    }
    setNotice("");
    setPreviewEmployeeId(null);
    setAssignmentLocationId(location.id);
  };
  const confirmAssignment = (employeeId: string) => {
    if (!assignmentLocation || !assignmentLocationId) return;
    if (availableEmployeeIds && !availableEmployeeIds.has(employeeId)) return;
    // The selected job enters the existing sequence only after explicit confirmation.
    save({ ...plan, [key]: [...assignments, { locationId: assignmentLocationId, employeeId }] });
    setAssignmentLocationId(null);
  };
  const assignExisting = (locationId: string, employeeId: string) => {
    save({
      ...plan,
      [key]: assignments.map((item) =>
        item.locationId === locationId ? { ...item, employeeId } : item,
      ),
    });
  };
  const commitReorder = (next: Assignment[]) => {
    save({ ...plan, [key]: next });
  };
  const removeJob = (locationId: string) =>
    save({ ...plan, [key]: assignments.filter((item) => item.locationId !== locationId) });

  const sorted = <T extends Location>(items: T[], kind: "recurring" | "one-time"): T[] => {
    const sort = sorts[kind];
    return [...items].sort((a, b) => {
      if (sort === "address")
        return a.address.localeCompare(b.address, "fi") * (direction[sort] ? 1 : -1);
      if (sort === "duration") return (a.duration - b.duration) * (direction[sort] ? -1 : 1);
      if (sort === "orderDate" && a.kind === "one-time" && b.kind === "one-time")
        return (Date.parse(a.orderDate) - Date.parse(b.orderDate)) * (direction[sort] ? -1 : 1);
      const latest = (location: Location) =>
        location.kind === "recurring"
          ? Date.parse(location.cleaningHistory[0]?.date ?? "2000-01-01")
          : 0;
      return (latest(a) - latest(b)) * (direction[sort] ? -1 : 1);
    });
  };
  const recurringLocations = sorted(recurring, "recurring").filter(
    (location) => showScheduledRecurring || !locationsPlacedThisWeek.has(location.id),
  );
  const oneTimeLocations = sorted(oneTime, "one-time").filter(
    (location) => showScheduledOneTime || !locationsPlacedThisWeek.has(location.id),
  );

  /** Starts the first cleaning at 08:00, then lays out jobs and inter-location travel sequentially. */
  const layoutFor = (jobs: Assignment[]): PositionedJob[] => {
    let cursor = TIMELINE_START_MINUTE;
    let previousLocation: string | undefined;
    const positioned: PositionedJob[] = [];
    for (const assignment of jobs) {
      const location = locationsById.get(assignment.locationId);
      if (!location) continue;
      const travelMinutes = previousLocation
        ? (getTravelTime(previousLocation, location.locationId) ?? 16)
        : 0;
      const cleaningStart = cursor + travelMinutes;
      positioned.push({ assignment, location, travelMinutes, cleaningStart });
      cursor = cleaningStart + location.duration;
      previousLocation = location.locationId;
    }
    return positioned;
  };

  const weeklyWorkMinutesByEmployee = new Map(employees.map((employee) => [employee.id, 0]));
  for (let weekday = 0; weekday < 5; weekday++) {
    const weekdayAssignments = plan[dayKey(week, weekday)] ?? [];
    for (const employee of employees) {
      const employeeJobs = layoutFor(
        weekdayAssignments.filter((assignment) => assignment.employeeId === employee.id),
      );
      weeklyWorkMinutesByEmployee.set(
        employee.id,
        (weeklyWorkMinutesByEmployee.get(employee.id) ?? 0) +
          getScheduledWorkMinutes(employeeJobs),
      );
    }
  }

  const isAvailableToday = (employee: Employee) =>
    availableEmployeeIds === null || availableEmployeeIds.has(employee.id);
  const employeeGroups: EmployeeGroup[] = [
    {
      id: "full-time",
      label: "Kokoaikaiset työntekijät (20-40 h/vko)",
      employees: employees.filter(
        (employee) => employee.employmentCategory === "full-time" && isAvailableToday(employee),
      ),
    },
    {
      id: "part-time",
      label: "Osa-aikaiset työntekijät (10-20 h/vko)",
      employees: employees.filter(
        (employee) => employee.employmentCategory === "part-time" && isAvailableToday(employee),
      ),
    },
    {
      id: "gig-worker",
      label: "Keikkatyöntekijät (0-10 h/vko)",
      employees: employees.filter(
        (employee) => employee.employmentCategory === "gig-worker" && isAvailableToday(employee),
      ),
    },
    {
      id: "unavailable",
      label: "Ei käytettävissä",
      employees: employees.filter((employee) => !isAvailableToday(employee)),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="flex min-h-[calc(100vh-68px)] max-[720px]:block">
        <Sidebar
          week={week}
          day={day}
          disabled={isAssigning}
          onWeekChange={setWeek}
          onDayChange={setDay}
        />
        <MainSection
          week={week}
          day={day}
          notice={notice}
          isAssigning={isAssigning}
          onDismissNotice={() => setNotice("")}
        >
          <div
            className={`grid grid-cols-2 items-start gap-7 max-[1240px]:grid-cols-1 max-[1240px]:gap-1.25 ${isAssigning ? "pointer-events-none opacity-[.36] transition-opacity" : ""}`}
            aria-label="Siivouskohteet"
          >
            <LocationList
              title="Vakiokohteet"
              kicker="TOISTUVAT TYÖT"
              kind="recurring"
              locations={recurringLocations}
              totalCount={recurring.length}
              unplannedCount={
                recurring.filter((location) => !locationsPlacedThisWeek.has(location.id)).length
              }
              scheduledDateByLocation={scheduledDateByLocation}
              scheduledEmployeeByLocation={scheduledEmployeeByLocation}
              locationsPlacedThisWeek={locationsPlacedThisWeek}
              visibleCount={visibleRecurring}
              onShowMore={() =>
                setVisibleRecurring((count) => Math.min(count + 5, recurringLocations.length))
              }
              onShowLess={() => setVisibleRecurring((count) => Math.max(5, count - 5))}
              showScheduled={showScheduledRecurring}
              onShowScheduledChange={setShowScheduledRecurring}
              sort={sorts.recurring}
              direction={direction}
              onSort={(sort) => {
                setSorts((current) => ({ ...current, recurring: sort }));
                setDirection((current) => ({ ...current, [sort]: true }));
              }}
              onDirection={(sort) =>
                setDirection((current) => ({ ...current, [sort]: !current[sort] }))
              }
              disabled={isAssigning}
              onAdd={beginAssignment}
            />
            <LocationList
              title="Kertaluonteiset kohteet"
              kicker="VIIKON LISÄTYÖT"
              kind="one-time"
              locations={oneTimeLocations}
              totalCount={oneTime.length}
              unplannedCount={
                oneTime.filter((location) => !locationsPlacedThisWeek.has(location.id)).length
              }
              scheduledDateByLocation={scheduledDateByLocation}
              scheduledEmployeeByLocation={scheduledEmployeeByLocation}
              locationsPlacedThisWeek={locationsPlacedThisWeek}
              visibleCount={visibleOneTime}
              onShowMore={() =>
                setVisibleOneTime((count) => Math.min(count + 5, oneTimeLocations.length))
              }
              onShowLess={() => setVisibleOneTime((count) => Math.max(5, count - 5))}
              showScheduled={showScheduledOneTime}
              onShowScheduledChange={setShowScheduledOneTime}
              sort={sorts["one-time"]}
              direction={direction}
              onSort={(sort) => {
                setSorts((current) => ({ ...current, "one-time": sort }));
                setDirection((current) => ({ ...current, [sort]: true }));
              }}
              onDirection={(sort) =>
                setDirection((current) => ({ ...current, [sort]: !current[sort] }))
              }
              disabled={isAssigning}
              onAdd={beginAssignment}
            />
          </div>
          <DaySchedule
            key={key}
            scheduleRef={scheduleRef}
            isAssigning={isAssigning}
            assignmentLocation={assignmentLocation}
            assignmentLocationId={assignmentLocationId}
            onCancelAssignment={() => setAssignmentLocationId(null)}
            onConfirmAssignment={confirmAssignment}
            assignments={assignments}
            weeklyWorkMinutesByEmployee={weeklyWorkMinutesByEmployee}
            onCommitReorder={commitReorder}
            locationsById={locationsById}
            onAssignExisting={assignExisting}
            onRemoveJob={removeJob}
            employeeGroups={employeeGroups}
            isAvailableToday={isAvailableToday}
            previewEmployeeId={previewEmployeeId}
            onPreviewEmployee={setPreviewEmployeeId}
            layoutFor={layoutFor}
          />
        </MainSection>
      </div>
    </div>
  );
}

export default App;
