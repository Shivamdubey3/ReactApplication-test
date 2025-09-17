import React from 'react'
import myimg from "./Image/Banner-2.jpg";
var title="Book List";
var imgpath="Image/Banner-2.jpg";
var author="John Doe";
var sampleobj={uname:"Vijay", age:21};
var samplearr=[{uname:"Chinmay", age:21},{uname:"Anuj", age:22}];
const Booklist = () => {
  return (
    <div>
      <h1>Hello,Booklist Component</h1>
      <Book/>
      <Book1/>
    </div>
  )
}

export default Booklist

const Book= () => {
  return (
    <div>
      <h2>Ideas and Opinions</h2>
      <img src="https://m.media-amazon.com/images/I/71NJ8ryHzrL._SL1500_.jpg" alt="book" width={200}/>
      <h5>by John Doe</h5>
    </div>
  )
}

const Book1=()=>{
  return(
    <div>
      <h2>{title}</h2>
      <img src={myimg} alt="Not found" width="170px"/>
      <h5>by {author}</h5>
      <h5>{50+50}</h5>
      <h3>{sampleobj.uname}---{sampleobj.age}</h3>
      <h4>{samplearr[0].uname}---{samplearr[0].age}</h4>
      <h4>{samplearr[1].uname}---{samplearr[1].age}</h4>
    </div>
  )
}