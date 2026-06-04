import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { User } from '../context/AuthContext';
import './LoginPage.css';

// Hardcoded credentials based on requirements
const USERS: Record<string, { password: string; user: User }> = {
  'lakshit@subx.com': {
    password: 'password123',
    user: { name: 'Lakshit Bhutani', email: 'lakshit@subx.com', role: 'BU Lead' }
  },
  'priya@subx.com': {
    password: 'password123',
    user: { name: 'Priya Sharma', email: 'priya@subx.com', role: 'BU Member' }
  },
  'dhruket@subx.com': {
    password: 'password123',
    user: { name: 'Dhruket Patel', email: 'dhruket@subx.com', role: 'Subscription Manager' }
  },
  'finance@subx.com': {
    password: 'password123',
    user: { name: 'Jane Doe', email: 'finance@subx.com', role: 'Finance Lead' }
  }
};

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const account = USERS[email.toLowerCase()];

    if (!account) {
      setError('Invalid email address. Please check your credentials.');
      return;
    }

    if (account.password !== password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    // Success
    login(account.user);
    const destination = account.user.role === 'BU Member' ? '/bu/dashboard' : '/';
    navigate(destination);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo">
            <div className="logo-icon">S</div>
            <span className="logo-text">Sub<span className="logo-accent">X</span></span>
          </div>
          <h2>Sign in to your account</h2>
          <p>Please enter your credentials to access the admin portal</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && <div className="login-error">{error}</div>}

          <div className="form-group-rf">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@subx.com"
              required
            />
          </div>

          <div className="form-group-rf" style={{ marginTop: '1rem' }}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-primary login-btn">
            Sign in
          </button>
        </form>

        <div className="login-demo-creds">
          <h4>Demo Credentials</h4>
          <p><strong>BU Lead:</strong> lakshit@subx.com / password123</p>
          <p><strong>Sub. Manager:</strong> dhruket@subx.com / password123</p>
          <p><strong>Finance Lead:</strong> finance@subx.com / password123</p>
          <p><strong>BU Member:</strong> priya@subx.com / password123</p>
        </div>
      </div>
    </div>
  );
};
