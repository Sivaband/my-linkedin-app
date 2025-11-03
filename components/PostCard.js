// components/PostCard.js
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { AntDesign, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

const PostCard = ({ post }) => {
  return (
    <View style={styles.container}>
      {/* Post Header */}
      <View style={styles.header}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{post.name}</Text>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.time}>{post.time} • <FontAwesome5 name="globe-americas" size={12} color="#666" /></Text>
        </View>
        <TouchableOpacity>
            <MaterialCommunityIcons name="dots-horizontal" size={24} color="#666" />
        </TouchableOpacity>
      </View>
      
      {/* Post Content */}
      <Text style={styles.postText}>{post.postText}</Text>
      {post.postImage && <Image source={{ uri: post.postImage }} style={styles.postImage} />}

      {/* Post Stats */}
      <View style={styles.stats}>
        <Text style={styles.likes}>👍❤️ {post.likes} Likes</Text>
        <Text style={styles.comments}>{post.comments} comments</Text>
      </View>
      
      <View style={styles.divider} />

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <AntDesign name="like2" size={20} color="#666" />
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome5 name="comment-dots" size={20} color="#666" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome5 name="share" size={20} color="#666" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <FontAwesome5 name="paper-plane" size={20} color="#666" />
          <Text style={styles.actionText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingVertical: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    color: '#666',
    fontSize: 12,
  },
  time: {
    color: '#666',
    fontSize: 12,
  },
  postText: {
    paddingHorizontal: 15,
    marginVertical: 10,
    fontSize: 15,
    lineHeight: 22,
  },
  postImage: {
    width: '100%',
    height: 250,
    marginTop: 5,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 10,
  },
  likes: {
    color: '#666',
  },
  comments: {
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 15,
    marginVertical: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  actionText: {
    marginLeft: 8,
    color: '#666',
    fontWeight: 'bold',
  },
});

export default PostCard;