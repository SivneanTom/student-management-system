import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import { Route, Routes, NavLink} from 'react-router-dom'
import StudentList from './pages/StudentList'
import AddStudent from './pages/AddStudent'
import initialStudent from "./data/students"

function App() {
  // Connect AddStudent to StudentList
  const [students,setStudents] = useState(initialStudent);

  function handleAddStudent(newStudent){
    const studentWithId = {
      ...newStudent,
      // id: students.length+1,
      id : Math.max(0,...students.map((student) => student.id)) + 1,
    };

    setStudents([...students,studentWithId]);
  }
// Create Delete Function
  
  function handleDeleteStudent(id) {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (isConfirmed) {
      const updatedStudents = students.filter((student) => {
        return student.id !== id;
      });

      setStudents(updatedStudents);
    }
  }

  return (
    <>
    <Navbar/>

    <div className='main-layout'>
      <Sidebar/>
      <main className='content'>
          {/* <Dashboard/> */}
          <Routes>
            <Route path='/' element={<Dashboard/>}/>
            {/* <Route path='/students' element={<StudentList students={students}/>}/> */}
            {/* <Route path='/students/add' element={<AddStudent onAddStudent={handleAddStudent}/>}/>  */}

            <Route path='/students' element={
              <StudentList students={students} onDeleteStudent={handleDeleteStudent}/>
            }/>
            <Route path='/students/add' element={
              <AddStudent students={students} AddStudent={handleAddStudent}/>
            }/>
          </Routes>
     </main>
    </div>
    </>
  )
}

export default App
