import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function CourseUpdateForm({ courseId, onSuccess }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/api/courses/${courseId}/`)
      .then(res => {
        const course = res.data;
        setTitle(course.title);
        setDescription(course.description);
        setPrice(course.price);
        setDuration(course.duration);
        setCategoryId(course.category.id);
      })
      .catch(err => {
        console.error('Failed to load course:', err);
        alert('Failed to load course data.');
      });

    api.get('/api/categories/')
      .then(res => {
        setCategories(res.data.results || res.data);
      })
      .catch(err => {
        console.error('Failed to load categories:', err);
      });
  }, [courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/api/courses/${courseId}/`, {
        title,
        description,
        price,
        duration,
        category: categoryId,
      });
      alert('Course updated successfully!');
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err.response?.data || err);
      alert('Error updating course.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold text-blue-600 mb-4">Update Course</h2>
      <input
        className="border p-2 w-full mb-3"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        className="border p-2 w-full mb-3"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />
      <input
        className="border p-2 w-full mb-3"
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
        required
      />
      <input
        className="border p-2 w-full mb-3"
        type="number"
        placeholder="Duration (hrs)"
        value={duration}
        onChange={e => setDuration(e.target.value)}
        required
      />
      <select
        className="border p-2 w-full mb-3"
        value={categoryId}
        onChange={e => setCategoryId(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.title}</option>
        ))}
      </select>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Update Course
      </button>

      <button
          type="button"
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition"
          onClick={() => navigate('/courses')}
        >
          Cancel
        </button>
    </form>
  );
}



export default CourseUpdateForm;
