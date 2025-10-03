function App() {

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-slate-500">
      {/* start container */}
    <div className="flex flex-col w-lg">
      {/* start first row */}
      <div className="flex bg-yellow-900 justify-between  rounded-r-full">
        {/* start col 1  */}
        <div className="p"></div>
        <div className="text-xl mb-2 ">
          <p className="text-4xl mb-1">Daniel Roberts</p>
          <p className="my-5">Actor/ Videographer</p>
          <p>Darvertise2019@gmail.com</p>
          <p>1(246)824-8123</p>
        </div>
        {/* end col 1 */}
        {/* start col 2 */}
        <div className="w-48">
          <img className="rounded-full transition animate-bounce" src="daniel roberts.jpg " alt="" />
        </div>
        {/* end col 2 */}
      </div>
      {/* end first row */}

      {/* start row 2  */}

      <div className=" flex justify-around bg-yellow-800 mt-5 p-4 transition animate-pulse">  
        <i className="fa-brands fa-facebook text-5xl"></i>
        <i className="fa-brands fa-instagram text-5xl"></i>
        <i className="fa-brands fa-youtube text-5xl"></i>
        <i className="fa-brands fa-tiktok text-5xl"></i>
        <i className="fa-brands fa-linkedin text-5xl"></i>
        <i className="fa-brands fa-discord text-5xl"></i>
      </div>
      {/* end row 2 */}
    </div>
    {/* end container  */}
    </div>
  )
}

export default App
