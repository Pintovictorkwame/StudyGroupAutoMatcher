import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  Plus,
  MessageCircle,
  UserPlus,
  Search
} from 'lucide-react';
import Sidebar from '../components/layout/sidebar';
import { groupsAPI, userAPI } from '../services/api';
import Loading from '../components/common/Loading';

const MyGroups = () => {
  const [activeTab, setActiveTab] = useState('my-groups');
  const [myGroups, setMyGroups] = useState([]);
  const [recommendedGroups, setRecommendedGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API calls when available
      // For now, using mock data
      setMyGroups([
        {
          id: 1,
          group_name: 'CS101 Study Squad',
          group_description: 'Preparing for midterms',
          course_code: 'CS101',
          members: [
            { uName: 'John Doe', initial: 'J' },
            { uName: 'You', initial: 'Y' }
          ],
          memberCount: 5,
          nextSession: {
            date: 'Tomorrow',
            time: '2:00 PM',
            topic: 'Graph Algorithms'
          },
          unreadMessages: 2
        }
      ]);

      setRecommendedGroups([
        {
          id: 2,
          group_name: 'Algorithms Study Group',
          group_description: 'Deep dive into algorithms',
          course_code: 'CS201',
          members: 8,
          match: 92,
          nextSession: 'Today, 5:00 PM'
        }
      ]);
    } catch (err) {
      setError('Failed to load groups');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGroup = async (groupId) => {
    try {
      await groupsAPI.joinGroup(groupId);
      // Refresh groups after joining
      fetchGroups();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join group');
    }
  };

  if (loading) {
    return (
      <div className="flex">
        <Sidebar />
        <div className="main-content">
          <Loading />
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">My Groups</h1>
            
            <div className="flex items-center gap-4">
              <div className="position-relative">
                <Search size={18} className="position-absolute" style={{ left: '12px', top: '10px', color: 'var(--gray-400)' }} />
                <input
                  type="text"
                  placeholder="Search groups..."
                  className="form-input"
                  style={{ paddingLeft: '40px', width: '250px' }}
                />
              </div>
              
              <Link to="/create-group">
                <button className="btn btn-primary">
                  <Plus size={16} className="mr-2" />
                  Create New Group
                </button>
              </Link>
            </div>
          </div>
          <p className="text-gray-600 mt-2">
            Manage your study collectives and track upcoming sessions.
          </p>
        </header>

        <div className="border-bottom bg-white px-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('my-groups')}
              className={`btn ${activeTab === 'my-groups' ? 'btn-primary' : 'btn-outline'} rounded-none`}
              style={{ 
                borderBottom: activeTab === 'my-groups' ? '2px solid var(--primary-color)' : 'none',
                borderRadius: 0
              }}
            >
              My Groups
            </button>
            <button
              onClick={() => setActiveTab('recommended')}
              className={`btn ${activeTab === 'recommended' ? 'btn-primary' : 'btn-outline'} rounded-none`}
              style={{ 
                borderBottom: activeTab === 'recommended' ? '2px solid var(--primary-color)' : 'none',
                borderRadius: 0
              }}
            >
              Recommended for You
            </button>
          </div>
        </div>

        <main className="p-8">
          {error && (
            <div className="bg-danger bg-opacity-10 text-danger p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          {activeTab === 'my-groups' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {myGroups.map(group => (
                <div key={group.id} className="card">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{group.group_name}</h3>
                        {group.unreadMessages > 0 && (
                          <span className="badge" style={{ backgroundColor: 'var(--danger-color)', color: 'white' }}>
                            {group.unreadMessages} new
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{group.course_code}</p>
                      
                      <div className="flex items-center gap-1">
                        {group.members.slice(0, 3).map((member, idx) => (
                          <div
                            key={idx}
                            className="skeleton-avatar"
                            style={{ 
                              width: '32px', 
                              height: '32px',
                              backgroundColor: member.uName === 'You' ? 'var(--success-color)' : 'var(--gray-200)',
                              color: member.uName === 'You' ? 'white' : 'var(--gray-700)',
                              fontSize: '12px'
                            }}
                          >
                            {member.initial || member.uName.charAt(0)}
                          </div>
                        ))}
                        {group.memberCount > 3 && (
                          <div className="skeleton-avatar" style={{ width: '32px', height: '32px', backgroundColor: 'var(--gray-100)' }}>
                            +{group.memberCount - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {group.nextSession && (
                    <div className="bg-primary-light p-3 rounded-lg mb-4">
                      <p className="text-xs text-primary font-medium mb-1">NEXT SESSION</p>
                      <p className="text-sm font-medium">{group.nextSession.date}, {group.nextSession.time}</p>
                      <p className="text-xs text-primary mt-1">{group.nextSession.topic}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button className="btn btn-primary flex-1">
                      <MessageCircle size={14} className="mr-2" />
                      Chat
                    </button>
                    <button className="btn btn-outline flex-1">
                      <Calendar size={14} className="mr-2" />
                      Sessions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'recommended' && (
            <div className="space-y-6">
              <div className="bg-primary-light p-4 rounded-lg">
                <p className="text-sm text-primary">
                  <span className="font-medium">✨ AI Recommendation:</span> Groups that match your courses and schedule.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {recommendedGroups.map(group => (
                  <div key={group.id} className="card">
                    <div className="mb-4">
                      <h3 className="font-semibold mb-1">{group.group_name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{group.course_code}</p>
                      
                      <div className="flex items-center mb-3">
                        <div className="progress flex-1">
                          <div 
                            className="progress-bar" 
                            style={{ width: `${group.match}%`, backgroundColor: 'var(--success-color)' }}
                          ></div>
                        </div>
                        <span className="ml-2 text-xs text-gray-600">{group.match}% match</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{group.group_description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Users size={14} className="mr-1" />
                        {group.members} members
                      </div>
                      <div className="text-sm text-gray-500">
                        Next: {group.nextSession}
                      </div>
                    </div>
                    
                    <button 
                      className="btn btn-primary w-full"
                      onClick={() => handleJoinGroup(group.id)}
                    >
                      <UserPlus size={16} className="mr-2" />
                      Join Group
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MyGroups;