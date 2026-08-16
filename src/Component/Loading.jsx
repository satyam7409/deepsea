import React from 'react';
import { TestTubeDiagonal } from 'lucide-react';

const OceanLoader = () => (
  <div className="fixed inset-0 bg-gradient-to-br from-brandCinnamon-950 via-[#2c170b] to-brandCinnamon-900 flex items-center justify-center z-50 p-4 transition-all">
    <div className="text-center relative select-none">
      {/* Sonar Ripple Cinnamon Animation */}
      <div className="relative w-48 h-48 flex items-center justify-center mx-auto mb-10">
        <div className="absolute inset-0 rounded-full border-2 border-brandCinnamon-600 opacity-75 animate-sonar-ripple" style={{ animationDelay: '0s' }} />
        <div className="absolute inset-0 rounded-full border-2 border-brandCinnamon-500 opacity-60 animate-sonar-ripple" style={{ animationDelay: '0.4s', transform: 'scale(0.15)' }} />
        <div className="absolute inset-0 rounded-full border-2 border-brandCinnamon-400 opacity-45 animate-sonar-ripple" style={{ animationDelay: '0.8s', transform: 'scale(0.1)' }} />
        <div className="absolute inset-0 rounded-full border-2 border-brandCinnamon-300 opacity-30 animate-sonar-ripple" style={{ animationDelay: '1.2s', transform: 'scale(0.05)' }} />
        {/* Central Icon - Cinnamon Glow */}
        <div className="relative w-24 h-24 bg-brandCinnamon-950 border-2 border-brandCinnamon-700 rounded-full flex items-center justify-center shadow-2xl overflow-hidden
          before:absolute before:inset-0 before:bg-gradient-to-br before:from-brandCinnamon-400/40 before:to-brandCinnamon-800/30 before:rounded-full animate-pulse-glow">
          <TestTubeDiagonal className="h-12 w-12 text-brandCinnamon-200 drop-shadow-lg animate-pulse-glow" />
          {/* Radial Cinnamon Light */}
          <div className="absolute inset-0 rounded-full pointer-events-none" style={{
            background: 'radial-gradient(closest-side, rgba(211,145,76,0.12), transparent 80%)'
          }} />
        </div>
      </div>
      {/* Animated Text */}
      <h3 className="text-3xl font-extrabold text-brandCinnamon-50 mb-3 tracking-wide animate-fade-in" style={{ animationDelay: '0.15s' }}>
        Diving into the Data Depths
      </h3>
      <p className="text-brandCinnamon-200 font-light mb-8 text-lg animate-fade-in" style={{ animationDelay: '0.32s' }}>
        Unveiling secrets of ocean eDNA...
      </p>
      {/* Progress Bar */}
      <div className="w-80 h-1.5 bg-brandCinnamon-900 rounded-full mx-auto overflow-hidden shadow-inner">
        <div className="h-full bg-gradient-to-r from-brandCinnamon-400 to-brandCinnamon-700 rounded-full animate-loading-progress shadow-lg" />
      </div>
    </div>
  </div>
);

export default OceanLoader;
