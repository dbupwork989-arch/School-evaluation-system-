
import React, { useState } from 'react'
import {
  LayoutDashboard, School, Users, BookOpen,
  ClipboardList, FileText, Settings, LogOut,
  Menu, X, GraduationCap, Bell, Search,
  ChevronRight, CalendarDays
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'विद्यालय व्यवस्थापन', icon: School },
  { name: 'विद्यार्थी व्यवस्थापन', icon: Users },
  { name: 'कक्षा तथा विषय', icon: BookOpen },
  { name: 'परीक्षा तथा मूल्याङ्कन', icon: ClipboardList },
  { name: 'नतिजा तथा रिपोर्ट कार्ड', icon: FileText },
  { name: 'Settings', icon: Settings },
]

export default function App() {
  const [active, setActive] = useState('Dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={27}/></div>
          <div>
            <h2>EduResult</h2>
            <span>School Evaluation System</span>
          </div>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X/>
          </button>
        </div>

        <div className="menu-label">MAIN MENU</div>
        <nav>
          {menuItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? 'active' : ''}`}
                onClick={() => {
                  setActive(item.name)
                  setMenuOpen(false)
                }}
              >
                <Icon size={19}/>
                <span>{item.name}</span>
                <ChevronRight size={15} className="nav-arrow"/>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="plan-box">
            <GraduationCap size={25}/>
            <strong>EduResult Software</strong>
            <span>Multi-School Platform</span>
          </div>
          <div className="user-profile">
            <div className="avatar">A</div>
            <div><strong>Administrator</strong><small>Software Owner</small></div>
            <LogOut size={18}/>
          </div>
        </div>
      </aside>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}/>}

      <main className="main">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMenuOpen(true)}>
            <Menu/>
          </button>
          <div className="search">
            <Search size={18}/>
            <input placeholder="Search anything..."/>
          </div>
          <div className="top-actions">
            <button className="icon-button"><Bell size={20}/></button>
            <div className="top-user">
              <div className="avatar">A</div>
              <div><strong>Admin</strong><small>Owner Account</small></div>
            </div>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <span className="eyebrow">SCHOOL MANAGEMENT PLATFORM</span>
              <h1>{active === 'Dashboard' ? 'Welcome to EduResult' : active}</h1>
              <p>विद्यार्थी मूल्याङ्कन तथा विद्यालय व्यवस्थापन प्रणाली</p>
            </div>
            <div className="date-chip">
              <CalendarDays size={18}/> Academic Management
            </div>
          </div>

          {active === 'Dashboard' ? (
            <>
              <div className="section-heading">
                <div><h2>Overview</h2><p>तपाईंको सफ्टवेयरको संक्षिप्त विवरण</p></div>
              </div>

              <div className="stats-grid">
                <div className="stat-card blue">
                  <div className="stat-icon"><School/></div>
                  <span>कुल विद्यालय</span>
                  <strong>०</strong>
                  <small>दर्ता भएका विद्यालय</small>
                </div>
                <div className="stat-card green">
                  <div className="stat-icon"><Users/></div>
                  <span>कुल विद्यार्थी</span>
                  <strong>०</strong>
                  <small>दर्ता भएका विद्यार्थी</small>
                </div>
                <div className="stat-card purple">
                  <div className="stat-icon"><BookOpen/></div>
                  <span>कुल कक्षाहरू</span>
                  <strong>०</strong>
                  <small>व्यवस्थित कक्षाहरू</small>
                </div>
                <div className="stat-card orange">
                  <div className="stat-icon"><ClipboardList/></div>
                  <span>परीक्षाहरू</span>
                  <strong>०</strong>
                  <small>सञ्चालित परीक्षाहरू</small>
                </div>
              </div>

              <div className="bottom-grid">
                <div className="panel">
                  <h3>Quick Actions</h3>
                  <p>छिटो काम सुरु गर्न यहाँबाट छान्नुहोस्।</p>
                  <div className="quick-actions">
                    <button onClick={() => setActive('विद्यालय व्यवस्थापन')}>
                      <School/> विद्यालय थप्नुहोस्
                    </button>
                    <button onClick={() => setActive('विद्यार्थी व्यवस्थापन')}>
                      <Users/> विद्यार्थी थप्नुहोस्
                    </button>
                    <button onClick={() => setActive('परीक्षा तथा मूल्याङ्कन')}>
                      <ClipboardList/> परीक्षा तयार गर्नुहोस्
                    </button>
                    <button onClick={() => setActive('नतिजा तथा रिपोर्ट कार्ड')}>
                      <FileText/> रिपोर्ट कार्ड
                    </button>
                  </div>
                </div>
                <div className="panel notice">
                  <div className="notice-icon"><GraduationCap/></div>
                  <h3>EduResult मा स्वागत छ!</h3>
                  <p>एउटै प्रणालीबाट धेरै विद्यालयको विद्यार्थी मूल्याङ्कन, परीक्षा र नतिजा व्यवस्थापन गर्न सकिनेछ।</p>
                  <span>Multi-School Management System</span>
                </div>
              </div>
            </>
          ) : (
            <div className="panel coming">
              <GraduationCap size={42}/>
              <h2>{active}</h2>
              <p>यो सुविधा निर्माणको क्रममा छ। अर्को चरणमा यसलाई काम गर्ने बनाउनेछौँ।</p>
            </div>
          )}
          <footer>© 2026 EduResult · School Evaluation System</footer>
        </section>
      </main>
    </div>
  )
}
