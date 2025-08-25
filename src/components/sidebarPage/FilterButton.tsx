// components/FilterButton.tsx
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { FilterType } from '@/types/sidebar';

interface FilterButtonProps {
  type: FilterType;
  icon: LucideIcon;
  label: string;
  count: number;
  isActive: boolean;
  onClick: (type: FilterType) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({
  type,
  icon: Icon,
  label,
  count,
  isActive,
  onClick
}) => (
  <button
    onClick={() => onClick(type)}
    className={`
      flex items-center justify-between w-full px-3 py-2 text-sm rounded-lg 
      transition-all duration-200 group
      ${isActive
        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'
      }
    `}
  >
    <div className="flex items-center gap-2">
      <Icon size={16} className="transition-transform group-hover:scale-110" />
      <span className="font-medium">{label}</span>
    </div>
    <span className={`
      text-xs px-2 py-1 rounded-full font-medium transition-colors
      ${isActive
        ? 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200'
        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
      }
    `}>
      {count}
    </span>
  </button>
);

export default FilterButton;
