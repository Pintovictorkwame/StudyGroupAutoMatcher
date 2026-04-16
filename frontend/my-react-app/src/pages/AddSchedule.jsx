import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import Sidebar from '../components/layout/sidebar';

const AddSchedule = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [schedule, setSchedule] = useState([
    { day_of_week: 1, start_time: '09:00:00', end_time: '11:00:00' }
  ]);

  const daysOfWeek = [
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' },
    { value: 7, label: 'Sunday' }
  ];

  const handleAddSlot = () => {
    setSchedule([...schedule, { day_of_week: 1, start_time: '09:00:00', end_time: '11:00:00' }]);
  };

  const handleRemoveSlot = (index) => {
    setSchedule(schedule.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updated = [...schedule];
    updated[index][field] = value;
    setSchedule(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await userAPI.editSchedule(schedule);
      navigate('/schedule');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update schedule');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="main-content">
        <header className="bg-white border-bottom p-4">
          <h1 className="text-2xl font-bold">Set Your Availability</h1>
          <p className="text-gray-600 mt-1">Add time slots when you're available to study</p>
        </header>

        <main className="p-8">
          <div className="max-w-2xl">
            {error && (
              <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {schedule.map((slot, index) => (
                <div key={index} className="card mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Time Slot {index + 1}</h3>
                    {schedule.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(index)}
                        className="btn btn-icon text-danger"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="form-group">
                      <label className="form-label">Day</label>
                      <select
                        value={slot.day_of_week}
                        onChange={(e) => handleChange(index, 'day_of_week', parseInt(e.target.value))}
                        className="form-select"
                        required
                      >
                        {daysOfWeek.map(day => (
                          <option key={day.value} value={day.value}>{day.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Start Time</label>
                      <input
                        type="time"
                        value={slot.start_time}
                        onChange={(e) => handleChange(index, 'start_time', e.target.value + ':00')}
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">End Time</label>
                      <input
                        type="time"
                        value={slot.end_time}
                        onChange={(e) => handleChange(index, 'end_time', e.target.value + ':00')}
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddSlot}
                className="btn btn-outline mb-6"
              >
                <Plus size={16} className="mr-2" />
                Add Another Time Slot
              </button>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Schedule'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/schedule')}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddSchedule;