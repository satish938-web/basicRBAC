import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import ProtectedRoute from './components/ProtectedRoute'


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={
        <Register/>
        }/>
      <Route path='/admin' element={<ProtectedRoute allowedRole="admin">
           <AdminDashboard/>
        </ProtectedRoute>}/>
      <Route path='/user' element={
       <ProtectedRoute allowedRole="user">
         <UserDashboard/>
       </ProtectedRoute>
        }/>
    </Routes>
    </BrowserRouter>
  )
}

export default App