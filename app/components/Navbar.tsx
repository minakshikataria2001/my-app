
import { useState } from "react";
import {Link, useLocation} from "react-router";

 


export function Navbar() {
  const { pathname } = useLocation();
  const[open , setOpen] = useState(false);

  const color=(path:string)=> pathname === path? "text-pink-500" : "text-black";

  const links = (

    <>
     <Link to="/" className={color("/")}>Home</Link>
      <Link to="/about" className={color("/about")}> About</Link>
       <Link to="/skills" className={color("/skills")}>Skills</Link>
    </>
  );

  return (
    
    // <nav className="flex justify-between p-4 border-b">
    //   <h1 className="font-bold">Minki</h1>
    //   <div className="flex gap-4">
    <nav className=" sticky top-0 z-50 bg-white flex justify-between  p-4 border-b" >
        <Link to="/" className="font-bold ">Minki</Link>
        <div className="flex gap-4 max-[500px]:hidden">{links}</div>
        
        
        <button className="hidden  max-[500px]:block" onClick={() => setOpen(true)}>☰</button>

      {open && (
        <div className=" hideden max-[500px]: fixed top-0 right-0 h-screen w-36 flex flex-col gap-4 p-4 bg-white border-l">
          <button className="self-end" onClick={() => setOpen(false)}>✕</button>
          {links}
        </div>
      )}





    </nav>
  );
}