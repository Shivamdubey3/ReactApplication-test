import React, { useState } from 'react'
import bookinfo from '../bookinfo'


const PropDrilling = () => {

    var [books,setBooks]=useState(bookinfo);
    console.log(books);

        var removeBook=(id)=>{
        var remaingBooks=books.filter((book)=>{
            return book.id!==id;
        })
        setBooks(remaingBooks);
    }
    
  return (
    <div>
      <List books={books} removeBook={removeBook}/>
    </div>
  )
}

export default PropDrilling

const List=({books,removeBook})=>{
    return(
        <>
        {books.map((book)=>{
            return(
                <SingleBooks book={book} removeBook={removeBook}/>   
            )
        })}
        </>
    )
}
const SingleBooks=({book,removeBook})=>{
    return(
        <>
        <h2>{book.id}</h2>
        <h2>{book.title}</h2>
        <img src={book.imgpath} alt='not found' width="100px"/>
        <h2>{book.author}</h2>
        <button onClick={()=>{removeBook(book.id)}}>Remove Book</button>
        </>
    )
}