import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-indigo-600 text-white p-4 fixed top-0 w-full z-10">
      <nav className="flex justify-between items-center max-w-4xl mx-auto">
        <h1 className="text-xl font-bold">GoTrip</h1>
        <ul className="flex gap-4">
          <li><Link to="/login" className="hover:underline">Login</Link></li>
          <li><Link to="/register" className="hover:underline">Registrar</Link></li>
        </ul>
      </nav>
    </header>
  );
}
