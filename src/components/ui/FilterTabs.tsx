"use client";

interface FilterTabsProps<T extends string> {
  options: T[];
  active: T;
  onChange: (value: T) => void;
}

export default function FilterTabs<T extends string>({
  options,
  active,
  onChange,
}: FilterTabsProps<T>) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          role="tab"
          aria-selected={option === active}
          onClick={() => onChange(option)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            option === active ? "bg-pine text-paper" : "bg-mist text-pine hover:bg-pine/15"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
