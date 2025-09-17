import logo from './logo.svg';
import './App.css';
import Booklist from './Booklist';
import Booklist2 from './Booklist2';
import Booklist3 from './Booklist3';
import UseStateData from './UseState/UseStateData';
import UseStateData01 from './UseState/UseStateData01';
import UseStateDataCounter from './UseState/UseStateDataCounter';
import UseStateArrayOfObject from './UseState/UseStateArrayOfObject';
import UseEffect01 from './UseEffect/UseEffect01';
import UseEffectGithubUsers from './UseEffect/UseEffectGithubUsers';
import ControlledInputForm from './Forms/ControlledInputForm';
import MultipleInputForm from './Forms/MultipleInputForm';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Routing/Home';
import About from './Routing/About';
import Main from './Routing/Main';
import Product from './Routing/Product';
import SingleProduct from './Routing/SingleProduct';
import Login from './Routing/Login';
import Dashboard from './Routing/Dashboard';
import { useState } from 'react';
import ProtectedRoute from './Routing/ProtectedRoute';
import ContextBook from './PropDrilling/ContextBook';
import ReducerCounter from './Reducer/ReducerCounter';
import UseRefHook from './UseRefHook/UseRefHook';
import Hero from './Hero';
import ErrorBoundary from './ErrorBoundary';
// import PropDrilling from './PropDrilling/PropDrilling';

function App() {
  // var[user,setUser]=useState({fname:"",email:""});
  return (
    <div className="App">
      {/* <BrowserRouter>
      <Routes> */}
      {/* <Route path='/' element={<h1>This is Home Component</h1>}></Route>
        <Route path='/main' element={<h1>This is main Component</h1>}></Route>
        <Route path='/about' element={<h1>This is about Component</h1>}></Route> */}


      {/* <Route path='/' element={<Home></Home>}></Route>
        <Route path='/main' element={<Main></Main>}></Route>
        <Route path='/about' element={<About></About>}></Route> */}

      {/* <Route path='/' element={<Main/>}>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/products' element={<Product/>}/>
          <Route path='/product/:productId' element={<SingleProduct/>}/>
           <Route path='/login' element={<Login setUser={setUser}/>}/> */}
      {/* <Route path='/dashboard' element={<Dashboard user={user}/>}/> */}
      {/* <Route path='/dashboard' element={<ProtectedRoute user={user}><Dashboard user={user}/></ProtectedRoute>}/>
        </Route>
      </Routes>
      </BrowserRouter> */}
      {/* <h1>Hello, World!</h1>
      <h3>Welcome to my first React app!</h3>
      <Greet/>
      <Greeting/>
      <Booklist/>
      <Booklist2/>
      <Booklist3/>
      <UseStateData></UseStateData>
      <UseStateData01></UseStateData01>
      <UseStateDataCounter/>
      <UseStateArrayOfObject/>
      <UseEffect01/> */}
      {/* <Greet></Greet> */}
      {/* This is Greet function (Greet Component) calling statement */}
      {/* <UseEffectGithubUsers/>
      <ControlledInputForm/>
      <MultipleInputForm/> */}
      {/* <PropDrilling></PropDrilling> */}
      {/* <ContextBook/> */}
      {/* <ReducerCounter/> */}
      {/* <UseRefHook/> */}
      {/* <Hero heroname="Superman"/> */}
      {/* <Hero heroname="Joker"/> */}
      <ErrorBoundary><Hero heroname="Joker"/></ErrorBoundary>
    </div>
  );
}

export default App;

var Greet = () => {
  return (
    // Parent Element JSX <div>...</div> or <>...</> or <section>...</section> or <main>...</main> or <article>...</article> or <footer>...</footer> used to called any other div function.
    <div className='myclass'>
      <h1 style={{ color: 'white', textAlign: 'center' }}>Hello, World!</h1>
      <h3 style={{ color: 'white', textAlign: 'center' }}>Arrow Function Component</h3>
    </div>
  )
}

var Greeting = function () {
  return (
    <div className='class'>
      <h3 style={{ color: 'black', textAlign: 'center' }}>Anonymous function Component</h3>
    </div>
  )
}
