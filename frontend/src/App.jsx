import React from 'react'
import { Toaster } from "react-hot-toast"
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Courses from './pages/Courses'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Admin/Dashboard'
import AddCourse from './pages/Admin/AddCourse'
import EditCourse from './pages/Admin/EditCourse'
import Enrollments from './pages/Admin/Enrollments'
import ProtectedRoute from './components/ProtectedRoute'
import MyCourses from './pages/MyCourses'
import CourseDetails from './pages/CourseDetails'
import Students from './pages/Admin/Students'
import ManageCourses from './pages/Admin/ManageCourses'

const App = () => {
  return (
    <div>
      <Toaster position='top-right' />
      <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signUp' element={<SignUp/>}/>
        <Route path='/mycourses' element={<ProtectedRoute><MyCourses/></ProtectedRoute>}/>
        <Route path="course/:id" element={<CourseDetails />} />
       
        <Route path='/admin/dashboard' element={<ProtectedRoute role="admin"><Dashboard/></ProtectedRoute>}/>
        <Route path='/admin/courses' element={<ProtectedRoute role="admin"><ManageCourses/></ProtectedRoute>}/>
        
        <Route path='/admin/students' element={<ProtectedRoute role="admin"><Students/></ProtectedRoute>}/>
        <Route path='/admin/enrollments' element={<ProtectedRoute role="admin"><Enrollments/></ProtectedRoute>}/>
        
        <Route path='/admin/addCourse' element={<ProtectedRoute role="admin"><AddCourse/></ProtectedRoute>}/>
        <Route path='/admin/editCourse/:id' element={<ProtectedRoute role="admin"><EditCourse/></ProtectedRoute>}/>
        <Route path='/admin/enrollments' element={<ProtectedRoute role="admin"><Enrollments/></ProtectedRoute>}/>
      </Routes>
    </div>
  )
}

export default App
