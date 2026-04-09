import fe_logo from "../assets/fe.svg";
import react_logo from "../assets/react.svg";
import next_logo from "../assets/next.svg";
import taro_logo from "../assets/taro.png";

const About = () => {
  const skills = [
    {
      id: 1,
      title: "Basic KnowLedge",
      icon: fe_logo,
      description:
        "扎实的 HTML/CSS/JavaScript/TypeScript 基础，熟悉 ES6+ 语法特性，能够编写规范、高性能的前端代码。",
    },
    {
      id: 2,
      title: "React knowledge",
      icon: react_logo,
      description:
        "熟练掌握 React 框架的核心原理及其周边生态，能够根据项目规模灵活配置状态管理与数据流方案。",
    },
    {
      id: 3,
      title: "Next knowledge",
      icon: next_logo,
      description:
        "精通 Next.js App Router 与 Pages Router，理解两者架构差异；熟悉 Next.js 缓存机制（Data Cache、Full Route Cache、Router Cache），熟练使用 Image、Link等优化组件，擅长服务端渲染（SSR）与性能优化最佳实践。",
    },
    {
      id: 4,
      title: "Mini Program",
      icon: taro_logo,
      description:
        "熟悉 Taro 跨端开发框架，曾基于 Taro3 开发微信小程序，深入了解微信小程序的生命周期、运行机制与性能优化策略，熟悉分包加载、缓存策略、小程序更新机制（冷启动/热启动），能够针对不同场景制定优化方案。",
    },
  ];
  return (
    <div className="text-light-gray">
      <p className="mb-4">
        您好，我是一名拥有 3 年经验的前端开发工程师。 在技术底层，我熟练掌握
        React
        框架的核心原理及其周边生态，能够根据项目规模灵活配置状态管理与数据流方案。
        在现代 Web 开发方面，我有丰富的 Next.js
        实战经验，深谙服务端渲染（SSR）与性能优化的平衡之道
        在业务落地层面，我不仅能够构建高性能的 Web 端应用，也精通 Taro
        跨端开发体系。我曾主导过复杂的微信小程序项目
      </p>
      <div className="">
        <h3 className="text-[18px] mb-5 text-white">Core Competencies</h3>
        <ul className="grid grid-cols-1 gap-5">
          {skills.map((skill) => (
            <li className="p-5 bg-onyx rounded-2xl flex flex-col items-center justify-center cursor-pointer" key={skill.id}>
              <div className="w-10 h-10 mb-3">
                <img
                  className="object-fill"
                  src={skill.icon}
                  sizes="100"
                  alt=""
                />
              </div>
              <h4 className="mb-1.5 text-white">{skill.title}</h4>
              <p className="text-center text-sm">{skill.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default About;
