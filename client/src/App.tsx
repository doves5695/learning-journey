import { Outlet } from 'react-router-dom'
// import './App.css'

function App() {

  return (
    <main className='lg:max-w-desktop lg:mx-auto lg:flex lg:justify-center lg:px-4 lg:my-14'>
      <aside className='lg:sticky lg
      :top-14 h-full mb-0 pt-14 mx-auto'>
        aside content
      </aside>
      <Outlet />
    </main>
  )
}

export default App
