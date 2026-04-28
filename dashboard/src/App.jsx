import React, { useState, useMemo } from 'react';
import studentData from './data.json';
import { 
  Search, 
  User, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Gamepad2, 
  Monitor, 
  Palette,
  ChevronRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';

const CategoryIcon = ({ category }) => {
  switch (category) {
    case 'Academics': return <BookOpen size={20} />;
    case 'Games': return <Gamepad2 size={20} />;
    case 'Computers': return <Monitor size={20} />;
    case 'Drawing': return <Palette size={20} />;
    default: return <Award size={20} />;
  }
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(studentData[0]);

  const filteredStudents = useMemo(() => {
    return studentData.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const radarData = useMemo(() => {
    if (!selectedStudent) return [];
    return Object.entries(selectedStudent.categories).map(([name, data]) => {
      const scores = data.weeks.map(w => w.score).filter(s => s !== null);
      const avg = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 0;
      return {
        subject: name,
        A: parseFloat(avg),
        fullMark: 100,
      };
    });
  }, [selectedStudent]);

  const lineData = useMemo(() => {
    if (!selectedStudent) return [];
    const weeks = {};
    Object.entries(selectedStudent.categories).forEach(([cat, data]) => {
      data.weeks.forEach(w => {
        if (!weeks[w.week]) weeks[w.week] = { week: `W${w.week}`, total: 0, count: 0 };
        if (w.score !== null) {
          weeks[w.week].total += w.score;
          weeks[w.week].count += 1;
          weeks[w.week][cat] = w.score;
        }
      });
    });
    return Object.values(weeks).map(w => ({
      ...w,
      avg: w.count > 0 ? (w.total / w.count).toFixed(1) : null
    }));
  }, [selectedStudent]);

  const allFeedback = useMemo(() => {
    if (!selectedStudent) return [];
    const fb = [];
    Object.entries(selectedStudent.categories).forEach(([cat, data]) => {
      data.weeks.forEach(w => {
        if (w.feedback && w.feedback.trim() !== "") {
          fb.push({
            week: w.week,
            category: cat,
            content: w.feedback
          });
        }
      });
    });
    return fb.sort((a, b) => b.week - a.week);
  }, [selectedStudent]);

  const avgScore = useMemo(() => {
    if (!radarData.length) return 0;
    return (radarData.reduce((acc, curr) => acc + curr.A, 0) / radarData.length).toFixed(1);
  }, [radarData]);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>StudentPulse</h2>
        </div>
        
        <div className="search-container">
          <Search className="search-icon" size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>

        <div className="student-list">
          {filteredStudents.map((student) => (
            <div 
              key={student.name}
              className={`student-item ${selectedStudent?.name === student.name ? 'active' : ''}`}
              onClick={() => setSelectedStudent(student)}
            >
              <h4>{student.name}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Section 3A1</span>
                <ChevronRight size={14} color="var(--text-secondary)" />
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {selectedStudent ? (
          <div className="fade-in">
            <header className="dashboard-header">
              <div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{selectedStudent.name}</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Academic Year 2025-26 • Class 3A1 Performance Report</p>
              </div>
              <div className="profile-badge" style={{ background: 'var(--card-bg)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '48px', height: '48px', background: 'var(--accent-primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                  <User color="white" style={{ margin: 'auto' }} />
                </div>
                <div>
                  <div style={{ fontWeight: '600' }}>Active Student</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ID: STU-2026-{selectedStudent.name.substring(0, 3)}</div>
                </div>
              </div>
            </header>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>Overall Average</h3>
                <div className="value" style={{ color: 'var(--accent-primary)' }}>{avgScore}%</div>
                <div style={{ fontSize: '0.8rem', color: '#10b981', marginTop: '4px' }}>↑ 2.4% from last month</div>
              </div>
              <div className="stat-card">
                <h3>Total Categories</h3>
                <div className="value">{Object.keys(selectedStudent.categories).length}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Across Academics & Arts</div>
              </div>
              <div className="stat-card">
                <h3>Weeks Tracked</h3>
                <div className="value">30</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Current Academic Cycle</div>
              </div>
              <div className="stat-card">
                <h3>Top Category</h3>
                <div className="value" style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>
                  {radarData.length > 0 ? radarData.sort((a, b) => b.A - a.A)[0].subject : 'N/A'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', marginTop: '4px' }}>Consistent Performance</div>
              </div>
            </div>

            <div className="charts-grid">
              <div className="chart-container">
                <h3>Category Mastery</h3>
                <ResponsiveContainer width="100%" height={320}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="var(--glass-border)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="var(--accent-primary)"
                      fill="var(--accent-primary)"
                      fillOpacity={0.6}
                    />
                    <Tooltip 
                      contentStyle={{ background: '#1a1a1a', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <h3>Weekly Progress</h3>
                <ResponsiveContainer width="100%" height={320}>
                  <AreaChart data={lineData}>
                    <defs>
                      <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis 
                      dataKey="week" 
                      tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} 
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      hide
                      domain={[0, 100]}
                    />
                    <Tooltip 
                      contentStyle={{ background: '#1a1a1a', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="avg" 
                      stroke="var(--accent-primary)" 
                      fillOpacity={1} 
                      fill="url(#colorAvg)" 
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="feedback-section">
              <h3>Recent Feedback & Insights</h3>
              <div className="timeline">
                {allFeedback.length > 0 ? allFeedback.slice(0, 10).map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="week-bubble">
                      W{item.week}
                    </div>
                    <div className="feedback-content">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <CategoryIcon category={item.category} />
                        <h4 style={{ margin: 0 }}>{item.category}</h4>
                      </div>
                      <p>{item.content}</p>
                    </div>
                  </div>
                )) : (
                  <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No feedback recorded for this period.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
            Select a student to view their dashboard
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
