
import { Outlet } from 'react-router-dom'
import './App.css'
import ThemeController from './components/ThemeController'
function App() {
  return (
    <>
      <ThemeController>
        <Outlet />
      </ThemeController>
    </>
  )
}

export default App
