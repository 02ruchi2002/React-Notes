import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import BlogDetailPage from './Pages/BlogDetailPage'
import CreateBlogPage from './Pages/CreateBlogPage'
import NotFoundPage from './Pages/NotFoundPage'
import { BlogList } from './Const'
import { createContext, useState } from 'react'
import Dashboard from './Pages/Dashboard'
import UserProfile from './Pages/UserProfile'
import Users from './Pages/Users'
import Products from './Pages/Products'

export const BlogContext = createContext()

function App() {
  const Router = [
    {
      path: '/',
      component: <HomePage />
    },
    {
      path: 'blog-detail/:id',
      component: <BlogDetailPage />
    },
     {
      path: 'create-blog',
      component: <CreateBlogPage />
    },
    {
      path: '*',
      component: <NotFoundPage />
    },
     {
      path: 'product',
      component: <Products/>
    },


  ]
  const [blogs, setBlogs] = useState(BlogList)
  return (
    <>
      <BlogContext.Provider value={{ blogs, setBlogs }}>
        <Routes>
          {
            Router.map((item, index) => (
              <Route key={index} path={item.path} element={item.component} />
            ))
          }
          <Route path="dashboard" element={<Dashboard />}>
            <Route path="users" element={<Users/>} />
            <Route path="users/:id" element={<UserProfile/>} />
          </Route>

        </Routes>
      </BlogContext.Provider>

    </>
  )
}

export default App
