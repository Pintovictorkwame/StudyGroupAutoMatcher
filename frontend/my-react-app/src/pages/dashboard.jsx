import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Users, 
  Star,
  Clock,
  MessageCircle,
  Filter,
  ChevronRight
} from 'lucide-react';
import Sidebar from '../components/layout/sidebar';
import { matchesAPI, userAPI } from '../services/api';
import Loading, { MatchesGridSkeleton } from '../components/common/Loading';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  // This would come from user's enrolled courses
  const userCourses = ['CS101', 'MATH201', 'PHY101']; // TODO: Fetch from API

  useEffect(() => {
    fetchMatches();
  }, [selectedCourse]);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      // If a course is selected, get matches for that course
      const courseToUse = selectedCourse || userCourses[0];
      const response = await matchesAPI.getMatches(courseToUse);
      setMatches(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load matches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (course) => {
    setSelectedCourse(course);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-lg">
              <div className="position-relative">
                <Search size={20} className="position-absolute" style={{ left: '12px', top: '12px', color: 'var(--gray-400)' }} />
                <input
                  type="text"
                  placeholder="Search partners..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <select 
                className="form-select"
                value={selectedCourse}
                onChange={(e) => handleFilterChange(e.target.value)}
                style={{ width: '200px' }}
              >
                <option value="">All Courses</option>
                {userCourses.map(course => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>

              <button className="btn btn-outline">
                <Filter size={16} className="mr-2" />
                Filter
              </button>
            </div>
          </div>
        </header>

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">My Matches</h1>
            <p className="text-gray-600 mt-1">
              Found {matches.length} compatible study partners based on your profile.
            </p>
          </div>

          {error && (
            <div className="bg-danger bg-opacity-10 text-danger p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {loading ? (
            <MatchesGridSkeleton />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {matches.map(match => (
                <div key={match.id} className="card">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="skeleton-avatar bg-primary text-white flex items-center justify-center text-xl mr-4">
                        {match.name?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <h3 className="font-semibold">{match.name}</h3>
                        <p className="text-sm text-gray-600">{match.level || 'Student'}</p>
                        <div className="flex items-center mt-1">
                          <Star size={14} className="text-warning mr-1" />
                          <span className="text-sm font-medium">
                            {Math.round(match.score * 100)}% match
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-icon">
                      <MessageCircle size={18} />
                    </button>
                  </div>

                  {match.overlap && (
                    <div className="bg-primary-light p-3 rounded-lg mb-4">
                      <p className="text-xs text-primary font-medium">SCHEDULE OVERLAP</p>
                      <p className="text-sm">{match.overlap}</p>
                    </div>
                  )}

                  <Link to={`/partner/${match.id}`}>
                    <button className="btn btn-outline w-full">
                      View Profile
                      <ChevronRight size={16} className="ml-1" />
                    </button>
                  </Link>
                </div>
              ))}

              {matches.length === 0 && !loading && (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500">No matches found. Try adding more courses!</p>
                  <Link to="/profile" className="btn btn-primary mt-4">
                    Add Courses
                  </Link>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;