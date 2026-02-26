import { BookingCard } from "./Pages/Product"
import { Routes, Route } from 'react-router-dom'
import Layout from './Pages/Layout'
import { StickyNavbar } from "./Components/Navbar"
import Moreinfo from "./Pages/Moreinfo"
import { SimpleRegistrationForm } from "./Pages/Create"
import { Update } from "./Pages/Update"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path="/" element={<BookingCard />} />
          <Route path="more/:id" element={<Moreinfo/>} />
          <Route path="update/:id" element={<Update/>}/>
          <Route path="create" element={<SimpleRegistrationForm/>} />
        </Route>
      </Routes>

    </div>
  )
}

export default App
