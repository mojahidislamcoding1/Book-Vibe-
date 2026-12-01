import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { IoIosArrowDown } from "react-icons/io";
import { useEffect, useState } from 'react';
import { getStoredList } from './Utility/addToDB';
import { useLoaderData } from 'react-router';
import Book from './Book/Book';


const ListedBooks = () => {
  const [redaLIst , setReadList] = useState([]);
  const [sort , setSort] = useState('');
  const allBooks = useLoaderData();

  const handleSort = sortType => {
    setSort(sortType);

    if(sortType === "Number of Pages"){
      const sortedReadList = [...redaLIst].sort((a, b)=> a.totalPages - b.totalPages);
      setReadList(sortedReadList);
    };

    if(sortType === "ratings"){
      const sortedRatingList = [...redaLIst].sort((a,b)=> a.rating - b.rating);
      setReadList(sortedRatingList);
    }
  }


  useEffect(()=> {
    const storedList = getStoredList();
    const storedReadLIstInt = storedList.map(id => parseInt(id));

    const readBookList =  allBooks.filter(book => storedReadLIstInt.includes(book.bookId));

      setReadList(readBookList)

  },[])


  return (
    <div>
  <div className='flex flex-col items-center justify-center'>
        <h2 className="text-2xl text-center bg-gray-200 p-6 rounded-md my-4 w-full">Books</h2>

       <div className="dropdown">
  <div tabIndex={0} role="button" className="btn m-1 text-white bg-[#23be0a]">{sort ? `Sort by : ${sort}` : 'Sort by' } <IoIosArrowDown /></div>
  <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={() => handleSort("ratings")}><a>ratings</a></li>
    <li onClick={() => handleSort("Number of Pages")}><a>Number of pages</a></li>
  </ul>
</div>
  </div>
       <Tabs>
    <TabList>
      <Tab>Read Books</Tab>
      <Tab>Wishlist Books</Tab>
    </TabList>

    <TabPanel>
      <h2 className='my-8 text-2xl font-bold'>Books I read {redaLIst.length}</h2>
 
 <div className='grid grid-cols-3 gap-6'>
       {
        redaLIst.map(book => <Book key={book.bookId} book={book}></Book>)
      }
 </div>
    </TabPanel>
    <TabPanel>
      <h2>WhisList Books here</h2>
    </TabPanel>
  </Tabs>
    </div>
  );
};

export default ListedBooks;