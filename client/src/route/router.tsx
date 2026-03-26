import { createBrowserRouter } from 'react-router-dom'
import About from '../pages/About'
import Layout from '@/components/Layout'
import Resume from '@/pages/Resume'
import Portfolio from '@/pages/Portfolio'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <About />,
      },
      {
        path: 'resume',
        element: <Resume />,
      },
      {
        path: 'portfolio',
        element: <Portfolio />,
      },
    ],
  },
])


export default router