import { Board } from './components/kanban/Board';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useUrlParams } from './hooks/useUrlParams';
import { useRealtimeSimulation } from './hooks/useRealtimeSimulation';
import './App.css';

function App() {
  useKeyboardShortcuts();
  useUrlParams();
  useRealtimeSimulation();

  return (
    <div className="min-h-screen">
      <Board />
    </div>
  );
}

export default App;
