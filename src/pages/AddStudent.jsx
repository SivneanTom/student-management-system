import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function AddStudent({onAddStudent}) {

  const [name,setName] = useState("");
  const [gender,setGender]= useState("");
  const [email,setEmail] = useState("");
  const [department,setDepartment] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      name : name,
      gender : gender,
      email : email,
      department : department,
    };

    onAddStudent(newStudent);
    navigate("/students"); 
    // useNavigate គឺជា React Router Hook ដែលប្រើសម្រាប់ Navigate ទៅ Page ផ្សេងៗតាម Function។
  }
  return (
    <div>
      <h1>Add Student</h1>
      <p>Here we will create a form to add student.</p>

      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <label>Student Name</label>
          <input type="text" value={name} placeholder='Enter name' onChange={(e)=> setName(e.target.value)} />
        </div>

        <div className='form-group'>
          <label>Email</label>
          <input type="email" value={email} placeholder='Enter email' onChange={(e)=> setEmail(e.target.value)} />
        </div>
        <div className='form-group'>
          <label>Gender</label>
         <select value={gender} onChange={(e)=>setGender(e.target.value)} required>
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
         </select>
        </div>
        <div className='form-group'>
          <label>Department</label>
          <select value={department} onChange={(e)=>setDepartment(e.target.value)} required>
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="DS">DS</option>
              <option value="Business">Business</option>
              <option value="Design">Design</option>
              <option value="ITE">Design</option>
              <option value="LOW">Design</option>
          </select>
        </div>
        
        <button type='Submit'>
          Add Student
        </button>
      </form>
    </div>
  )
}

export default AddStudent
