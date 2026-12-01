import { useEffect, useState } from "react";
import Book from "../Book/Book";

const Books = () => {

  const [books , setBooks] = useState([]);

  useEffect(() => 
   {
     fetch('./data/booksData.json')
    .then(res => res.json())
    .then(data => setBooks(data))
   }
    ,[])
   
  return (
    <div>
      <h2 className="text-4xl text-center font-bold mt-14 mb-10">Books: {books.length}</h2>

   <div className="grid md:grid-cols-3 gap-7 grow  ">
       {
        books.map(book => <Book key={book.bookId}  book={book}></Book>)
      }

   </div>
    </div>
  );
};

export default Books;