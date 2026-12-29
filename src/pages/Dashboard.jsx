import React from 'react'

function Dashboard() {
  return (
    <div className='dashboard'>
        <h3>Dashboard</h3>
        <p>Welcome to student management system</p>

        <div className='dashbord-card'>
            <div className='card'>
                <h3>Total Students</h3>
                <h2>100</h2>
            </div>
            <div className='card'>
                <h3>Total Departments</h3>
                <h2>5</h2>
            </div>
        </div>
    </div>
  )
}

export default Dashboard
