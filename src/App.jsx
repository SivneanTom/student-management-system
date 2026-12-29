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
      id: students.length+1,
    };

    setStudents([...students,studentWithId]);
  }
// ===============
  return (
    <>
    <Navbar/>

    <div className='main-layout'>
      <Sidebar/>
      <main className='content'>
          {/* <Dashboard/> */}
          <Routes>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/students' element={<StudentList students={students}/>}/>
            <Route path='/students/add' element={<AddStudent onAddStudent={handleAddStudent}/>}/>
          </Routes>
     </main>
    </div>
    </>
  )
}

export default App
