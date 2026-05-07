import React, { useState } from 'react';
import type { Column as ColumnType } from '../../types/kanban';
import { useKanbanStore } from '../../store/useKanbanStore';
import { useShallow } from 'zustand/react/shallow';
import { Card } from './Card';
import { Plus } from 'lucide-react';
import { VirtualCardList } from './VirtualCardList';

interface ColumnProps {
  column: ColumnType;
}

export const Column = React.memo(({ column }: ColumnProps) => {
  const { allCards, searchQuery, selectedLabels } = useKanbanStore(
    useShallow((state) => ({
      allCards: state.cards,
      searchQuery: state.searchQuery,
      selectedLabels: state.selectedLabels,
    }))
  );

  const cards = React.useMemo(() => {
    return allCards
      .filter((card) => {
        const matchesSearch =
          card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          card.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLabels =
          selectedLabels.length === 0 ||
          selectedLabels.every((label) => card.labels.includes(label));
        return matchesSearch && matchesLabels && card.columnId === column.id;
      })
      .sort((a, b) => a.order - b.order);
  }, [allCards, searchQuery, selectedLabels, column.id]);
  
  const addCard = useKanbanStore((state) => state.addCard);
  const moveCard = useKanbanStore((state) => state.moveCard);
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => {
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    const cardId = e.dataTransfer.getData('cardId');
    if (cardId) {
      // Drop at the end of the column
      moveCard(cardId, column.id, cards.length);
    }
  };

  const handleAddCard = () => {
    const title = prompt('Enter card title:');
    if (title) {
      addCard(column.id, title);
    }
  };

  return (
    <div 
      className={`flex flex-col w-80 bg-gray-200 dark:bg-gray-800 rounded-lg max-h-full transition-colors ${
        isOver ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="list"
      aria-label={`${column.title} column`}
    >
      <div className="p-4 flex items-center justify-between">
        <h2 className="font-semibold text-lg">{column.title}</h2>
        <span className="bg-gray-300 dark:bg-gray-700 px-2 py-0.5 rounded text-sm">
          {cards.length}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-[100px]">
        {cards.length > 20 ? (
          <VirtualCardList cards={cards} height={500} />
        ) : (
          cards.map((card) => <Card key={card.id} card={card} />)
        )}
      </div>

      <button
        onClick={handleAddCard}
        className="p-3 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-b-lg transition-colors"
      >
        <Plus size={18} />
        <span>Add a card</span>
      </button>
    </div>
  );
});
