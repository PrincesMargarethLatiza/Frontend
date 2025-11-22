const Header = ({name}) => {
  
  return (
    <>
     <header className="header-style"> 
        <nav>
            <ul className="list-none inline-flex p-5 font-medium w-full absolute">
                <li className="px-5 list-style ">Home</li>
                <li className="px-5 list-style ">About</li>
                <li className="px-5 list-style ">Contact</li>
            </ul>
        </nav>
        <div>
            <h1 className=" name">{name} </h1>
        </div>
     </header>
    </>
  )
}

export default Header