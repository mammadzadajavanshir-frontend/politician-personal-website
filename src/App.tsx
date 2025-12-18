import { RouterProvider } from 'react-router'
import { router } from './router'
import "./i18n"; // 👈 VACİB


const App = () => {
  return (
    <div>

      <RouterProvider router={router} />
    </div>
  )
}

export default App