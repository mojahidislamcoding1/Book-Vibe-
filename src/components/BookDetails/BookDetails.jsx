import { useLoaderData, useParams } from "react-router";
import { addStoredList } from "../Utility/addToDB";
import { addToStoredList } from "../Utility/WhisList";

const BookDetails = () => {
   const {bookId} = useParams();
   const id = parseInt(bookId);
   const data =  useLoaderData();

   const book = data.find(book => book.bookId === id);
   console.log(book);

   const handleRead = (id) => {
    addStoredList(id)
    console.log("Read this book")
   }

const handleWhisList = (id) => {
  addToStoredList(id);
}

  
  return (
      <div className="hero  mb-10">
  <div className="hero-content flex-col lg:flex-row  gap-11">
    <img
      alt={book.bookName}
      src={book.image}
      className=" rounded-lg w-96 min-h-screen  bg-[#f3f3f3] p-16"
    />
    <div>
      <h1 className="text-5xl font-bold font-family">{book.bookName}</h1>
      <p className="workSans-font py-3">By : {book.author}</p>
      <div className="border border-gray-300"></div>
      <p className="font-semibold py-2">{book.category}</p>
       <div className="border border-gray-300"></div>
      <p className="py-4">
       <strong>Review : </strong>
       <span>{book.review}</span>
      </p>
      <p className=" flex gap-4 items-center "><strong className="mr-2">Tag :</strong> {book.tags.map((tag , idx) => <button key={idx} className="rounded-3xl px-4 text-[#23be0a] workSans-font py-2 bg-[#f4fcf3]">#{tag}</button>)} </p>

       <div className="border border-gray-300 my-4"></div>

<div className="flex gap-16 items-center ">
  <div className="text-gray-500 space-y-2">
      <p>Number of Pages :</p>
      <p>Publisher : </p>
      <p>Year of Publishing : </p>
      <p>Rating : </p>
</div>

<div className="font-bold space-y-2">
    <p>{book.totalPages}</p>
    <p>{book.publisher}</p>
    <p>{book.yearOfPublishing}</p>
    <p>{book.rating}</p>
</div>
</div>
     <div className="flex gap-8 my-4">
       <button onClick={() => handleRead(book.bookId)} className="btn btn-accent btn-outline font-bold">Read</button>
       <button onClick={() => handleWhisList(book.bookId)} className="btn bg-[#50b1c9] text-white ">Whislist</button>
     </div>
    </div>
  </div>
</div>

  );
};

export default BookDetails;