import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignUp = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    // Step 1: Account
    name: '',
    email: '',
    password: '',
    // Step 2: Academic
    level: '',
    study_preference: '',
    pace: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    // Validate step 1
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in all fields');
        return;
      }
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters');
        return;
      }
    }
    setError('');
    setStep(prev => prev + 1);
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate step 2
    if (!formData.level || !formData.study_preference || !formData.pace) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await register(formData);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => {
    return (
      <div className="flex justify-center mb-8">
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
            ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
            1
          </div>
          <div className={`w-16 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
            ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
            2
          </div>
        </div>
      </div>
    );
  };

  const renderStep1 = () => {
    return (
      <div>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold">Account Information</h3>
          <p className="text-sm text-gray-600">Step 1 of 2 - Create your account</p>
        </div>

        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            placeholder="Alex Johnson"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">School Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            placeholder="alex@university.edu"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            placeholder="••••••••"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Minimum 8 characters with at least one number.
          </p>
        </div>
      </div>
    );
  };

  const renderStep2 = () => {
    return (
      <div>
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold">Academic Information</h3>
          <p className="text-sm text-gray-600">Step 2 of 2 - Tell us about your studies</p>
        </div>

        <div className="form-group">
          <label className="form-label">Academic Level</label>
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select level</option>
            <option value="freshman">Freshman</option>
            <option value="sophomore">Sophomore</option>
            <option value="junior">Junior</option>
            <option value="senior">Senior</option>
            <option value="graduate">Graduate</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Study Preference</label>
          <select
            name="study_preference"
            value={formData.study_preference}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select preference</option>
            <option value="quiet">Quiet, focused sessions</option>
            <option value="discussion">Discussion-based learning</option>
            <option value="mixed">Mixed - both quiet and discussion</option>
            <option value="active">Active recall and practice</option>
            <option value="visual">Visual/Diagram focused</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Learning Pace</label>
          <select
            name="pace"
            value={formData.pace}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select pace</option>
            <option value="slow">Slow - Need more time to grasp concepts</option>
            <option value="medium">Medium - Average learning pace</option>
            <option value="fast">Fast - Quick learner</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Back to Home Link */}
      <div className="p-8">
        <Link to="/" className="flex items-center text-gray-600 hover:text-gray-900">
          <ArrowLeft size={16} className="mr-1" />
          Back to Home
        </Link>
      </div>

      <div className="container" style={{ maxWidth: '500px' }}>
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="logo-icon" style={{ width: '48px', height: '48px', fontSize: '24px' }}>S</div>
          </div>
          <h1 className="text-2xl font-bold text-primary">StudyGroup AI</h1>
          <h2 className="text-xl font-bold mt-4">Create your account</h2>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Error Message */}
        {error && (
          <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="card">
          <form onSubmit={step === 2 ? handleSubmit : (e) => e.preventDefault()}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn btn-outline"
                  disabled={loading}
                >
                  <ChevronLeft size={16} className="mr-1" />
                  Back
                </button>
              )}
              
              {step < 2 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-primary ml-auto"
                  disabled={loading}
                >
                  Continue
                  <ChevronRight size={16} className="ml-1" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn btn-primary ml-auto"
                  disabled={loading}
                  style={{ backgroundColor: 'var(--success-color)' }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              )}
            </div>
          </form>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/signin" className="text-primary">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;