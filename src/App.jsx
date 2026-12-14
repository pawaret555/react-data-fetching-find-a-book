import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [searchTerm,setSearchTerm] = useState("") //usestate พิมพ์ชื่อหนังสือ
  const [books,setBooks] = useState([]) //usestate รายชื่อหนังสือ

  const searchBooks = async () => {
    const response = await axios.get(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}`
    );
  
    setBooks(response.data.docs || []);
  };
  return ( <div>
  <h1>Book Search</h1>

  <input
    type="text"
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    placeholder="Search books..."
  />

  <button onClick={searchBooks}>
  Search
</button>

<div>
  {books.map((book) => (
    <div key={book.key}>
      <h2>{book.title || "Untitled"}</h2>
      <p>{book.author_name?.join(", ") || "Unknown Author"}</p>
    </div>
  ))}
</div>

</div>
);
}


export default App;
