import { Outlet } from "react-router-dom";
import PublicNavbar from "../../components/Navbar/PublicNavbar.jsx";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
      <PublicNavbar />
      <div className="flex-1 w-full">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
