import { useEffect } from 'react';
import { useKanbanStore } from '../store/useKanbanStore';

export const useRealtimeSimulation = () => {
  const simulateRemoteMove = useKanbanStore((state) => state.simulateRemoteMove);
  const simulationEnabled = useKanbanStore((state) => state.simulationEnabled);

  useEffect(() => {
    if (!simulationEnabled) return;

    const interval = setInterval(() => {
      simulateRemoteMove();
    }, 10000);

    return () => clearInterval(interval);
  }, [simulateRemoteMove, simulationEnabled]);
};
