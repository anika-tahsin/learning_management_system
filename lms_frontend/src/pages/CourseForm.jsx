import React, { useState, useEffect } from 'react';
import api from '../api/api';

function CourseForm({ onSuccess }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/api/categories/')
      .then(res => {
        console.log('Categories API response:', res.data);
        setCategories(res.data.results || res.data);
    })
    .catch(err => {
      console.error('Error fetching categories:', err.response?.data || err);
      alert('Error creating course: ' + (err.response?.data?.detail || 'Check console for details.'));
    });
}, []);

  async function handleSubmit(e) {
      e.preventDefault();
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('duration', duration);
      formData.append('category_id', categoryId);
    

      try {
        const res = await api.post('/api/courses/', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        console.log("Course created:", res.data);
        alert('Course created!');

      } catch (err) {
        console.error(err);
        alert('Error creating course.');
      }

      if (onSuccess) onSuccess();
    }

  return (
     <div>
       <h2>Create Course Form</h2>
      <form onSubmit={handleSubmit} className="p-6 bg-white shadow rounded">
        <h2 className="text-xl font-bold text-blue-600 mb-4">Create New Course</h2>
        <input
          className="border p-2 w-full mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          className="border p-2 w-full mb-3"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          className="border p-2 w-full mb-3"
          type="number"
          placeholder="Duration (hrs)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />
        <select
          className="border p-2 w-full mb-3"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.title}</option>
          ))}
        </select>
    
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Create Course</button>
        <button
            type="button" className="bg-gray-400 text-white px-4 py-2 rounded ml-2" onClick={onCancel}>Cancel
        </button>

      </form>
    </div>
  );
  
}

export default CourseForm;
