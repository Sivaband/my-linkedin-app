import React from 'react';
import { StyleSheet, View, FlatList, SafeAreaView, StatusBar } from 'react-native';

// Import Components
import Header from '../components/Header';
import SuggestionCard from '../components/SuggestionCard';
import PostCard from '../components/PostCard';
import BottomNavBar from '../components/BottomNavBar';

// Mock Data
const feedItems = [
  {
    type: 'suggestion',
    id: 's1',
    users: [{ name: 'BANDI SIVA' }, { name: 'CH SUMUNTH' }],
    otherCount: 2,
    avatars: [
      'https://media.licdn.com/dms/image/v2/D4D35AQGL6V8T-YnEiA/profile-framedphoto-shrink_400_400/B4DZm9nsndJcAc-/0/1759822924545?e=1760428800&v=beta&t=xbB08fyiiX-9qTe3KL7r4zAU_lqZAk8Ub5R9GEtL4UM',
     'https://media.licdn.com/dms/image/v2/D4D03AQFVqbkVey-3zQ/profile-displayphoto-crop_800_800/B4DZfCX1XiG8AI-/0/1751312719068?e=1762992000&v=beta&t=DgvRC9RVygOtWToEWqS2cckXr-jfCoa-azHnblqxyF4',
      'https://media.licdn.com/dms/image/v2/D4D35AQGZL5QHeTdtfw/profile-framedphoto-shrink_400_400/B4DZTq47EDHIAg-/0/1739107578465?e=1760432400&v=beta&t=rO30IZiEVC0WYSxj9gKZgSVT2tFGp5KRZ37BBuzcxHE',
    ],
  },
   {
    type: 'post',
    id: 'p1',
    name: 'CVCORP',
    avatar: 'https://media.licdn.com/dms/image/v2/C510BAQEMTOXP-rBw-Q/company-logo_100_100/company-logo_100_100/0/1631333354647?e=1762992000&v=beta&t=o92YN_WdNXXVHXDdXhptcPPQZ6SVERhWr1e9VtnnIi0',
    isPromoted: true,
    title: '4,139 followers',
    time: '10d',
    postText: null,
    postImage: 'https://media.licdn.com/dms/image/v2/D5610AQHR9uhHj1BwRQ/image-shrink_1280/B56ZbuePFQHgAM-/0/1747757626579?e=1760428800&v=beta&t=w-4aRjvZ7rUncgaWwRIUjwmeAYKLGyPqKQt3rFs-l_g',
    likes: 5432,
    comments: 301,
    reposts: 89,
  },
  {
    type: 'post',
    id: 'p2',
    name: 'Siva Bandi',
    avatar: 'https://media.licdn.com/dms/image/v2/D4D35AQGL6V8T-YnEiA/profile-framedphoto-shrink_400_400/B4DZm9nsndJcAc-/0/1759822924545?e=1760428800&v=beta&t=xbB08fyiiX-9qTe3KL7r4zAU_lqZAk8Ub5R9GEtL4UM',
    degree: '2nd',
    title: 'Skilled in React.js, React Native',
    time: '6d',
    postText: 'Excited to share my latest project—a fully functional LinkedIn mobile app clone built from scratch with React Native!',
    postImage: 'https://scontent.fhyd10-2.fna.fbcdn.net/v/t39.30808-6/242071659_5049403315075608_476473966679177527_n.png?_nc_cat=107&ccb=1-7&_nc_sid=0b6b33&_nc_ohc=6xrJWxKksOAQ7kNvwFo8Gnx&_nc_oc=Adl79XX1sm81OKPGn_6sePacrueVdIjN2ctNinC1pqRLE_-U7o0Wkjr7iONnTej1K9w&_nc_zt=23&_nc_ht=scontent.fhyd10-2.fna&_nc_gid=9VgG4K0_kfQ1MrXkqY5Dsw&oh=00_AfeBM07Dnlda3Z1y8brsqrUpmvfVl6-m5Ryb7SJq5LOD7Q&oe=68EAA60A',
    likes: 1601,
    comments: 1,
    reposts: 1,
  },
  {
    type: 'post',
    id: 'p3',
    name: 'Ch Sumanth',
    avatar: 'https://media.licdn.com/dms/image/v2/D4D03AQFVqbkVey-3zQ/profile-displayphoto-crop_800_800/B4DZfCX1XiG8AI-/0/1751312719068?e=1762992000&v=beta&t=DgvRC9RVygOtWToEWqS2cckXr-jfCoa-azHnblqxyF4',
    isPromoted: true,
    title: '4,139 followers',
    time: '2d',
    postText: 'This project was a fantastic challenge, focusing heavily on real-time data synchronization and creating a seamless user experience',
    postImage: 'https://akm-img-a-in.tosshub.com/indiatoday/images/story/202304/whatsapp_5-sixteen_nine.jpg?VersionId=F14FMlwJBFr8nnpDg1FHs6Bv16fNIeor&size=690:388',
    likes: 5432,
    comments: 301,
    reposts: 89,
  },
  {
    type: 'post',
    id: 'p4',
    name: 'joseph',
    avatar: 'https://media.licdn.com/dms/image/v2/D4D35AQGZL5QHeTdtfw/profile-framedphoto-shrink_400_400/B4DZTq47EDHIAg-/0/1739107578465?e=1760432400&v=beta&t=rO30IZiEVC0WYSxj9gKZgSVT2tFGp5KRZ37BBuzcxHE',
    isPromoted: true,
    title: '4,139 followers',
    time: '5d',
    postText: 'My goal was to replicate the seamless, media-rich experience that makes Instagram so engaging, focusing on performance and real-time interaction.',
    postImage: 'https://www.alphr.com/wp-content/uploads/2020/01/darkmode.png',
    likes: 5432,
    comments: 301,
    reposts: 89,
  },
   
  
];

const renderItem = ({ item }) => {
  switch (item.type) {
    case 'suggestion':
      return <SuggestionCard suggestion={item} />;
    case 'post':
      return <PostCard post={item} />;
    default:
      return null;
  }
};

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header />
      <View style={styles.content}>
        <FlatList
          data={feedItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.feed}
        />
      </View>
      <BottomNavBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  feed: {
    paddingBottom: 10,
  },
});