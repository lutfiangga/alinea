import { useEffect, useRef, useState } from 'react';
import {
  ClassLevel,
  DayFilter,
  StudioClass,
  filterClasses,
} from '../utils/studioLogic';
import { createArchitecturalReveals } from '../utils/scrollAnimations';
import { TranslationContent } from '../utils/i18n';

interface ScheduleSectionProps {
  copy: TranslationContent['schedule'];
  classes: StudioClass[];
  bookedClassIds: string[];
  onReserveClass: (cls: StudioClass) => void;
}

const DAYS: DayFilter[] = ['Today', 'Tomorrow', 'Weekend'];
const LEVELS: ClassLevel[] = ['All', 'Foundation', 'Dynamic', 'Athletic'];

export function ScheduleSection({
  copy,
  classes,
  bookedClassIds,
  onReserveClass,
}: ScheduleSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedDay, setSelectedDay] = useState<DayFilter>('Today');
  const [selectedLevel, setSelectedLevel] = useState<ClassLevel>('All');

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = createArchitecturalReveals(sectionRef.current, [
      { targets: '.schedule-reveal', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.schedule-row', y: 18, stagger: 0.06, start: 'top 80%' },
    ]);

    return () => ctx?.revert();
  }, []);

  const visibleClasses = filterClasses(classes, selectedLevel, selectedDay);

  return (
    <section id="schedule" ref={sectionRef} className="py-20 md:py-28 bg-[#F6F1EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="schedule-reveal text-xs font-medium tracking-wide text-[#695D56] mb-3">
              {copy.eyebrow}
            </p>
            <h2
              className="schedule-reveal font-display font-semibold tracking-tight text-[#28211E] leading-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {copy.heading}
            </h2>
          </div>

          {bookedClassIds.length > 0 && (
            <div
              data-testid="reserved-summary"
              className="text-sm font-medium text-[#7D4E45] bg-[#F2E4DC] border border-[#E2D6CA] px-4 py-2.5 rounded-full tabular-nums"
            >
              {copy.reservedLabel}: {bookedClassIds.length}
            </div>
          )}
        </div>

        {/* Filter Controls */}
        <div className="schedule-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8">
          <div
            role="group"
            aria-label="Filter by day"
            className="inline-flex items-center gap-1 p-1 bg-[#EAE0D6] rounded-full w-fit"
          >
            {DAYS.map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FBF8F4] text-[#28211E] shadow-xs'
                      : 'text-[#695D56] hover:text-[#28211E]'
                  }`}
                >
                  {copy.days[day]}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by movement level"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0D6] rounded-full w-fit"
          >
            {LEVELS.map((level) => {
              const active = selectedLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FBF8F4] text-[#28211E] shadow-xs'
                      : 'text-[#695D56] hover:text-[#28211E]'
                  }`}
                >
                  {copy.levels[level]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Class Timetable List */}
        {visibleClasses.length > 0 ? (
          <div className="bg-[#FBF8F4] border border-[#E2D6CA] rounded-3xl divide-y divide-[#E2D6CA]">
            {visibleClasses.map((cls) => {
              const isBooked = bookedClassIds.includes(cls.id);
              const isFull = cls.spotsLeft === 0;
              const localizedClass = copy.classes[cls.id] ?? {
                title: cls.title,
                apparatus: cls.apparatus,
              };

              return (
                <div
                  key={cls.id}
                  data-testid={`class-row-${cls.id}`}
                  className="schedule-row p-5 md:px-8 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                    <div className="w-24 shrink-0">
                      <span className="font-mono tabular-nums text-lg font-medium text-[#28211E] block">
                        {cls.time}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#695D56]">
                        {cls.durationMin} {copy.minLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#28211E]">
                        {localizedClass.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#695D56] mt-1">
                        <span>{copy.levels[cls.level]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{localizedClass.apparatus}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {copy.coachPrefix} {cls.instructor}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pt-2 md:pt-0">
                    <span className="font-mono tabular-nums text-xs text-[#5C5049] whitespace-nowrap shrink-0">
                      {copy.spotsOpen(cls.spotsLeft, cls.totalSpots)}
                    </span>

                    <button
                      type="button"
                      disabled={isBooked || isFull}
                      onClick={() => onReserveClass(cls)}
                      aria-label={`${copy.reserveBtn} ${localizedClass.title} ${cls.time}`}
                      className={`px-5 py-2.5 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isBooked
                          ? 'bg-[#F2E4DC] text-[#7D4E45] cursor-default'
                          : isFull
                            ? 'bg-[#EAE0D6] text-[#9F9188] cursor-not-allowed'
                            : 'bg-[#28211E] hover:bg-[#7D4E45] text-white cursor-pointer'
                      }`}
                    >
                      {isBooked ? copy.reservedBtn : isFull ? copy.fullBtn : copy.reserveBtn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#FBF8F4] border border-[#E2D6CA] rounded-3xl p-10 text-center flex flex-col items-center gap-4">
            <p className="text-base font-medium text-[#28211E]">
              {copy.emptyTitle(copy.levels[selectedLevel], copy.days[selectedDay])}
            </p>
            <p className="text-sm text-[#695D56] max-w-[44ch]">{copy.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => setSelectedLevel('All')}
              className="px-5 py-2.5 text-xs font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150 cursor-pointer"
            >
              {copy.resetFilterBtn}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
