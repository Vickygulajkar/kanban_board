import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Card, Column, BoardState, CardId, ColumnId } from '../types/kanban';

interface HistoryItem {
  cards: Card[];
  columns: Column[];
}

interface KanbanState extends BoardState {
  history: HistoryItem[];
  future: HistoryItem[];
  searchQuery: string;
  selectedLabels: string[];
  simulationEnabled: boolean;
  draggingCardId: CardId | null;
  conflict: { cardId: CardId; message: string } | null;
  
  // Actions
  addCard: (columnId: ColumnId, title: string) => void;
  updateCard: (cardId: CardId, updates: Partial<Card>) => void;
  moveCard: (cardId: CardId, targetColumnId: ColumnId, targetIndex: number) => void;
  deleteCard: (cardId: CardId) => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
  
  // Search & Filter
  setSearchQuery: (query: string) => void;
  setSelectedLabels: (labels: string[]) => void;
  
  // Simulation
  simulateRemoteMove: () => void;
  toggleSimulation: () => void;
  setDraggingCardId: (id: CardId | null) => void;
  resolveConflict: () => void;
  
  // Other
  resetBoard: () => void;
}

const initialColumns: Column[] = [
  { id: 'todo', title: 'To Do', order: 0 },
  { id: 'in-progress', title: 'In Progress', order: 1 },
  { id: 'done', title: 'Done', order: 2 },
];

const initialCards: Card[] = [
  {
    id: '1',
    title: 'Welcome to Kanban!',
    description: '<p>Try dragging this card to another column.</p>',
    labels: ['feature'],
    columnId: 'todo',
    order: 0,
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: 'Search and Filter',
    description: '<p>Use the search bar and label filters above.</p>',
    labels: ['bug', 'urgent'],
    columnId: 'todo',
    order: 1,
    createdAt: Date.now(),
  },
  {
    id: '3',
    title: 'Keyboard Shortcuts',
    description: '<p>Use Ctrl+Z to undo and Ctrl+Y to redo.</p>',
    labels: ['documentation'],
    columnId: 'in-progress',
    order: 0,
    createdAt: Date.now(),
  },
];

export const useKanbanStore = create<KanbanState>()(
  persist(
    (set, get) => ({
      cards: initialCards,
      columns: initialColumns,
      history: [],
      future: [],
      searchQuery: '',
      selectedLabels: [],
      draggingCardId: null,
      conflict: null,
      simulationEnabled: true,

      toggleSimulation: () => set((state) => ({ simulationEnabled: !state.simulationEnabled })),
      resetBoard: () => set({ cards: initialCards, columns: initialColumns, history: [], future: [] }),
      setDraggingCardId: (id) => set({ draggingCardId: id }),
      resolveConflict: () => set({ conflict: null }),

      addCard: (columnId, title) => {
        const { cards, columns } = get();
        const newCard: Card = {
          id: crypto.randomUUID(),
          title,
          description: '',
          labels: [],
          columnId,
          order: cards.filter(c => c.columnId === columnId).length,
          createdAt: Date.now(),
        };

        set({
          history: [...get().history, { cards, columns }],
          future: [],
          cards: [...cards, newCard],
        });
      },

      updateCard: (cardId, updates) => {
        const { cards, columns } = get();
        set({
          history: [...get().history, { cards, columns }],
          future: [],
          cards: cards.map(c => c.id === cardId ? { ...c, ...updates } : c),
        });
      },

      moveCard: (cardId, targetColumnId, targetIndex) => {
        const { cards, columns } = get();
        const cardToMove = cards.find(c => c.id === cardId);
        if (!cardToMove) return;

        // Save current state to history before moving
        const currentHistory = { cards: [...cards], columns: [...columns] };

        const otherCards = cards.filter(c => c.id !== cardId);
        
        // Cards in the target column
        const targetColumnCards = otherCards
          .filter(c => c.columnId === targetColumnId)
          .sort((a, b) => a.order - b.order);

        // Insert card at target index
        targetColumnCards.splice(targetIndex, 0, { ...cardToMove, columnId: targetColumnId });

        // Re-order cards in target column
        const updatedTargetCards = targetColumnCards.map((c, i) => ({ ...c, order: i }));

        // Cards not in target column remain same (except if they were in the source column)
        const finalCards = [
          ...otherCards.filter(c => c.columnId !== targetColumnId),
          ...updatedTargetCards
        ];

        set({
          history: [...get().history, currentHistory],
          future: [],
          cards: finalCards,
        });
      },

      deleteCard: (cardId) => {
        const { cards, columns } = get();
        set({
          history: [...get().history, { cards, columns }],
          future: [],
          cards: cards.filter(c => c.id !== cardId),
        });
      },

      undo: () => {
        const { history, cards, columns, future } = get();
        if (history.length === 0) return;

        const previous = history[history.length - 1];
        const newHistory = history.slice(0, history.length - 1);

        set({
          cards: previous.cards,
          columns: previous.columns,
          history: newHistory,
          future: [{ cards, columns }, ...future],
        });
      },

      redo: () => {
        const { history, cards, columns, future } = get();
        if (future.length === 0) return;

        const next = future[0];
        const newFuture = future.slice(1);

        set({
          cards: next.cards,
          columns: next.columns,
          history: [...history, { cards, columns }],
          future: newFuture,
        });
      },

      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedLabels: (labels) => set({ selectedLabels: labels }),

      simulateRemoteMove: () => {
        const { cards, columns, draggingCardId } = get();
        if (cards.length === 0) return;

        const randomIndex = Math.floor(Math.random() * cards.length);
        const card = cards[randomIndex];

        if (card.id === draggingCardId) {
          set({
            conflict: {
              cardId: card.id,
              message: `Another user tried to move "${card.title}" while you were dragging it!`,
            },
          });
          return;
        }

        const randomColumn = columns[Math.floor(Math.random() * columns.length)];
        const targetColumnId = randomColumn.id;
        const targetIndex = cards.filter((c) => c.columnId === targetColumnId).length;

        get().moveCard(card.id, targetColumnId, targetIndex);
      },
    }),
    {
      name: 'kanban-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cards: state.cards,
        columns: state.columns,
      }),
    }
  )
);
