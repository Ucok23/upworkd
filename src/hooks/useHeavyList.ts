import { useState, useCallback, useMemo } from 'react';
import { Dimensions } from 'react-native';

export type ItemData = {
  id: string;
  title: string;
  description: string;
  color: string;
  timestamp: number;
};

// Fixed height for optimization
export const ITEM_HEIGHT = 80;
const SCREEN_HEIGHT = Dimensions.get('window').height;

export const useHeavyList = (count: number = 2000) => {
  // 1. Generate Data once
  const [data, setData] = useState<ItemData[]>(() => {
    const initialData: ItemData[] = [];
    for (let i = 0; i < count; i++) {
      initialData.push({
        id: i.toString(),
        title: `Item #${i}`,
        description: `This is the description for item #${i}`,
        color: getRandomColor(),
        timestamp: Date.now(),
      });
    }
    return initialData;
  });

  // Helper to generate random colors
  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // 2. Optimization: getItemLayout
  // This allows FlatList to skip measuring content size, crucial for 1000+ items
  const getItemLayout = useCallback(
    (_data: any, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  // 3. Optimization: Stable key extractor
  const keyExtractor = useCallback((item: ItemData) => item.id, []);

  // 4. Function to demonstrate selective re-rendering
  // Updates only ONE item in the array. 
  // With React.memo on the Item component, only this item will re-render visually.
  const updateItem = useCallback((id: string) => {
    setData((prevData) => {
      const index = prevData.findIndex((item) => item.id === id);
      if (index === -1) return prevData;

      const newData = [...prevData];
      newData[index] = {
        ...newData[index],
        timestamp: Date.now(),
        description: `Updated at ${new Date().toLocaleTimeString()}`,
        color: getRandomColor(),
      };
      return newData;
    });
  }, []);

  // 5. Viewability Config (Optional, but good for tracking)
  // We can track what's visible without causing re-renders of the whole list
  const viewabilityConfig = useMemo(() => ({
    itemVisiblePercentThreshold: 50,
    minimumViewTime: 100, // Debounce
  }), []);

  return {
    data,
    getItemLayout,
    keyExtractor,
    updateItem,
    viewabilityConfig,
    ITEM_HEIGHT
  };
};
