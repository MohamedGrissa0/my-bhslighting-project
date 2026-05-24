"use client";

import Sidebar from "./Components/Sidebar";
import Main from "./Components/Main";
import { useMyContext } from "./Components/MyContext";
import Navbar from "./Components/Navbar";

export default function Home() {
  const { Open } = useMyContext();

  return (
    <div>
      
              <Main />

    </div>
  );
}
