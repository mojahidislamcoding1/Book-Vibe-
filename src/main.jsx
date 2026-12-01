import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root';
import ErrorPage from './components/ErrorPage';
import Home from './components/Home';
import ListedBooks from './components/ListedBooks';
import DashBoard from './components/DashBoard';
import BookDetails from './components/BookDetails/BookDetails';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement : <ErrorPage></ErrorPage>,
    children:[
     {
      path: "/",
      element : <Home></Home>
     },
     {
      path : "books/:bookId",
      element : <BookDetails></BookDetails>,
      loader : () => fetch('/data/booksData.json')
     },
     {
      path : "listedBooks",
      element : <ListedBooks></ListedBooks>,
      loader : () => fetch('/data/booksData.json')
     },
     {
      path: "dashboard",
      element: <DashBoard></DashBoard>
     }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />,
  </StrictMode>,
)
