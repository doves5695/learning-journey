import { Outlet, useLocation } from "react-router-dom";
import my_avatar from "../assets/my-avatar.png";
import {
  type LucideIcon,
  CalendarDays,
  ChevronDown,
  Info,
  Mail,
  Phone,
  SquareUserRound,
} from "lucide-react";
import CardTitle from "./CardTitle";
import NavBar from "./NavBar";
import { useState } from "react";
import clsx from "clsx";

interface InfoItem {
  icon: LucideIcon;
  label: string;
  value: string;
  strokeWidth?: number;
}

const infoItems: InfoItem[] = [
  { icon: Mail, label: "EMAIL", value: "790150796@qq.com", strokeWidth: 2 },
  { icon: Phone, label: "PHONE", value: "18049916908", strokeWidth: 2 },
  {
    icon: CalendarDays,
    label: "BIRTHDAY",
    value: "03.29 - 2002",
    strokeWidth: 2,
  },
  { icon: Info, label: "Current Status", value: "Resign", strokeWidth: 2 },
];

const Layout = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "About Me";
      case "/resume":
        return "Resume";
      case "/portfolio":
        return "portfolio";
      default:
        return "About Me";
    }
  };
  return (
    <main className="mx-3 mt-4 mb-20">
      <aside className="aside mb-4 card">
        <div className="info relative flex items-center gap-4">
          <figure className="rounded-3xl bg-jet">
            <img className="object-fill" src={my_avatar} alt="" width={80} />
          </figure>
          <div className="text-white">
            <h1 className="mb-2.5">荆 瑞</h1>
            <p className="text-xs bg-onyx py-1 px-3 rounded-lg">
              前端开发工程师
            </p>
          </div>
          <button
            className="more_info absolute w-10 h-9 -top-[17px] rounded-bl-2xl rounded-tr-3xl -right-[17px] flex items-center justify-center text-white bg-jet"
            onClick={() => setOpen(!open)}
          >
            <ChevronDown className="" strokeWidth={1} />
          </button>
        </div>
        <div
          className={clsx(
            "info_more grid transition-all duration-500 ease-out",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="bg-jet h-px w-full my-4" />
            <div className="info_content">
              <ul className="info_list grid grid-cols-1 gap-4">
                {infoItems.map((item) => (
                  <li key={item.label} className="flex items-center gap-4">
                    <div className="icon relative w-[30px] h-[30px] z-[1] bg-gradient-border-onyx text-orange-yellow-crayola rounded-lg flex items-center justify-center before:content-[''] before:absolute  before:rounded-lg before:bg-eerie-black-1 before:z-[-1] before:inset-px">
                      <item.icon
                        className="w-4 h-4"
                        strokeWidth={item.strokeWidth}
                      />
                    </div>
                    <div className="main w-[calc(100%-46px)]">
                      <p className="text-light-gray-70 text-[11px] mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-white-2 text-[13px]">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-jet h-px w-full my-4" />
            <div className="text-white-2 w-5 h-5 cursor-pointer">
              <SquareUserRound className="w-full h-full" strokeWidth={1} />
            </div>
          </div>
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
