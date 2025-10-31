interface ToggleSwitchProps {
  /** Whether the switch is on */
  checked: boolean;
  /** Change handler when toggled */
  onChange: (newChecked: boolean) => void;
  /** Optional label text next to the switch */
  label?: string;
  /** Optional class names to apply to container */
  className?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  className = "",
}: ToggleSwitchProps) {
  return (
    <label
      className={`flex items-center justify-between cursor-pointer ${className}`}
    >
      {label && (
        <span className="mr-3 text-sm font-normal text-muted-foreground">
          {label}
        </span>
      )}
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onChange(!checked)}
          className="sr-only peer"
        />
        <div className="border border-gray-300 w-11 h-6 bg-muted peer-checked:bg-primary rounded-full transition-all duration-200"></div>
        <div className="bg-gray-700 absolute top-1 left-1 w-4 h-4 rounded-full transition-transform duration-200 peer-checked:translate-x-5 peer-checked:bg-secondary"></div>
      </div>
    </label>
  );
}
