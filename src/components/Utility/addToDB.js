const getStoredList = () => {
  const storedListStr = localStorage.getItem('read-list');
  if(storedListStr){
    const storedList =JSON.parse(storedListStr);
    return storedList;
  }
  else{
    return [];
  }
}

const addStoredList = (id) => {
  const storedList = getStoredList();
  if(storedList.includes(id)){
    alert("Already Exist this item");
  }
  else{
    storedList.push(id);
    const storeListstr =  JSON.stringify(storedList);
    localStorage.setItem('read-list' , storeListstr)  
  }
}

export { addStoredList  , getStoredList};