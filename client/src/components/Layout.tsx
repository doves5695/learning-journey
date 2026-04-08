import { Outlet, useLocation } from "react-router-dom";
import my_avatar from "../assets/my-avatar.png";
import { ChevronDown } from "lucide-react";
import CardTitle from "./CardTitle";
import NavBar from "./NavBar";

const Layout = () => {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'About Me';
      case '/resume': return 'Resume';
      case '/portfolio': return 'portfolio';
      default: return 'About Me'
    }
  }
  return (
    <main className="mx-3 mt-4 mb-20">
      <aside className="aside mb-4 card">
        <div className="avatar_block relative flex items-center gap-4">
          <figure className="rounded-3xl bg-jet">
            <img className="object-fill" src={my_avatar} alt="" width={80} />
          </figure>
          <div className="text-white">
            <h1 className="mb-2.5">荆 瑞</h1>
            <p className="text-xs bg-onyx py-1 px-3 rounded-lg">
              前端开发工程师
            </p>
          </div>
          <button className="more_info absolute w-10 h-9 -top-[17px] rounded-bl-3xl rounded-tr-3xl -right-[17px] flex items-center justify-center text-white bg-jet">
            <ChevronDown className="" strokeWidth={1} />
          </button>
        </div>
      </aside>
      <NavBar />
      <section className="article card">
        <CardTitle title={getTitle()} />
        <Outlet />
      </section>
    </main>
  );
};

export default Layout;
