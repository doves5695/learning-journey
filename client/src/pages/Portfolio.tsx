import { ConfigProvider, Select } from "antd";
import rolex from "../assets/rolex.png";
import mycomm from "../assets/mycomm.png";
import wellington from "../assets/wellington.png";
import omega from '../assets/omega.png'
import moschino from '../assets/moschino.png'

const webSiteDates = [
  {
    id: 1,
    title:
      "Hiba Academy Bay Area: Premium International Private School in San Francisco",
    pic: wellington,
    link: "https://bayarea.hibaacademy.org/en",
    type: "web"
  },
  {
    id: 2,
    title: "Rolex Paris Masters 2026 : Billet + Hôtel | Packs officiels",
    pic: rolex,
    link: "https://travel.rolexparismasters.com/fr",
    type: "web"
  },
  {
    id: 3,
    title: "MYCOMM - La passion du sport pendant un voyage",
    pic: mycomm,
    link: "https://www.mycomm.fr/",
    type: "web"
  },
  {
    id: 4,
    title: "Watchfinder  | OMEGA®",
    pic: omega,
    link: "",
    type: "mini"
  },
  {
    id: 5,
    title: "Moschino EN | Online Boutique: Luxury Clothing and Accessories",
    pic: moschino,
    link: "",
    type: "mini"
  },
];

const Portfolio = () => {
  const optionsData = [
    {
      value: "1",
      label: "website",
    },
    {
      value: "2",
      label: "miniProgram",
    }
  ];
  return (
    <div className="Portfolio_select">
      <ConfigProvider
        theme={{
          components: {
            Select: {
              // 这里的选项决定了 Hover 时的背景色
              optionActiveBg: "hsl(240, 2%, 20%)",
              // 这里的选项决定了选中后的背景色
              optionSelectedBg: "hsl(240, 2%, 25%)",
              // 选中项文字颜色
              optionSelectedColor: "hsl(0, 0%, 98%)",
              // 默认列表项文字颜色
              colorText: "hsl(0, 0%, 84%)",
            },
          },
        }}
      >
        <Select
          className="mb-7"
          showSearch={{
            optionFilterProp: "label",
            filterSort: (optionA, optionB) =>
              (optionA?.label ?? "")
                .toLowerCase()
                .localeCompare((optionB?.label ?? "").toLowerCase()),
          }}
          styles={{
            root: {
              width: "100%",
              color: "hsl(0, 0%, 84%)",
              padding: "12px 16px",
              border: "1px solid hsl(0, 0%, 22%)",
              borderRadius: "14px",
              background: "hsl(240, 2%, 12%)",
            },
            input: {
              color: "hsl(0, 0%, 98%)",
            },
            placeholder: {
              color: "hsl(0, 0%, 98%)",
            },
            suffix: {
              color: "hsl(0, 0%, 98%)",
            },
            popup: {
              root: {
                background: "hsl(240, 2%, 12%)",
                border: "1px solid hsl(0, 0%, 22%)",
                borderRadius: "14px",
                padding: "6px",
              },
              listItem: {
                borderRadius: "12px",
                padding: '8px 10px'
              },
            },
          }}
          placeholder="Search to Select"
          options={optionsData}
        />
      </ConfigProvider>
      <div className="cardWrapper grid grid-cols-1 gap-7">
        {webSiteDates.map((data) => (
          <a key={data.id} className="flex flex-col gap-4" href={data.link} target="black">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden">
              <img className="w-full h-full object-fill transition-transform duration-300 hover:scale-110" src={data.pic} alt="rolex" />
            </div>
            <p className="text-white-2 text-[15px] font-normal ml-2.5">{data.title}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
