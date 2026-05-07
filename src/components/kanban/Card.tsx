import React, { useState } from 'react';
import type { Card as CardType } from '../../types/kanban';
import { useKanbanStore } from '../../store/useKanbanStore';
import { useShallow } from 'zustand/react/shallow';
import { GripVertical } from 'lucide-react';
import { Highlight } from '../ui/Highlight';
import { CardModal } from './CardModal';

interface CardProps {
  card: CardType;
}

export const Card = React.memo(({ card }: CardProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { moveCard, searchQuery, setDraggingCardId } = useKanbanStore(
    useShallow((state) => ({
      moveCard: state.moveCard,
      searchQuery: state.searchQuery,
      setDraggingCardId: state.setDraggingCardId,
    }))
  );

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    setDraggingCardId(card.id);
    e.dataTransfer.setData('cardId', card.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggingCardId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Logic for reordering within the same column or inserting between cards
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const draggedCardId = e.dataTransfer.getData('cardId');
    if (draggedCardId && draggedCardId !== card.id) {
      // Reorder: move dragged card to this card's position
      moveCard(draggedCardId, card.columnId, card.order);
    }
  };

  return (
    <>
      <div
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => setIsModalOpen(true)}
        className={`
          bg-white dark:bg-gray-700 p-3 rounded shadow-sm border border-gray-200 dark:border-gray-600
          cursor-grab active:cursor-grabbing group transition-all
          ${isDragging ? 'opacity-40 scale-95' : 'opacity-100 scale-100'}
          hover:border-blue-400 dark:hover:border-blue-500
        `}
        role="listitem"
        aria-grabbed={isDragging}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            setIsModalOpen(true);
          }
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const columns = useKanbanStore.getState().columns;
            const currentIndex = columns.findIndex(c => c.id === card.columnId);
            const nextIndex = e.key === 'ArrowRight' 
              ? Math.min(currentIndex + 1, columns.length - 1)
              : Math.max(currentIndex - 1, 0);
            
            if (currentIndex !== nextIndex) {
              moveCard(card.id, columns[nextIndex].id, 0);
            }
          }
        }}
      >
        <div className="flex items-start gap-2">
          <div className="mt-1 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300">
            <GripVertical size={16} />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-sm leading-tight mb-2">
              <Highlight text={card.title} highlight={searchQuery} />
            </h3>
            <div className="flex flex-wrap gap-1">
              {card.labels.map((label) => (
                <span
                  key={label}
                  className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && <CardModal card={card} onClose={() => setIsModalOpen(false)} />}
    </>
  );
});
