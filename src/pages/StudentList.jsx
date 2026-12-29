import React from 'react'
import StudentTable from '../components/StudentTable'

function StudentList({students}) {
  return (
    <div className='student-list'>
      <h3>Student lists</h3>
      <p>Manage all students here.</p>
      {/* Connect StudentTable to StudentList */}
      <StudentTable students={students}/>
    </div>
  )
}

export default StudentList;