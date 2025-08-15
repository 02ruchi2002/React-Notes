import './App.css'
import Form from './pages/Form'
import HomePage from './pages/Home'
import Contact from './pages/contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NoPage from './pages/NoPage'
import UserDataPage from './pages/UserDataPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="form" element={<Form />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NoPage />} />
          <Route path='user-list' element={<UserDataPage />}>
            <Route path='form/:id' element={<Form />} />
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
