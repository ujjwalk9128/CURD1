
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Fetch all posts
export const fetchPosts = createAsyncThunk('dummy/fetchPosts', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to fetch posts');
  }
});

// Create new post
export const createPost = createAsyncThunk('dummy/createPost', async (postData, { rejectWithValue }) => {
  try {
    const response = await axios.post(API_URL, postData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to create post');
  }
});

// Update post
export const updatePost = createAsyncThunk('dummy/updatePost', async ({ id, updatedData }, { rejectWithValue }) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, updatedData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to update post');
  }
});

// Delete post
export const deletePost = createAsyncThunk('dummy/deletePost', async (id, { rejectWithValue }) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Failed to delete post');
  }
});

