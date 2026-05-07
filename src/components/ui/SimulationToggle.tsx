import React from 'react';
import { useKanbanStore } from '../../store/useKanbanStore';
import { Radio } from 'lucide-react';

export const SimulationToggle: React.FC = () => {
  const simulationEnabled = useKanbanStore((state) => state.simulationEnabled);
  const toggleSimulation = useKanbanStore((state) => state.toggleSimulation);

  return (
    <button
      onClick={toggleSimulation}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
        simulationEnabled 
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
          : 'bg-gray-100 text-gray-500 dark:bg-gray-800'
      }`}
    >
      <Radio size={16} className={simulationEnabled ? 'animate-pulse' : ''} />
      <span>{simulationEnabled ? 'Simulation On' : 'Simulation Off'}</span>
    </button>
  );
};
