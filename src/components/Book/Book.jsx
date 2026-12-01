import { Link } from "react-router";


const Book = ({book}) => {
  const {bookName ,image , author , rating ,category , tags, bookId , totalPages }= book;
  return (
    <Link to = {`/books/${bookId}`}>
          <div className="card  p-4   outline outline-gray-200">
  <figure className="bg-gray-200 p-5 rounded-md">
    <img
      className="h-56 rounded-md"
      src={image}
      alt={bookName} />
  </figure>
  <div className="card-body">
    <div className="flex gap-4">
    {
      tags.map((tag , idx) => <button key={idx} className="rounded-3xl px-4 text-[#23be0a] workSans-font py-2 bg-[#f4fcf3]">{tag}</button>)
    }
   
    </div>
    <h2 className="card-title">
      {bookName}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p className="workSans-font">By : {author}</p>
     <div className="border-t border-dashed"></div>
    <div className="card-actions justify-between workSans-font">
      <div className="badge badge-outline">{category}</div>
      <div className="flex justify-center items-center gap-2 ">{rating}
        <div className="rating">
  <input type="radio" name="rating-1" className="mask mask-star" aria-label="1 star" />
  </div>
  <p>{`Pages : ${totalPages}`}</p>
      </div>
    </div>
  </div>
</div>
    </Link>
  );
};

export default Book;