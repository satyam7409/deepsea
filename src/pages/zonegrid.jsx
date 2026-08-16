import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function ZoneGrid({ activeZones = [] }) {
  const zones = Array.from({ length: 64 }, (_, i) => i + 1);
  const gridRef = useRef(null);
  const [hoveredZone, setHoveredZone] = useState(null);

  // const getZoneClass = (zoneNumber) => {
  //   if (activeZones.includes(zoneNumber)) {
  //     return "zone-searching";
  //   }
  //   return "zone-inactive";
  // };

  const getZoneStatus = (zoneNumber) => {
    if (zoneNumber <= 12) return "complete";
    if (zoneNumber <= 34) return "searching";
    if (zoneNumber <= 50) return "comparing";
    return "inactive";
  };

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cells = grid.querySelectorAll(".zone-cell");

    // Initial wave animation
    gsap.fromTo(
      cells,
      { scale: 0, rotationY: -180, opacity: 0 },
      {
        scale: 1,
        rotationY: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.03,
        ease: "back.out(1.7)",
      }
    );

    // Continuous floating for active zones
    activeZones.forEach((zoneNumber, index) => {
      const cell = grid.querySelector(`[data-zone="${zoneNumber}"]`);
      if (cell) {
        gsap.to(cell, {
          y: -5,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.5,
        });
      }
    });
  }, [activeZones]);

  const handleZoneHover = (zoneNumber, isHovering) => {
    setHoveredZone(isHovering ? zoneNumber : null);

    const grid = gridRef.current;
    if (!grid) return;
    const cell = grid.querySelector(`[data-zone="${zoneNumber}"]`);
    if (!cell) return;

    if (isHovering) {
      gsap.to(cell, {
        scale: 1.2,
        rotationY: 180,
        z: 50,
        boxShadow: "0 10px 25px rgba(0, 172, 193, 0.5)",
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(cell, {
        scale: activeZones.includes(zoneNumber) ? 1.05 : 1,
        rotationY: 0,
        z: 0,
        boxShadow: "none",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  return (
    <div className="relative">
      <div
        ref={gridRef}
        className="zone-grid perspective-card grid grid-cols-8 gap-2"
        data-testid="zone-grid"
      >
        {zones.map((zoneNumber) => {
          const status = getZoneStatus(zoneNumber);
          const isActive = activeZones.includes(zoneNumber);

          return (
            <div
              key={zoneNumber}
              className={`zone-cell cursor-pointer transition-all duration-300 rounded-lg flex items-center justify-center font-semibold select-none ${
                isActive ? "shadow-lg" : ""
              }`}
              data-testid={`zone-cell-${zoneNumber}`}
              data-zone={zoneNumber}
              onMouseEnter={() => handleZoneHover(zoneNumber, true)}
              onMouseLeave={() => handleZoneHover(zoneNumber, false)}
              style={{
                transformStyle: "preserve-3d",
                background:
                  status === "complete"
                    ? "linear-gradient(135deg, hsl(120, 60%, 50%), hsl(147, 78%, 42%))"
                    : status === "searching"
                    ? "linear-gradient(135deg, hsl(188, 100%, 42%), hsl(201, 83%, 42%))"
                    : status === "comparing"
                    ? "linear-gradient(135deg, hsl(201, 83%, 42%), hsl(280, 67%, 50%))"
                    : "hsl(var(--slate-700))",
                boxShadow: isActive ? "0 0 15px hsl(188, 100%, 42%)" : "none",
                color: isActive ? "white" : "gray",
                height: 40,
                userSelect: "none",
              }}
            >
              <div className="relative z-10">{zoneNumber}</div>
              {hoveredZone === zoneNumber && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none">
                  Zone {zoneNumber}: {status}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Zone Statistics */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-brand-100">
        <div className="glass-card p-3 rounded">
          <div className="text-lg font-bold text-green-400">12</div>
          <div className="text-xs text-brand-400">Complete</div>
        </div>
        <div className="glass-card p-3 rounded">
          <div className="text-lg font-bold text-primary">22</div>
          <div className="text-xs text-brand-400">Searching</div>
        </div>
        <div className="glass-card p-3 rounded">
          <div className="text-lg font-bold text-purple-400">16</div>
          <div className="text-xs text-brand-400">Comparing</div>
        </div>
        <div className="glass-card p-3 rounded">
          <div className="text-lg font-bold text-brand-500">14</div>
          <div className="text-xs text-brand-400">Inactive</div>
        </div>
      </div>
    </div>
  );
}
