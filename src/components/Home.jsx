import React from 'react'
import { useState } from 'react'
import Card from './Card'
import { useEffect } from 'react'

const Home = () => {
  const [books,setBooks]=useState([])

  useEffect(()=>{
    fetch("/book.json")
    .then((res)=>res.json())
    .then((data)=>setBooks(data.books))
    console.log(books)
  },[])
  return (
    <div>
        <h1 style={{textAlign:"center"}}>Book Store</h1>
        <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "20px",
      padding: "20px"
    }}>
          {
            books.map((book)=>(
              <Card key={book.id} book={book}  />              
            ))
          }
        </div>
    </div>
  )
}

export default Home