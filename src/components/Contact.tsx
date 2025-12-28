const Contact = () => {
  return (
    <div className="flex flex-col items-center justify-center m-4 p-40 border border-gray-300 rounded-lg">
      <h1 className="font-bold mb-10">Contact Us at: 123-456-7890</h1>
      <form>
        <input
          type="text"
          className="border border-black p-2 m-2"
          placeholder="name"
        />
        <input
          type="email"
          className="border border-black p-2 m-2"
          placeholder=" email"
        />
        <button className="border border-black p-2 m-2 bg-blue-500 text-white rounded-lg cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
