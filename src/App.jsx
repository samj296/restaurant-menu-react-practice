import { useState } from "react";
import "./App.css"
const mainCourse = [
  {
    id: 1,
    name: "Chicken Shawai",
    category: "Main Course",
    price: "$20/-"
  },
  {
    id: 2,
    name: "Alfam Chicken",
    category: "Main Course",
    price: "$25/-"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    category: "Main Course",
    price: "$28/-"
  }
];

const drinks = [
  {
    id: 1,
    name: "Chai",
    category: "Hot Drinks",
    price: "$5/-"
  },
  {
    id: 2,
    name: "Coffee",
    category: "Hot Drinks",
    price: "$1.80/-"
  },
  {
    id: 3,
    name: "Lemon Tea",
    category: "Cold Drinks",
    price: "$2/-"
  },
  {
    id: 4,
    name: "Coca Cola",
    category: "Cold Drink",
    price: "$2/-"
  },
  {
    id: 5,
    name: "Pepsi",
    price: "$2/-"
  },
  {
    id: 6,
    name: "Iced Tea",
    price: "$2.25/-"
  }
];

function DisplayFoodItem(props){
  const [hidePrice, hideFunction] = useState(false);
  const [notes, addNotes] = useState("")
  return (
    <div className="food">
      <h2 className="food">{props.name}</h2>
      <p>Category → {props.category}</p>
      <p>{hidePrice && props.price}</p>

      <div>
        
        <button className = "btn" onClick = {() => hideFunction(!hidePrice)}>
          {hidePrice?  "Hide Price":"Show Price" }
        </button>
      </div>
      <div>
        <input
        className = "input"
        type = "text"
        value = {notes}
        placeholder="Rating and Feedback"
        onChange={(e) => addNotes(e.target.value)}
        />
        <button className= "btn">Add Rating</button>
      </div>
    </div>
  )
};

function App(){
  return(
    <div>
      <h1 className = "header">Sam's Restaurant</h1>
      <h2 className = "header-2">Menu</h2>
      <h3 className = "header-2">Main Course</h3>
      {mainCourse.map((main) => (
        <DisplayFoodItem
        key = {main.id}
        name = {main.name}
        category = {main.category}
        price = {main.price}
        />
      ))}

      <h3 className = "header-2">Drinks</h3>

      {drinks.map((item) =>(
        <DisplayFoodItem
        key = {item.id}
        name = {item.name}
        category = {item.category}
        price = {item.price}
        />
      ))}


    </div>
  );
};

export default App;