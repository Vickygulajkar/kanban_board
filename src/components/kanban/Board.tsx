import React from 'react';
import { useKanbanStore } from '../../store/useKanbanStore';
import { useShallow } from 'zustand/react/shallow';
import { Column } from './Column';
import { SearchBar } from './SearchBar';
import { LabelFilter } from './LabelFilter';
import { ThemeToggle } from '../ui/ThemeToggle';
import { SimulationToggle } from '../ui/SimulationToggle';
import { ConflictToast } from '../ui/ConflictToast';
import { Announcer } from '../ui/Announcer';
import { RotateCcw } from 'lucide-react';

export const Board: React.FC = () => {
  const { columns, resetBoard } = useKanbanStore(
    useShallow((state) => ({
      columns: state.columns,
      resetBoard: state.resetBoard,
    }))
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <header className="p-4 border-b bg-white dark:bg-gray-800 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold tracking-tight">Kanban</h1>
            <ThemeToggle />
            <SimulationToggle />
            <button
              onClick={() => {
                if (confirm('Reset board to initial state?')) resetBoard();
              }}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 transition-colors"
              title="Reset Board"
            >
              <RotateCcw size={20} />
            </button>
          </div>
          <LabelFilter />
        </div>
        <SearchBar />
      </header>
      <main className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-6 h-full min-w-max">
          {columns
            .sort((a, b) => a.order - b.order)
            .map((column) => (
              <Column key={column.id} column={column} />
            ))}
        </div>
      </main>
      <ConflictToast />
      <Announcer />
    </div>
  );
};
