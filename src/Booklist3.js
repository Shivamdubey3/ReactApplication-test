import React from 'react'


var bookinfo=[{title:"Ideas and Opinions",
    imgpath:"https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg", author:" Albert Einstein", gnere:"Biografi"},
    {
        title:"Savitribai Phule",
        imgpath:"https://m.media-amazon.com/images/I/71Dtgi9VIlL._SY425_.jpg" ,author:"  by G. A. Ugale"
    },
    {
        title:"The World as I See It", imgpath:"https://m.media-amazon.com/images/I/81RViQwXYuL._SY522_.jpg",
       
        author:" Albert Einstein", gnere:"Biografi"

    }
]

const Booklist3 = () => {
  return (
    <div className='booklist2'>
      {bookinfo.map((book)=>{
      var{title, imgpath, author, gnere}=book;
    return(
        <><Book3 key={title} title={title} imgpath={imgpath} author={author} gnere={gnere} />
        {/* Or using spread operator */}
        {/* <Book3 {...book} /> */}
        </>
    )
    })}
    </div>
  )
}

export default Booklist3

var Book3=(props)=>{
    var{title, imgpath, author, gnere}=props;
  return(
    <div className='book2'>
      <h2>{title}</h2>
      <img src={imgpath} alt={title} width={150} height={200}/>
      <p>Author: {author}</p>
      <p>Genre: {gnere}</p>
    </div>
  )
}