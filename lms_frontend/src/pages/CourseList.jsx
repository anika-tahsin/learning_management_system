import React, { useEffect, useState } from 'react';
import api from '../api/api';

function CourseList({ reload, onEdit, setCurrentPage }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get('/api/courses/')
      .then((res) => {
        setCourses(res.data.results || res.data);
      })
      .catch((err) => {
        console.error('Error fetching courses:', err);
      });
  }, [reload]);

  async function handleDelete(courseId) {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await api.delete(`/api/courses/${courseId}/`);
      alert('Course deleted successfully!');
    } catch (err) {
      console.error(err.response?.data || err);
      alert('Failed to delete course.');
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">All Courses</h2>
      <button
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
        onClick={() => setCurrentPage("create-course")}>
        + Create New Course
      </button>
      <table className="w-full border text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Title</th>
            <th className="p-2">Category</th>
            <th className="p-2">Price</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="border-t">
              <td className="p-2">{course.title}</td>
              <td className="p-2">{course.category?.title || 'N/A'}</td>
              <td className="p-2">{course.price}</td>
              <td className="p-2 space-x-2">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() => onEdit(course.id)}>
                  Edit
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(course.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CourseList;
