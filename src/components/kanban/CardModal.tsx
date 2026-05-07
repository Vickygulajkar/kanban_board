import React, { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import type { Card as CardType } from '../../types/kanban';
import { useKanbanStore } from '../../store/useKanbanStore';
import { X, Bold, Italic, List as ListIcon, ListOrdered } from 'lucide-react';

interface CardModalProps {
  card: CardType;
  onClose: () => void;
}

export const CardModal: React.FC<CardModalProps> = ({ card, onClose }) => {
  const updateCard = useKanbanStore((state) => state.updateCard);
  const [title, setTitle] = useState(card.title);

  const editor = useEditor({
    extensions: [StarterKit],
    content: card.description,
    onUpdate: ({ editor }) => {
      updateCard(card.id, { description: editor.getHTML() });
    },
  });

  const handleTitleBlur = () => {
    updateCard(card.id, { title });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            className="text-xl font-bold bg-transparent border-none focus:ring-2 focus:ring-blue-500 rounded px-2 w-full outline-none"
          />
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</h4>
            <div className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-900 p-2 border-b dark:border-gray-700 flex gap-1">
                <button
                  onClick={() => editor?.chain().focus().toggleBold().run()}
                  className={`p-1.5 rounded ${editor?.isActive('bold') ? 'bg-blue-100 text-blue-600 dark:bg-blue-900' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                >
                  <Bold size={16} />
                </button>
                <button
                  onClick={() => editor?.chain().focus().toggleItalic().run()}
                  className={`p-1.5 rounded ${editor?.isActive('italic') ? 'bg-blue-100 text-blue-600 dark:bg-blue-900' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                >
                  <Italic size={16} />
                </button>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-700 mx-1 self-center" />
                <button
                  onClick={() => editor?.chain().focus().toggleBulletList().run()}
                  className={`p-1.5 rounded ${editor?.isActive('bulletList') ? 'bg-blue-100 text-blue-600 dark:bg-blue-900' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                >
                  <ListIcon size={16} />
                </button>
                <button
                  onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                  className={`p-1.5 rounded ${editor?.isActive('orderedList') ? 'bg-blue-100 text-blue-600 dark:bg-blue-900' : 'hover:bg-gray-200 dark:hover:bg-gray-800'}`}
                >
                  <ListOrdered size={16} />
                </button>
              </div>
              <EditorContent 
                editor={editor} 
                className="prose dark:prose-invert max-w-none p-4 min-h-[200px] outline-none"
              />
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Labels</h4>
            <div className="flex flex-wrap gap-2">
              {card.labels.map((label) => (
                <span key={label} className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 text-xs font-bold uppercase">
                  {label}
                </span>
              ))}
              <button className="px-3 py-1 rounded-full border border-dashed border-gray-400 text-gray-500 text-xs hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                + Add Label
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
