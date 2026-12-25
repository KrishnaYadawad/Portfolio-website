
const Contact = () => {
  return (
    <div className="mt-8 flex flex-1 w-full items-center justify-center px-4 sm:mt-12 lg:mt-[100px] lg:h-[400px]">
      <div className="flex h-fit w-full max-w-[400px] flex-col gap-5 rounded-[15px] bg-[var(--surface-background)] p-5 text-[var(--text-primary)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:p-[30px]">
        <h1 style={{ textAlign: "center", fontSize:'30px'}}>Enter your message</h1>
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            placeholder="Enter name"
            required={true}
            className="border-2 border-[var(--border-color)] bg-[var(--surface-muted)] px-2.5 py-1 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
        </div>
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="designation">Enter your role:</label>
          <input
            type="text"
            placeholder="Ex: SDE-1"
            className="border-2 border-[var(--border-color)] bg-[var(--surface-muted)] px-2.5 py-1 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
        </div>
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            placeholder="yourname@gmail.com"
            className="border-2 border-[var(--border-color)] bg-[var(--surface-muted)] px-2.5 py-1 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
        </div>
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="desc">Enter Your Message:</label>
          <textarea
            type="text"
            placeholder="Enter Message..."
            rows={5}
            className="border-2 border-[var(--border-color)] bg-[var(--surface-muted)] px-2.5 py-1 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />
        </div>
        <div className="text-center">
          <button className="w-fit rounded-[5px] border-0 px-3 hover:bg-gray-300 hover:cursor-pointer duration-200 py-0.75 text-center text-5 border-2 hover:text-black">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contact
