export default function Header() {
  return (
    <>
      <header className="flex justify-between items-center px-12 py-6 bg-white">
        <div className="text-5xl cursor-pointer">
          ☰
        </div>

        <img
          src="/logo.png"
          alt="BookMyDoctor"
          className="w-72"
        />
      </header>

      <div className="bg-blue-900 text-white flex justify-between px-12 py-6 text-2xl font-bold">
        <h1>Admin Dashboard</h1>

        <h1>Admin</h1>
      </div>
    </>
  );
}