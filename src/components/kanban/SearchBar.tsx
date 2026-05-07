import React, { useCallback } from 'react';
import { useKanbanStore } from '../../store/useKanbanStore';
import { Search } from 'lucide-react';
import debounce from 'lodash.debounce';

export const SearchBar: React.FC = () => {
  const setSearchQuery = useKanbanStore((state) => state.setSearchQuery);

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      setSearchQuery(query);
    }, 300),
    [setSearchQuery]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  return (
    <div className="relative w-64">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
      <input
        type="text"
        placeholder="Search cards..."
        onChange={handleChange}
        className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
      />
    </div>
  );
};
