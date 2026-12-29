import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import { Route, Routes, NavLink} from 'react-router-dom'
import StudentList from './pages/StudentList'
import AddStudent from './pages/AddStudent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>

    <div className='main-layout'>
      <Sidebar/>
      <main className='content'>
          {/* <Dashboard/> */}
          <Routes>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/students' element={<StudentList/>}/>
            <Route path='/students/add' element={<AddStudent/>}/>
          </Routes>
     </main>
    </div>
    
    </>
  )
}

export default App
