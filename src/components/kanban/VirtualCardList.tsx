import React from 'react';
import * as ReactWindow from 'react-window';
import type { Card as CardType } from '../../types/kanban';
import { Card } from './Card';

const List = (ReactWindow as any).FixedSizeList || (ReactWindow as any).default?.FixedSizeList || (ReactWindow as any).default || ReactWindow;

interface VirtualCardListProps {
  cards: CardType[];
  height: number;
}

export const VirtualCardList: React.FC<VirtualCardListProps> = ({ cards, height }) => {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={{ ...style, padding: '4px 0' }}>
      <Card card={cards[index]} />
    </div>
  );

  return (
    <List
      height={height}
      itemCount={cards.length}
      itemSize={100} // Approximate height of a card
      width="100%"
      className="scrollbar-hide"
    >
      {Row}
    </List>
  );
};
