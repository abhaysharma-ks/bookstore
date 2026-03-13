import React from 'react'
import { Link } from 'react-router-dom';

const Card = ({book}) => {
  return (
    <Link to={`/book/${book.id}`} style={{ textDecoration: "none", color: "black" }}>
    <div style={styles.card}>
      <img src={book.image} alt={book.title} style={styles.image} />

      <div style={styles.content}>
        <h3 style={styles.title}>{book.title}</h3>
        <p style={styles.author}>by {book.author}</p>
      </div>
    </div>
    </Link>
  )
}

const styles = {
  card: {
    width: "200px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
    background: "#fff",
    cursor: "pointer" 
  },

  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover"
  },

  content: {
    padding: "10px"
  },

  title: {
    fontSize: "16px",
    margin: "5px 0"
  },

  author: {
    color: "gray",
    fontSize: "14px"
  }
};

export default Card