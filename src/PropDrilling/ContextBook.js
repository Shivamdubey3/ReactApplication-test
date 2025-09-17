import React from 'react'
import bookinfo from '../bookinfo';
import { useContext } from 'react';
import { createContext } from 'react';
import { useState } from 'react';

var BookContainer= createContext();
const ContextBook = () => {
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
      <BookContainer.Provider value={{removeBook,books}}>
        <List/>
      </BookContainer.Provider>
    </div>
  )
}

export default ContextBook

const List=({books})=>{
    var {books}=useContext(BookContainer)
    return(
        <>
        {books.map((book)=>{
            return(
                <SingleBooks book={book}/>   
            )
        })}
        </>
    )
}
const SingleBooks=({book})=>{
     var {removeBook}=useContext(BookContainer)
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
