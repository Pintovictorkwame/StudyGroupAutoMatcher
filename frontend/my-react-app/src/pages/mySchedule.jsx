import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Users,
  MapPin,
  Plus,
  Bell
} from 'lucide-react';
import Sidebar from '../components/layout/sidebar';

const MySchedule = () => {
  const [currentWeek, setCurrentWeek] = useState('Oct 21 - Oct 27, 2024');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'
  ];

  const scheduleData = {
    Monday: [
      { time: '10:00 AM - 12:00 PM', type: 'study', title: 'Deep Work Block', with: 'Sarah Chen', location: 'CS Lab', color: 'blue' },
      { time: '2:00 PM - 4:00 PM', type: 'class', title: 'Algorithms Lecture', location: 'Room 204', color: 'purple' }
    ],
    Tuesday: [
      { time: '9:00 AM - 11:00 AM', type: 'class', title: 'Machine Learning', location: 'Room 117', color: 'purple' },
      { time: '2:00 PM - 5:00 PM', type: 'lab', title: 'CSC411 Lab', location: 'CS Lab', color: 'orange' }
    ],
    Wednesday: [
      { time: '10:00 AM - 12:00 PM', type: 'study', title: 'Deep Work Block', with: 'Sarah Chen', location: 'CS Lab', color: 'blue' },
      { time: '4:00 PM - 6:00 PM', type: 'study', title: 'AI Reading Group', with: 'Research Group', location: 'Library', color: 'green' }
    ],
    Thursday: [
      { time: '9:00 AM - 11:00 AM', type: 'class', title: 'Machine Learning', location: 'Room 117', color: 'purple' },
      { time: '3:00 PM - 5:00 PM', type: 'study', title: 'Discussion Session', with: 'Sarah Chen', location: 'Cafe', color: 'blue' }
    ],
    Friday: [
      { time: '10:00 AM - 12:00 PM', type: 'study', title: 'Deep Work Block', with: 'Sarah Chen', location: 'CS Lab', color: 'blue' },
      { time: '2:00 PM - 4:00 PM', type: 'lab', title: 'CSC411 Lab', location: 'CS Lab', color: 'orange' }
    ],
    Saturday: [
      { time: '11:00 AM - 1:00 PM', type: 'study', title: 'Weekend Study', with: 'Sarah Chen', location: 'Coffee Shop', color: 'blue' }
    ],
    Sunday: [
      { time: '2:00 PM - 4:00 PM', type: 'flexible', title: 'Flexible Time', color: 'gray' }
    ]
  };

  const getEventColor = (color) => {
    const colors = {
      blue: { bg: 'var(--primary-light)', text: 'var(--primary-color)' },
      green: { bg: '#d1fae5', text: '#065f46' },
      purple: { bg: '#ede9fe', text: '#6d28d9' },
      orange: { bg: '#ffedd5', text: '#9a3412' },
      gray: { bg: 'var(--gray-200)', text: 'var(--gray-700)' }
    };
    return colors[color] || colors.blue;
  };

  const getEventIcon = (type) => {
    switch(type) {
      case 'class': return <BookOpen size={12} />;
      case 'study': return <Users size={12} />;
      case 'flexible': return <Clock size={12} />;
      default: return <Calendar size={12} />;
    }
  };

  const upcomingSessions = [
    {
      time: 'Today, 2:00 PM',
      title: 'Algorithms Study Session',
      with: 'Sarah Chen',
      location: 'CS Lab, Room 204',
      status: 'in 2 hours'
    },
    {
      time: 'Tomorrow, 10:00 AM',
      title: 'Machine Learning Review',
      with: 'Study Group',
      location: 'Library, Room 3',
      status: 'tomorrow'
    },
    {
      time: 'Wednesday, 4:00 PM',
      title: 'AI Reading Group',
      with: 'Research Team',
      location: 'Online (Zoom)',
      status: 'in 2 days'
    }
  ];

  return (
    <div className="flex">
      <Sidebar />

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="bg-white border-bottom p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">My Schedule</h1>
              <p className="text-gray-600 mt-1">
                Manage your availability for study sessions.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Week Navigation */}
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button className="btn btn-icon btn-sm">
                  <ChevronLeft size={16} />
                </button>
                <span className="px-3 py-1 text-sm font-medium">
                  {currentWeek}
                </span>
                <button className="btn btn-icon btn-sm">
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Block Time Button */}
              <button className="btn btn-primary">
                <Plus size={16} className="mr-2" />
                Block Time
              </button>
            </div>
          </div>
        </header>

        {/* Schedule Content */}
        <main className="p-8">
          <div className="flex gap-6">
            {/* Calendar Grid */}
            <div className="flex-1">
              <div className="bg-white rounded-lg border overflow-hidden">
                {/* Day Headers */}
                <div className="flex border-bottom">
                  {weekDays.map(day => (
                    <div key={day} className="flex-1 p-4 text-center">
                      <button
                        onClick={() => setSelectedDay(day)}
                        className={`font-medium ${
                          day === selectedDay ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        {day}
                      </button>
                    </div>
                  ))}
                </div>

                {/* Schedule Grid */}
                <div className="flex">
                  {/* Time Labels */}
                  <div className="w-16 flex-shrink-0">
                    {timeSlots.map((time, idx) => (
                      <div key={idx} className="h-16 flex items-start justify-end pr-2 text-xs text-gray-500 pt-2">
                        {time}
                      </div>
                    ))}
                  </div>

                  {/* Day Columns */}
                  <div className="flex-1 flex">
                    {weekDays.map(day => (
                      <div key={day} className="flex-1 border-right last:border-right-0">
                        {/* Events */}
                        <div className="position-relative">
                          {timeSlots.map((time, idx) => {
                            const hour = time.split(':')[0];
                            const event = scheduleData[day]?.find(e => e.time.startsWith(hour));
                            
                            return (
                              <div key={idx} className="h-16 border-bottom p-1 position-relative hover:bg-gray-50">
                                {event && (
                                  <div 
                                    className="absolute inset-1 p-2 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                                    style={{ 
                                      backgroundColor: getEventColor(event.color).bg,
                                      color: getEventColor(event.color).text,
                                      border: '1px solid transparent'
                                    }}
                                  >
                                    <div className="flex items-start gap-1">
                                      {getEventIcon(event.type)}
                                      <div className="flex-1 min-w-0">
                                        <p className="text-xs font-medium truncate">{event.title}</p>
                                        {event.with && (
                                          <p className="text-xs opacity-75 truncate">with {event.with}</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="w-80 flex-shrink-0 space-y-6">
              {/* Upcoming Sessions */}
              <div className="card">
                <h3 className="font-semibold mb-4">Upcoming Sessions</h3>
                <div className="space-y-4">
                  {upcomingSessions.map((session, idx) => (
                    <div key={idx} className="border-bottom pb-4 last:border-bottom-0 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium">{session.title}</p>
                          <p className="text-sm text-gray-600 mt-1">{session.time}</p>
                        </div>
                        <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)' }}>
                          {session.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Users size={12} className="mr-1" />
                          {session.with}
                        </span>
                        <span className="flex items-center">
                          <MapPin size={12} className="mr-1" />
                          {session.location}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline w-full mt-4">
                  View All Sessions
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>

              {/* Quick Actions */}
              <div className="card">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center mr-3">
                      <Users size={16} className="text-primary" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">Schedule Group Session</p>
                      <p className="text-xs text-gray-500">With Algorithms Group</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </button>

                  <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg">
                    <div className="w-8 h-8" style={{ backgroundColor: 'var(--success-color)', opacity: 0.1 }} classNam="rounded-lg flex items-center justify-center mr-3">
                      <Clock size={16} style={{ color: 'var(--success-color)' }} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">Set Availability</p>
                      <p className="text-xs text-gray-500">Update your free time</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </button>

                  <button className="w-full flex items-center p-3 hover:bg-gray-50 rounded-lg">
                    <div className="w-8 h-8" style={{ backgroundColor: 'var(--warning-color)', opacity: 0.1 }} classNam="rounded-lg flex items-center justify-center mr-3">
                      <Bell size={16} style={{ color: 'var(--warning-color)' }} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">Reminders</p>
                      <p className="text-xs text-gray-500">Manage notifications</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Availability Summary */}
              <div className="card">
                <h3 className="font-semibold mb-4">This Week's Summary</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Study Sessions</span>
                      <span className="font-medium">12 hours</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Classes/Labs</span>
                      <span className="font-medium">8 hours</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '40%', backgroundColor: 'var(--warning-color)' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Flexible Time</span>
                      <span className="font-medium">4 hours</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: '20%', backgroundColor: 'var(--success-color)' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MySchedule;