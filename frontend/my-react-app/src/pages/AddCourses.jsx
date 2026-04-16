import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import Sidebar from '../components/layout/sidebar';

const AddCourses = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [courses, setCourses] = useState([
    { code: 'CS101', name: 'Intro to CS', selected: false },
    { code: 'CS201', name: 'Data Structures', selected: false },
    { code: 'MATH201', name: 'Calculus II', selected: false },
    { code: 'PHY101', name: 'Physics I', selected: false },
    { code: 'ENG101', name: 'English Composition', selected: false },
    { code: 'BIO101', name: 'Biology I', selected: false },
  ]);

  const toggleCourse = (index) => {
    const updated = [...courses];
    updated[index].selected = !updated[index].selected;
    setCourses(updated);
  };

  const handleAddSelected = async () => {
    const selectedCourses = courses.filter(c => c.selected);
    if (selectedCourses.length === 0) {
      setMessage({ type: 'error', text: 'Please select at least one course' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      
      for (const course of selectedCourses) {
        await userAPI.addCourse(course.code);
      }
      setMessage({ type: 'success', text: 'Courses added successfully!' });
      
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to add courses' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <h1 className="text-2xl font-bold">Add Courses</h1>
          <p className="text-gray-600 mt-1">Select the courses you're currently taking</p>
        </header>

        <main className="p-8">
          <div className="max-w-2xl">
            {message.text && (
              <div className={`p-3 rounded-lg mb-4 ${
                message.type === 'success' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'
              }`}>
                {message.text}
              </div>
            )}

            <div className="card">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {courses.map((course, index) => (
                  <div 
                    key={course.code}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      course.selected 
                        ? 'border-primary bg-primary-light' 
                        : 'border-gray-200 hover:border-primary'
                    }`}
                    onClick={() => toggleCourse(index)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{course.code}</h3>
                        <p className="text-sm text-gray-600">{course.name}</p>
                      </div>
                      {course.selected && (
                        <Check size={20} className="text-primary" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddSelected}
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Selected Courses'}
                </button>
                <button
                  onClick={() => navigate('/profile')}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddCourses;