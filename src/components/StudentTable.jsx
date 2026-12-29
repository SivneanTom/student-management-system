import React from 'react'
import students from '../data/students'

function StudentTable({students , onDeleteStudent}) {
  return (
    <table className='student-table'>
      <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Department</th>
        </tr>
      </thead>

        {/* map() គឺជា JavaScript Method 
        ដែលប្រើសម្រាប់ Loop លើ Array និងបង្កើត Element 
        ថ្មីសម្រាប់ធាតុនីមួយៗ។ */}
      <tbody>
        {students.map((student)=>(
            <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.gender}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>

                <td>
                  <button className='delete-btn' onClick={()=>onDeleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
            </tr>
        ))}
      </tbody>
    </table>
  )
}

export default StudentTable
