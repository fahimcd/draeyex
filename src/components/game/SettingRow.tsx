import { ReactNode } from "react";

export const SettingRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-3 py-1.5">
    <span className="font-pixel-body text-lg text-white/90 flex-1">{label}</span>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

export const Toggle = ({ value, onClick }: { value: boolean; onClick?: () => void }) => (
  <button className={`mc-toggle ${value ? "on" : "off"}`} onClick={onClick} type="button">
    {value ? "ON" : "OFF"}
  </button>
);

export const Stepper = ({ value, suffix = "" }: { value: string | number; suffix?: string }) => (
  <span className="mc-toggle" style={{ minWidth: 80 }}>
    {value}
    {suffix}
  </span>
);

export const Slider = ({ value, max = 100, label }: { value: number; max?: number; label?: string }) => (
  <div className="w-52">
    <div className="mc-slider-track">
      <div className="mc-slider-fill" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      <div className="absolute inset-0 flex items-center justify-center font-pixel text-[8px] text-white">
        {label ?? `${value}${max === 100 ? "%" : ""}`}
      </div>
    </div>
  </div>
);
