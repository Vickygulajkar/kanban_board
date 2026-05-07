export type CardId = string;
export type ColumnId = string;

export interface Card {
  id: CardId;
  title: string;
  description: string;
  labels: string[];
  columnId: ColumnId;
  order: number;
  createdAt: number;
}

export interface Column {
  id: ColumnId;
  title: string;
  order: number;
}

export interface BoardState {
  cards: Card[];
  columns: Column[];
}

export interface KanbanStore extends BoardState {
  // Actions
  addCard: (columnId: ColumnId, title: string) => void;
  updateCard: (cardId: CardId, updates: Partial<Card>) => void;
  moveCard: (cardId: CardId, targetColumnId: ColumnId, targetIndex: number) => void;
  deleteCard: (cardId: CardId) => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
  
  // Real-time Simulation
  simulateRemoteMove: () => void;
  
  // Search & Filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedLabels: string[];
  setSelectedLabels: (labels: string[]) => void;
}
