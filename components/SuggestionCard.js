import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Entypo, AntDesign } from '@expo/vector-icons';

const SuggestionCard = ({ suggestion }) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatarStack}>
        {suggestion.avatars.slice(0, 3).map((avatar, index) => (
          <Image
            key={index}
            source={{ uri: avatar }}
            style={[styles.avatar, { marginLeft: index > 0 ? -15 : 0, zIndex: 3-index }]}
          />
        ))}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.suggestionText}>
          <Text style={{ fontWeight: 'bold' }}>{suggestion.users[0].name}, {suggestion.users[1].name}</Text> and {suggestion.otherCount} other connections like this
        </Text>
      </View>
      <TouchableOpacity style={styles.iconButton}>
        <Entypo name="dots-three-vertical" size={18} color="gray" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconButton}>
        <AntDesign name="close" size={20} color="gray" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 8,
    borderBottomColor: '#f0f2f5',
  },
  avatarStack: {
    flexDirection: 'row',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  suggestionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  iconButton: {
    padding: 5,
    marginLeft: 5,
  },
});

export default SuggestionCard;