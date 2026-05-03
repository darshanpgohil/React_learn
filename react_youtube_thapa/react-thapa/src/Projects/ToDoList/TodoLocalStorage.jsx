const localStorageName = "ReactTodoData";

export const getLocalStorageData = () => {
  const getNameLocalS = localStorage.getItem(localStorageName);

  if (!getNameLocalS || getNameLocalS === "undefined") return [];

//   console.log(getNameLocalS)

  try{
    return JSON.parse(getNameLocalS);
  }
  catch(err)
  {
    console.error(err)
    return []
  }
  
};

export const setLocalStorageData = (task) => {
  // console.log(task)
  return localStorage.setItem(localStorageName, JSON.stringify(task));
};
