import React, { useState } from 'react'
import bookinfo from '../bookinfo';
const UseStateArrayOfObject = () => {
    var [books, setBooks] = useState(bookinfo);
    var deleteAllBooks = () => {
        setBooks([]);
    }
    var addAllBooks=()=>{
        setBooks(bookinfo);
    }
    // var removeBook=(bookid)=>{
    //     var newBookList=books.filter((book)=>book.id!=bookid);
    //     setBooks(newBookList);
    // }
    var removeBook=(id)=>{
        var balanceBook=books.filter((book)=>{
        return book.id!=id
        })
        setBooks(balanceBook);
    }
  return (
    <div>
        {books.length!=0?<button onClick={deleteAllBooks}>Delete All Books</button>:<button onClick={addAllBooks}>Add All Books</button>}
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
            <tr>
                <th>Book ID</th>
                <th>Book Title</th>
                <th>Book Image</th>
                <th>Book Author</th>
                <th>Book Genre</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {books.map((book)=>{
                var{id, title, imgpath, author, gnere}=book;
                return(
                    <tr key={id}>
                        <td>{id}</td>
                        <td>{title}</td>
                        <td><img src={imgpath} alt={title} width={100} height={150}/></td>
                        <td>{author}</td>
                        <td>{gnere}</td>
                        <td><button onClick={() => removeBook(id)}>Remove Book</button></td>
                    </tr>
                )
            })}
        </tbody>
      </table>
    </div>
  )
}

export default UseStateArrayOfObject
