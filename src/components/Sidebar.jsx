import React from 'react'
import { NavLink } from 'react-router-dom'
// 2
function Sidebar() {
  return (
    // - aside ប្រើសម្រាប់បង្ហាញ Sidebar។
    <aside className='sidebar'>
      <h3>Menu</h3>

      <ul>
        {/* <li>Dashboard</li>
        <li>Student list</li>
        <li>Add Student</li> */}
        <li>
          <NavLink to="/" end> Dashboard </NavLink>
          <NavLink to="/students" end>Student List</NavLink>
          <NavLink to="/students/add" end>Add Student</NavLink>

        </li>
      </ul>
    </aside>
  )
}

export default Sidebar
