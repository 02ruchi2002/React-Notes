
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Counter from './components/Counter'
import Home from './components/Home'
import Todo from './components/Todo/Todo'
import AddTodo from './components/Todo/addTodo'
import EditTodo from './components/Todo/EditTodo'

function App() {
  return (
  <>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='counter' element={<Counter/>}/>
    <Route path='todo' element={<Todo/>}/>
    <Route path='add' element={<AddTodo/>}/>
    <Route path='edit/:id' element={<EditTodo/>}/>
  </Routes>
  </BrowserRouter>

  </>
  )
}

export default App
