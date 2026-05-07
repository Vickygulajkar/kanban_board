import React from 'react';
import { useKanbanStore } from '../../store/useKanbanStore';
import { useShallow } from 'zustand/react/shallow';
import { X } from 'lucide-react';

const ALL_LABELS = ['bug', 'feature', 'urgent', 'documentation', 'design'];

export const LabelFilter: React.FC = () => {
  const { selectedLabels, setSelectedLabels } = useKanbanStore(
    useShallow((state) => ({
      selectedLabels: state.selectedLabels,
      setSelectedLabels: state.setSelectedLabels,
    }))
  );

  const toggleLabel = (label: string) => {
    if (selectedLabels.includes(label)) {
      setSelectedLabels(selectedLabels.filter((l) => l !== label));
    } else {
      setSelectedLabels([...selectedLabels, label]);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {ALL_LABELS.map((label) => (
          <button
            key={label}
            onClick={() => toggleLabel(label)}
            className={`
              px-2 py-1 rounded-full text-xs font-medium transition-colors
              ${selectedLabels.includes(label)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'}
            `}
          >
            {label}
          </button>
        ))}
      </div>
      {selectedLabels.length > 0 && (
        <button
          onClick={() => setSelectedLabels([])}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-400"
          title="Clear filters"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};
