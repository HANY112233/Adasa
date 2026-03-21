import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import Notfound from './Components/Notfound/Notfound';

const router = createBrowserRouter([
  {path: "" , element: <Layout/> , children : [
    {index : true , element : <Home/>},
    {path : "home" , element : <Home/>},
    {path : "login" , element : <Login/>},
    {path : "register" , element : <Register/>},
    {path : "*" , element : <Notfound/>},
  ]}
])

export default function App() {
  return (
  <>
    <RouterProvider router={router}></RouterProvider>
  </>
  )
}
