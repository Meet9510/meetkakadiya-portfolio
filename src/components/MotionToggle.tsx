import React from 'react';
import { Pause, Play } from 'lucide-react';

interface MotionToggleProps {
  motionEnabled: boolean;
  onToggle: () => void;
}

export const MotionToggle: React.FC<MotionToggleProps> = ({
  motionEnabled,
  onToggle,
}) => {
  return (
    <button
      type="button"
      className="motion-toggle"
      onClick={onToggle}
      aria-pressed={motionEnabled}
      title="Toggle particle and scroll motion"
    >
      {motionEnabled ? <Pause size={12} /> : <Play size={12} />}
      <span>{motionEnabled ? 'MOTION ON' : 'MOTION OFF'}</span>
    </button>
  );
};
