import React from 'react';
import { useKanbanStore } from '../../store/useKanbanStore';
import { AlertCircle, X } from 'lucide-react';

export const ConflictToast: React.FC = () => {
  const conflict = useKanbanStore((state) => state.conflict);
  const resolveConflict = useKanbanStore((state) => state.resolveConflict);

  if (!conflict) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-sm bg-red-600 text-white p-4 rounded-lg shadow-lg flex items-start gap-3 animate-in slide-in-from-right duration-300">
      <AlertCircle className="shrink-0" size={20} />
      <div className="flex-1">
        <p className="text-sm font-medium">{conflict.message}</p>
        <p className="text-xs opacity-90 mt-1">The move was cancelled to avoid data loss.</p>
      </div>
      <button 
        onClick={resolveConflict}
        className="shrink-0 hover:bg-red-700 p-1 rounded transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  );
};
