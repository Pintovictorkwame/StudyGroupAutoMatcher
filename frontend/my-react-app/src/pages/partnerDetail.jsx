import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft,
  Star,
  Calendar,
  Clock,
  Users,
  MessageCircle,
  Send,
  BookOpen,
  MapPin
} from 'lucide-react';
import Sidebar from '../components/layout/sidebar';

const PartnerDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('about');

  const partner = {
    id: 1,
    name: 'Sarah Chen',
    major: 'Computer Science',
    year: 'Senior',
    compatibility: 95,
    courses: ['Algorithms', 'Machine Learning', 'Ethics in Tech'],
    about: "Focusing on deep-learning research this semester. I prefer quiet, intense 4-hour blocks for coding but enjoy 1-hour discussion breaks for theory review. Looking for someone to tackle CSC411 assignments with!",
    joinedDate: 'September 2023',
    sessions: 12,
    availability: '14 hours this week',
    school: 'Stanford University',
    location: 'Building 4th floor, CS Lab',
    studyStyle: 'Deep work blocks with discussion breaks',
    interests: ['AI Research', 'Hackathons', 'Chess', 'Coffee shops'],
    scheduleOverlap: [
      { day: 'Monday', time: '10:00 AM - 12:00 PM', type: 'deep work', duration: '2 hours' },
      { day: 'Tuesday', time: '2:00 PM - 4:00 PM', type: 'lab session', duration: '2 hours' },
      { day: 'Wednesday', time: '10:00 AM - 12:00 PM', type: 'deep work', duration: '2 hours' },
      { day: 'Thursday', time: '3:00 PM - 5:00 PM', type: 'discussion', duration: '2 hours' },
      { day: 'Friday', time: '11:00 AM - 1:00 PM', type: 'deep work', duration: '2 hours' }
    ],
    mutualGroups: [
      { name: 'CSC411 Study Group', members: 4, nextSession: 'Tomorrow, 2 PM' },
      { name: 'AI Research Reading Group', members: 6, nextSession: 'Wed, 4 PM' }
    ]
  };

  return (
    <div className="flex">
      <Sidebar />

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="bg-white border-bottom p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link 
                to="/dashboard" 
                className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
              >
                <ArrowLeft size={16} className="mr-1" />
                Back
              </Link>
              <div className="h-4 w-px bg-gray-300 mx-2"></div>
              <span className="text-sm text-gray-500">Partner Profile</span>
            </div>
            
            <div className="flex gap-2">
              <button className="btn btn-outline">
                <MessageCircle size={16} className="mr-2" />
                Message
              </button>
              <button className="btn btn-primary">
                <Calendar size={16} className="mr-2" />
                Schedule Session
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-8">
          {/* Profile Header */}
          <div className="card mb-6">
            <div className="flex items-start">
              <div className="skeleton-avatar bg-primary text-white flex items-center justify-center text-2xl mr-6">
                {partner.name.charAt(0)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h1 className="text-2xl font-bold mr-3">{partner.name}</h1>
                  <span className="badge" style={{ backgroundColor: 'var(--success-color)', color: 'white' }}>
                    {partner.compatibility}% Match
                  </span>
                </div>
                
                <p className="text-lg mb-2">{partner.major} · {partner.year}</p>
                
                <div className="flex gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {partner.school}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    Joined {partner.joinedDate}
                  </div>
                  <div className="flex items-center">
                    <Users size={14} className="mr-1" />
                    {partner.sessions} sessions
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {partner.courses.map((course, index) => (
                    <span key={index} className="badge badge-primary">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="col-span-2">
              {/* Tabs */}
              <div className="card p-0">
                <div className="border-bottom">
                  <div className="flex gap-4 p-4">
                    <button
                      onClick={() => setActiveTab('about')}
                      className={`btn ${activeTab === 'about' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      About
                    </button>
                    <button
                      onClick={() => setActiveTab('schedule')}
                      className={`btn ${activeTab === 'schedule' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Schedule Overlap
                    </button>
                    <button
                      onClick={() => setActiveTab('groups')}
                      className={`btn ${activeTab === 'groups' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Mutual Groups
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  {activeTab === 'about' && (
                    <div>
                      <h3 className="font-semibold mb-3">About {partner.name}</h3>
                      <p className="text-gray-700 mb-4">{partner.about}</p>
                      
                      <h3 className="font-semibold mb-3">Study Preferences</h3>
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <p>{partner.studyStyle}</p>
                        <p className="text-sm text-gray-500 mt-2">📍 {partner.location}</p>
                      </div>
                      
                      <h3 className="font-semibold mb-3">Interests</h3>
                      <div className="flex gap-2">
                        {partner.interests.map((interest, index) => (
                          <span key={index} className="badge" style={{ backgroundColor: 'var(--gray-200)' }}>
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'schedule' && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold">Schedule Overlap</h3>
                        <span className="text-sm text-success">
                          <Clock size={14} className="inline mr-1" />
                          14 hours shared this week
                        </span>
                      </div>

                      <div className="space-y-3">
                        {partner.scheduleOverlap.map((slot, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-4">
                              <span className="font-medium" style={{ minWidth: '80px' }}>{slot.day}</span>
                              <span>{slot.time}</span>
                              <span className="badge" style={{ 
                                backgroundColor: slot.type === 'deep work' ? 'var(--primary-light)' : 'var(--gray-200)',
                                color: slot.type === 'deep work' ? 'var(--primary-color)' : 'var(--gray-700)'
                              }}>
                                {slot.type}
                              </span>
                            </div>
                            <button className="btn btn-outline btn-sm">
                              Send Invite
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'groups' && (
                    <div>
                      <h3 className="font-semibold mb-4">Mutual Study Groups</h3>
                      <div className="space-y-4">
                        {partner.mutualGroups.map((group, index) => (
                          <div key={index} className="flex justify-between items-center p-4 border rounded-lg">
                            <div>
                              <h4 className="font-medium">{group.name}</h4>
                              <div className="flex gap-4 mt-1 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <Users size={14} className="mr-1" />
                                  {group.members} members
                                </span>
                                <span className="flex items-center">
                                  <Calendar size={14} className="mr-1" />
                                  Next: {group.nextSession}
                                </span>
                              </div>
                            </div>
                            <button className="btn btn-primary">
                              Join Group
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="card">
                <h3 className="font-semibold mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Compatibility</span>
                    <span className="font-semibold">{partner.compatibility}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available this week</span>
                    <span className="font-semibold">{partner.availability}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Common courses</span>
                    <span className="font-semibold">{partner.courses.length}</span>
                  </div>
                </div>
              </div>

              {/* Send Message */}
              <div className="card">
                <h3 className="font-semibold mb-4">Send a Message</h3>
                <textarea
                  rows="3"
                  className="form-input mb-3"
                  placeholder={`Write a message to ${partner.name}...`}
                ></textarea>
                <button className="btn btn-primary w-full">
                  <Send size={16} className="mr-2" />
                  Send Message
                </button>
              </div>

              {/* Upcoming Overlaps */}
              <div className="card">
                <h3 className="font-semibold mb-4">Upcoming Overlaps</h3>
                <div className="space-y-3">
                  {partner.scheduleOverlap.slice(0, 3).map((slot, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">{slot.day}, {slot.time}</p>
                      <p className="text-gray-500 text-xs mt-1">{slot.type} · {slot.duration}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PartnerDetail;