import { useState } from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from './Components/Navbar'
import { Home } from './Pages/Home'
import { Footer } from './Components/Footer'
import { AllRoom } from './Pages/AllRoom'
import { RoomDetails } from './Components/RoomDetails'
import { MyBookings } from './Pages/MyBookings'
import { Layout } from './Pages/HotelOwner/Layout'
import { Dashboard } from './Pages/HotelOwner/Dashboard'
import { AddRoom } from './Pages/HotelOwner/AddRoom'
import { ListRoom } from './Pages/HotelOwner/ListRoom'





function App() {
  const [count, setCount] = useState(0)

  const isOwnerPath = useLocation().pathname.includes('owner')

  return (
    <>
      <div>
        {!isOwnerPath && <Navbar />}
        <div className='min-h-[70vh]'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/rooms' element={<AllRoom />} />
            <Route path='/rooms/:id' element={<RoomDetails />} />
            <Route path='/my-bookings' element={<MyBookings />} />
            <Route path='/owner' element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path='add-room' element={<AddRoom />} />
              <Route path='list-room' element={<ListRoom />} />

            </Route>


          </Routes>
        </div>
        <Footer />

      </div>

    </>
  )
}

export default App
