import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  FlatList,
  Platform,
  Dimensions,
} from 'react-native';
import { TabType } from './types';
import { chatData } from './data/chatData';
import Header from './components/Header';
import TabBar from './components/TabBar';
import ChatItem from './components/ChatItem';
import FloatingActionButton from './components/FloatingActionButton';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('Chat');

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleChatPress = (chatId: string) => {
    console.log('Chat pressed:', chatId);
    // Navigate to chat screen
  };

  const handleFABPress = () => {
    console.log('FAB pressed');
    // Open new chat screen
  };

  const renderChatItem = ({ item }: { item: typeof chatData[0] }) => (
    <ChatItem chat={item} onPress={() => handleChatPress(item.id)} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Header
        title="HALODEK"
        onSearchPress={() => console.log('Search pressed')}
        onMorePress={() => console.log('More pressed')}
      />
      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
      <View style={styles.chatListContainer}>
        <FlatList
          data={chatData}
          renderItem={renderChatItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: height * 0.15 },
          ]}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          windowSize={10}
        />
      </View>
      <FloatingActionButton onPress={handleFABPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  chatListContainer: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
});

