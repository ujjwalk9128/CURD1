// src/screens/CreatePost.js
import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { createPost } from '../../../curdOperation/src/redux/reducer/PostSlice';
import Navigation from './Navigation';
import { useNavigation } from '@react-navigation/native';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const dispatch = useDispatch();

  const navigation =useNavigation();

  const onSubmit = () => {
    if (!title || !body) {
      Alert.alert('Error', 'Please enter title and body');
      return;
    }

    const payload = {
      title,
      body,
      userId: 1,
    };

    dispatch(createPost(payload)).then(() => {
      Alert.alert('Success', 'Post created');
      setTitle('');
      setBody('');
      navigation.navigate('PostList');
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Body"
        style={[styles.input, { height: 100 }]}
        value={body}
        multiline
        onChangeText={setBody}
      />
      <Button title="Create Post" onPress={onSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginBottom: 12,
    padding: 10,
  },
});

export default CreatePost;
