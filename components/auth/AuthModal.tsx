
import React, { useState, useContext } from 'react';
import { Modal } from '../ui/Modal';
import { AuthContext } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  
  const authContext = useContext(AuthContext);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // The spec requires this to be disabled. We will simulate the action.
    // In a real app, you would have password handling and a call to a login service.
    if (authContext?.login(email)) {
        alert(`Login successful for ${email}! (This is a simulation).`);
        onClose();
    } else {
        setError('Invalid credentials. Please try again.');
        alert('Login failed. (This is a simulation).');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // The spec requires this to be disabled.
    alert(`Registration form submitted for ${name} at ${email}. (This action is currently disabled).`);
    console.log({ name, email });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={activeTab === 'login' ? 'Login' : 'Register'}>
      <div>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('login')}
              className={`${
                activeTab === 'login'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`${
                activeTab === 'register'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Register
            </button>
          </nav>
        </div>

        <div className="mt-6">
          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-gray-700">Email address</label>
                <input
                  type="email"
                  id="login-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary"
                  placeholder="e.g., official@example.com"
                />
              </div>
               <div>
                  <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">Password</label>
                  <input type="password" id="login-password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" defaultValue="password123"/>
               </div>
               {error && <p className="text-sm text-red-600">{error}</p>}
               <p className="text-xs text-gray-500">Hint: Use an email from the predefined user list, e.g., 'official@example.com' or 'citizen@example.com'.</p>
              <button type="submit" className="w-full py-2 px-4 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark">
                Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-6">
               <div>
                <label htmlFor="register-name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="register-name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
              </div>
              <div>
                <label htmlFor="register-email" className="block text-sm font-medium text-gray-700">Email address</label>
                <input type="email" id="register-email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary" />
              </div>
              <div>
                  <label htmlFor="register-password" className="block text-sm font-medium text-gray-700">Password</label>
                  <input type="password" id="register-password" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"/>
               </div>
               <p className="text-xs text-gray-500">Registration is currently for demonstration purposes and will not create a persistent account.</p>
              <button type="submit" className="w-full py-2 px-4 bg-brand-primary text-white font-semibold rounded-md hover:bg-brand-dark">
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
};
