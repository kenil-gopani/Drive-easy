import { useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚗 Drive Easy</h1>
        <p>Your Driving Companion</p>
      </header>

      <nav className="app-nav">
        <button 
          className={activeSection === 'home' ? 'active' : ''}
          onClick={() => setActiveSection('home')}
        >
          Home
        </button>
        <button 
          className={activeSection === 'features' ? 'active' : ''}
          onClick={() => setActiveSection('features')}
        >
          Features
        </button>
        <button 
          className={activeSection === 'about' ? 'active' : ''}
          onClick={() => setActiveSection('about')}
        >
          About
        </button>
      </nav>

      <main className="app-main">
        {activeSection === 'home' && (
          <section className="section">
            <h2>Welcome to Drive Easy</h2>
            <p>
              Your comprehensive driving companion app that makes every journey smoother and safer.
            </p>
            <div className="features-grid">
              <div className="feature-card">
                <span className="feature-icon">🗺️</span>
                <h3>Navigation</h3>
                <p>Real-time GPS navigation with traffic updates</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">⛽</span>
                <h3>Fuel Tracking</h3>
                <p>Monitor fuel consumption and expenses</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🔧</span>
                <h3>Maintenance</h3>
                <p>Track vehicle maintenance schedules</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">📊</span>
                <h3>Analytics</h3>
                <p>Detailed driving statistics and reports</p>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'features' && (
          <section className="section">
            <h2>Features</h2>
            <ul className="features-list">
              <li>📍 Real-time GPS navigation and route optimization</li>
              <li>⛽ Fuel consumption tracking and cost analysis</li>
              <li>🔧 Vehicle maintenance reminders and service history</li>
              <li>📊 Comprehensive driving analytics and insights</li>
              <li>🚦 Traffic updates and alternative route suggestions</li>
              <li>💰 Expense tracking for fuel, maintenance, and repairs</li>
              <li>🎯 Trip planning and distance calculator</li>
              <li>📱 Mobile-friendly responsive design</li>
            </ul>
          </section>
        )}

        {activeSection === 'about' && (
          <section className="section">
            <h2>About Drive Easy</h2>
            <p>
              Drive Easy is a modern web application designed to help drivers manage every aspect 
              of their driving experience. From navigation to maintenance tracking, we provide 
              all the tools you need in one convenient platform.
            </p>
            <p>
              Built with React and modern web technologies, Drive Easy offers a fast, responsive, 
              and user-friendly interface that works seamlessly across all devices.
            </p>
            <div className="tech-stack">
              <h3>Built With</h3>
              <ul>
                <li>React 19</li>
                <li>Vite</li>
                <li>Modern CSS</li>
              </ul>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Drive Easy. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
