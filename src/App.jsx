import React from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from './components/Home'
import Book from './components/Book'
import NotFound from './components/NotFound'
// import { lazy, Suspense } from 'react'

// const Home = lazy(()=> import("./components/Home"))
// const Book = lazy(()=> import("./components/Book"))
// const NotFound = lazy(()=> import("./components/NotFound"))

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<Book/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App