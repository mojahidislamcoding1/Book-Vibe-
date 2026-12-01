const getStoredList = () => {
  const storedListStr = localStorage.getItem('WhisList');
  if(storedListStr){
    const storedList = JSON.parse(storedListStr);
    return storedList;
  }
  else{
    return [];
  }
}

const addToStoredList  = (id) => {
  const storedList = getStoredList();
  if(storedList.includes(id)){
    alert("Already WhisList Item");
  }
  else{
    storedList.push(id);
    const storedListStr = JSON.stringify(storedList);
    localStorage.setItem('WhisList' , storedListStr)
  }
}

export { addToStoredList ,getStoredList }
