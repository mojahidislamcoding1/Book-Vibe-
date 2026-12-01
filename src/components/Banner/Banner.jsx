import bannerImg from '../../assets/books.jpg'

const Banner = () => {
  return (
    <div>
        <div className="hero bg-base-200 min-h-screen rounded-2xl ">
  <div className="hero-content flex-col lg:flex-row-reverse max-w-5xl mx-auto gap-30">
    <img
      alt="Tailwind CSS hero component"
      src={bannerImg}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl leading-18 font-bold mb-8">Books to freshen up your bookshelf!</h1>
    
      <button className="btn bg-[#23be0a] text-white workSans-font">View the List</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Banner;