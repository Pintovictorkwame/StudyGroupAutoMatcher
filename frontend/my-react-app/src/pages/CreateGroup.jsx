import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { groupsAPI, userAPI } from '../services/api';
import Sidebar from '../components/layout/sidebar';

const CreateGroup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    group_name: '',
    group_description: '',
    course_id: '',
    max_members: 5
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      // This endpoint doesn't exist yet - you might need to create it
      // For now, using static data
      setCourses([
        { id: 1, course_code: 'CS101', name: 'Introduction to Computer Science' },
        { id: 2, course_code: 'MATH201', name: 'Calculus II' },
        { id: 3, course_code: 'PHY101', name: 'Physics I' },
      ]);
    } catch (err) {
      console.error('Failed to fetch courses', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await groupsAPI.createGroup(formData);
      navigate('/groups');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create group');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <h1 className="text-2xl font-bold">Create Study Group</h1>
          <p className="text-gray-600 mt-1">Bring classmates together for synchronized studying</p>
        </header>

        <main className="p-8">
          <div className="max-w-2xl">
            {error && (
              <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <div className="card">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Group Name</label>
                  <input
                    name="group_name"
                    value={formData.group_name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., CS101 Study Squad"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Course</label>
                  <select
                    name="course_id"
                    value={formData.course_id}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select a course</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>
                        {course.course_code} - {course.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    name="group_description"
                    value={formData.group_description}
                    onChange={handleChange}
                    className="form-input"
                    rows="4"
                    placeholder="What will this group focus on? e.g., Preparing for midterms, weekly problem sessions..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Maximum Members</label>
                  <input
                    name="max_members"
                    type="number"
                    min="2"
                    max="20"
                    value={formData.max_members}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create Group'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/groups')}
                    className="btn btn-outline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateGroup;