import Navbar from "./components/Navbar";
import Newsitem from "./components/Newsitem";
import Newsboard from "./components/Newsboard";
import { useState } from "react";

const App = () => {

     const[category,setCategory] = useState("general");

  return (
    <div>
      <Navbar setCategory={setCategory} />
      <Newsboard category={category}/>
      <Newsitem />
    </div>
  );
};

export default App;
