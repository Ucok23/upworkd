import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View, Text } from 'react-native';
import { useHeavyList } from '../hooks/useHeavyList';
import HeavyListItem from './HeavyListItem';

const HeavyListComponent = () => {
  const { 
    data, 
    getItemLayout, 
    keyExtractor, 
    updateItem, 
    viewabilityConfig,
    ITEM_HEIGHT 
  } = useHeavyList(2000); // 2000 items

  // Render Item Callback
  // Wrapped in useCallback isn't strictly necessary for FlatList pure component behavior 
  // if the component itself is memoized, but good practice.
  const renderItem = useCallback(({ item }: { item: any }) => {
    return (
      <HeavyListItem 
        item={item} 
        onPress={updateItem}
      />
    );
  }, [updateItem]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Optimized List ({data.length} items)</Text>
        <Text style={styles.subTitle}>Tap an item to update it instantly</Text>
      </View>
      
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        
        // Performance Props
        getItemLayout={getItemLayout} // Skip measurement
        removeClippedSubviews={true} // Unmount off-screen views (Android)
        initialNumToRender={10} // Render enough to fill screen
        maxToRenderPerBatch={10} // Batch updates
        windowSize={5} // Reduce memory window (default is 21)
        
        // Visibility Tracking (Optional)
        viewabilityConfig={viewabilityConfig}

        // Styles
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    elevation: 2,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  subTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 20,
  }
});

export default HeavyListComponent;
