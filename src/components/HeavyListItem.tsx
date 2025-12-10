import React, { memo, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ItemData, ITEM_HEIGHT } from '../hooks/useHeavyList';

interface Props {
  item: ItemData;
  onPress: (id: string) => void;
}

const HeavyListItem: React.FC<Props> = ({ item, onPress }) => {
  // Debug: Track renders
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={() => onPress(item.id)}
      style={[styles.container, { borderLeftColor: item.color }]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.renderCount}>Renders: {renderCount.current}</Text>
        </View>
        <Text style={styles.description} numberOfLines={1}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT, // Fixed height matches getItemLayout
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    borderLeftWidth: 5,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  renderCount: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

// CRITICAL: React.memo prevents re-renders if props (item) haven't changed.
// This ensures that when we update the data source, only the specific modified item re-renders,
// not the entire visible window.
export default memo(HeavyListItem, (prevProps, nextProps) => {
  return prevProps.item === nextProps.item;
});
