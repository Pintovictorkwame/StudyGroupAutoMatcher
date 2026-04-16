import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remember, setRemember] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Back to Home Link */}
      <div className="p-8">
        <Link to="/" className="flex items-center text-gray-600 hover:text-gray-900">
          <ArrowLeft size={16} className="mr-1" />
          Back to Home
        </Link>
      </div>

      <div className="container" style={{ maxWidth: '400px' }}>
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="logo-icon" style={{ width: '48px', height: '48px', fontSize: '24px' }}>S</div>
          </div>
          <h1 className="text-2xl font-bold text-primary">StudyGroup AI</h1>
          <h2 className="text-xl font-bold mt-4">Welcome back</h2>
          <p className="text-gray-600 mt-2">Sign in to your StudyGroup AI account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-danger bg-opacity-10 text-danger p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="card">
          {/* Email Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">University Email</label>
              <div className="position-relative">
                <Mail size={18} className="position-absolute" style={{ left: '12px', top: '12px', color: 'var(--gray-400)' }} />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="name@university.edu"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="position-relative">
                <Lock size={18} className="position-absolute" style={{ left: '12px', top: '12px', color: 'var(--gray-400)' }} />
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="form-checkbox mr-2"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="text-sm">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary">
                Create an account
              </Link>
            </p>
          </div>

          <div className="text-center mt-8 text-xs text-gray-500">
            <p>Secure Authentication</p>
            <p className="mt-2">
              <a href="#" className="text-gray-500 hover:text-gray-700 underline">
                Need help signing in?
              </a>
            </p>
            <p className="mt-4">© 2024 StudyGroup AI. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;