import React from 'react';

export const ItineraryTimeline = ({ itinerary, onRegenerateDay, onToggleLockActivity }) => {
  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="p-12 text-center bg-surface border border-outline-variant/30">
        <p className="text-xs font-sans uppercase tracking-widest text-secondary">No timeline details available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {itinerary.map((day) => (
        <div key={day.dayNumber} className="bg-surface border border-outline-variant/30 p-6 md:p-8 space-y-6">
          {/* Day Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-outline-variant/30 pb-4 gap-2">
            <div>
              <span className="text-[10px] font-sans font-semibold uppercase tracking-widest text-secondary block mb-1">
                Day {day.dayNumber} • Journey Timeline
              </span>
              <h3 className="font-serif text-2xl text-primary">{day.title}</h3>
            </div>
            {onRegenerateDay && (
              <button
                onClick={() => onRegenerateDay(day.dayNumber)}
                className="text-xs font-sans font-semibold uppercase tracking-wider text-primary border border-outline-variant/40 px-3 py-1.5 hover:bg-primary hover:text-on-primary transition-colors flex items-center gap-1.5 w-max"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                <span>Regenerate Day</span>
              </button>
            )}
          </div>

          {/* Activities Timeline */}
          <div className="relative pl-6 sm:pl-8 border-l border-outline-variant/40 space-y-8 my-4">
            {day.activities?.map((act, actIdx) => (
              <div key={actIdx} className="relative group">
                {/* Timeline Dot Node */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-3.5 h-3.5 rounded-full bg-surface border-2 border-primary group-hover:bg-primary transition-colors" />

                <div className="bg-surface-container-low border border-outline-variant/20 p-5 hover:border-outline-variant/50 transition-colors space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-2">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-sm font-semibold text-primary">{act.time}</span>
                      <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 bg-primary-container text-on-primary border border-outline-variant/30">
                        {act.category || 'Activity'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {onToggleLockActivity && (
                        <button
                          type="button"
                          onClick={() => onToggleLockActivity(day.dayNumber, actIdx)}
                          className={`text-xs flex items-center gap-1 font-sans ${act.isLocked ? 'text-on-tertiary-container font-semibold' : 'text-secondary hover:text-primary'}`}
                          title={act.isLocked ? 'Activity locked (preserved during regeneration)' : 'Click to lock activity'}
                        >
                          <span className="material-symbols-outlined text-xs">{act.isLocked ? 'lock' : 'lock_open'}</span>
                          <span>{act.isLocked ? 'Locked' : 'Lock'}</span>
                        </button>
                      )}
                      {act.duration && (
                        <span className="text-[11px] font-sans text-secondary flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">schedule</span> {act.duration}
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="font-serif text-lg text-primary">{act.title}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{act.description}</p>

                  <div className="flex flex-wrap justify-between items-center pt-2 text-xs text-secondary border-t border-outline-variant/10">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-on-tertiary-container">location_on</span> {act.location}
                    </span>
                    {act.cost > 0 ? (
                      <span className="font-serif font-semibold text-primary">₹{act.cost.toLocaleString()}</span>
                    ) : (
                      <span className="text-[10px] uppercase font-sans tracking-wider text-secondary">Inclusive</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};


