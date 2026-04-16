import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, User, Mail, GraduationCap, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { userAPI } from '../services/api';
import Sidebar from '../components/layout/sidebar';
import Loading from '../components/common/Loading';

const Profile = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [courseCode, setCourseCode] = useState('');
  const [userCourses, setUserCourses] = useState([]);

  useEffect(() => {
    setUserCourses([
      { id: 1, course_code: 'CS101', name: 'Introduction to Computer Science' },
      { id: 2, course_code: 'MATH201', name: 'Calculus II' },
    ]);
  }, []);

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!courseCode) return;

    setLoading(true);

    try {
      await userAPI.addCourse(courseCode);
      showSuccess('Course added successfully!');
      setCourseCode('');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to add course');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Loading />;
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account and courses</p>
        </header>

        <main className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <div className="card">
                <div className="text-center mb-6">
                  <div className="skeleton-avatar bg-primary text-white flex items-center justify-center text-3xl mx-auto mb-4" 
                       style={{ width: '80px', height: '80px' }}>
                    {user.name?.charAt(0) || user.uName?.charAt(0) || 'U'}
                  </div>
                  <h2 className="text-xl font-bold">{user.name || user.uName}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <GraduationCap size={18} className="mr-3" />
                    <span>Level: {user.level || user.uLevel || 'Not set'}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <BookOpen size={18} className="mr-3" />
                    <span>Preference: {user.study_preference || 'Not set'}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock size={18} className="mr-3" />
                    <span>Pace: {user.pace || 'Not set'}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-top">
                  <h3 className="font-semibold mb-3">Your Courses</h3>
                  <div className="space-y-2">
                    {userCourses.map(course => (
                      <div key={course.id} className="badge badge-primary p-2">
                        {course.course_code} - {course.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Add Course Form */}
            <div className="lg:col-span-2">
              <div className="card">
                <h3 className="font-semibold mb-4">Add a Course</h3>

                <form onSubmit={handleAddCourse}>
                  <div className="form-group">
                    <label className="form-label">Course Code</label>
                    <input
                      type="text"
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value.toUpperCase())}
                      className="form-input"
                      placeholder="e.g., CS101"
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Adding...' : 'Add Course'}
                  </button>
                </form>

                <div className="mt-6 space-y-3">
                  <button 
                    onClick={() => navigate('/add-schedule')}
                    className="btn btn-outline w-full"
                  >
                    <Calendar size={16} className="mr-2" />
                    Set Your Availability Schedule
                  </button>
                  
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="btn btn-outline w-full"
                  >
                    View Your Matches
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;