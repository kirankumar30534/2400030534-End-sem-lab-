import React from "react";

function DashboardPage() {
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      window.location.href = "/login";
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>📊 Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="welcome-message">
          <h2>Welcome Back! 👋</h2>
          <p>You have successfully logged into your student account</p>
        </div>

        <div className="dashboard-content">
          <h3>📚 Features</h3>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h4>Academic Records</h4>
              <p>View marks and performance</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👤</div>
              <h4>Profile</h4>
              <p>Manage personal information</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h4>Courses</h4>
              <p>Enroll in new courses</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h4>Attendance</h4>
              <p>Check class attendance</p>
            </div>
          </div>

          <h3 style={{ marginTop: "35px" }}>⚡ Quick Links</h3>
          <ul className="dashboard-list">
            <li>Semester Results</li>
            <li>Course Materials</li>
            <li>Exam Schedule</li>
            <li>Fee Payment</li>
            <li>Download Admit Card</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
