const Signin = () => {
  return (
    <div className="min-h-screen bg-blue-500 flex justify-center items-center">
      <form className="bg-blue-950 p-6 rounded-lg shadow-lg flex flex-col gap-4 w-80 h-56">
        <input type="email" placeholder="Email" className="border p-2 rounded bg-blue-500 placeholder:text-gray-950"/>
        <input type="password" placeholder="Password" className="border p-2 rounded bg-blue-500 placeholder:text-gray-950"/>
        <button className="bg-green-500 text-white py-2 rounded">
          Sign In
        </button>
      </form>
    </div>
  );
}
export default Signin;