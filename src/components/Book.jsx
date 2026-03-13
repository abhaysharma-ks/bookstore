import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

const Book = () => {
  const [book, setBook] = useState({});
  const { id } = useParams();

  useEffect(() => {
    fetch("/book.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.books.find((b) => b.id === Number(id));
        setBook(found);
      });
  }, []);

  return (
   <div>
      <img src={book.image} width="200" />
      <h1>{book.title}</h1>
      <h3>{book.author}</h3>
      <p>Genre: {book.genre}</p>
      <p>Price: ₹{book.price}</p>
      <p>Rating: ⭐ {book.rating}</p>
    </div>
  )
};

export default Book;
