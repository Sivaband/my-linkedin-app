// App.js
import React from 'react';

import { StyleSheet, View, FlatList, SafeAreaView, StatusBar } from 'react-native';

// Import Components
import Header from './components/Header';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';

// Mock Data
const postsData = [
  {
    id: '1',
    name: 'Elon Musk',
    title: 'CEO at SpaceX & Tesla | 1st',
    avatar: 'https://i.imgur.com/T5t2A0G.jpg',
    time: '2h',
    postText: 'Excited to announce our new Starship prototype is ready for its first high-altitude test flight! To the moon and beyond! 🚀 #SpaceX #Starship',
    postImage: 'https://i.imgur.com/yL26LgD.jpg',
    likes: 4500,
    comments: 789,
  },
  {
    id: '2',
    name: 'Sundar Pichai',
    title: 'CEO at Google | 1st',
    avatar: 'https://i.imgur.com/bZ2I3y6.jpg',
    time: '1d',
    postText: 'At Google, we believe in the power of AI to solve complex problems. Our latest research in quantum computing is pushing the boundaries of what\'s possible. #AI #Google #QuantumComputing',
    postImage: null,
    likes: 8200,
    comments: 1200,
  },
    {
    id: '3',
    name: 'Sarah Drasner',
    title: 'Director of Eng, Google | 2nd',
    avatar: 'https://i.imgur.com/tH3GInB.jpg',
    time: '5h',
    postText: 'Just published a new article on advanced animations in React Native. Check it out and let me know your thoughts! #ReactNative #Developer #Animation',
    postImage: 'https://i.imgur.com/mXJ8ZzZ.jpg',
    likes: 1200,
    comments: 250,
  },
];


export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header />
      <FlatList
        data={postsData}
        renderItem={({ item }) => <PostCard post={item} />}
        keyExtractor={item => item.id}
        ListHeaderComponent={<CreatePost />}
        contentContainerStyle={styles.feed}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5', // LinkedIn's light grey background
  },
  feed: {
    paddingBottom: 10,
  },
});