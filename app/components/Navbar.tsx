export function Navbar() {
  return (
    // <nav className="flex justify-between p-4 border-b">
    //   <h1 className="font-bold">Minki</h1>
    //   <div className="flex gap-4">
    <nav className=" sticky top-0 z-0  flex justify-between  p-4 border-b" >
        <h1 className="font-bold ">Minki</h1>
        <div className="flex gap-4">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
      </div>
    </nav>
  );
}