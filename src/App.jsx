import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './pages/Layout'
import Introduction from './components/introduction/Introduction'
import Contact from './components/navbar/Contact'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Introduction /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
])

const App = () => <RouterProvider router={router} />

export default App
