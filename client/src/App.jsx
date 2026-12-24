import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/home'
import Movie from './pages/Movie'
import MovieDetail from './pages/MovieDetail'
import SeatLayout from './pages/SeatLayout'
import MyBooking from './pages/MyBooking'
import Favourite from './pages/Favourite'
import Theatres from './pages/Theatres'
import Releases from './pages/Releases'
import Loading from './component/Loading'
import Layout from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'
import AddShows from './pages/admin/AddShows'
import ListShows from './pages/admin/ListShows'
import ListBookings from './pages/admin/ListBookings'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const isAdminRouter = useLocation().pathname.startsWith('/admin')

  return (
    <div className='min-h-screen flex flex-col justify-between bg-white dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-300'>
      <Toaster position='top-center' />
      {!isAdminRouter && <Navbar />}
      <div className='flex-1'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/movie' element={<Movie />} />
          <Route path='/movies' element={<Movie />} />
          <Route path='/movie/:id' element={<MovieDetail />} />
          <Route path='/movies/:id' element={<MovieDetail />} />
          <Route path='/movie/:id/:date' element={<SeatLayout />} />
          <Route path='/movies/:id/:date' element={<SeatLayout />} />
          <Route path='/mybooking' element={<MyBooking />} />
          <Route path='/my-bookings' element={<MyBooking />} />
          <Route path='/Favourite' element={<Favourite />} />
          <Route path='/favorite' element={<Favourite />} />
          <Route path='/favorites' element={<Favourite />} />
          <Route path='/theatre' element={<Theatres />} />
          <Route path='/theatres' element={<Theatres />} />
          <Route path='/releases' element={<Releases />} />
          <Route path='/loading/:nextUrl' element={<Loading />} />

          {/* Admin Dashboard Routes */}
          <Route path='/admin' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='add-shows' element={<AddShows />} />
            <Route path='list-shows' element={<ListShows />} />
            <Route path='list-bookings' element={<ListBookings />} />
          </Route>
        </Routes>
      </div>
      {!isAdminRouter && <Footer />}
    </div>
  )
}

export default App
