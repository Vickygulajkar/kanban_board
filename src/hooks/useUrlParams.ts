import { useEffect } from 'react';
import { useKanbanStore } from '../store/useKanbanStore';

export const useUrlParams = () => {
  const selectedLabels = useKanbanStore((state) => state.selectedLabels);
  const setSelectedLabels = useKanbanStore((state) => state.setSelectedLabels);

  // Initialize from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const labelsParam = params.get('labels');
    if (labelsParam) {
      setSelectedLabels(labelsParam.split(','));
    }
  }, [setSelectedLabels]);

  // Sync to URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (selectedLabels.length > 0) {
      params.set('labels', selectedLabels.join(','));
    } else {
      params.delete('labels');
    }
    
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [selectedLabels]);
};
