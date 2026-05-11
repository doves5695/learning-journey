import { BookOpen } from "lucide-react";

const educationData = [
  {
    title: "哈尔滨信息工程学院",
    date: "2020 - 2024",
    description: "计算机科学与技术 - 本科全日制 - 学信网可查",
  },
];

const experienceData = [
  {
    title: "北京汉仪字库",
    date: "2025.01 - 2026.04",
    description: "前端开发工程师",
  },
  {
    title: "上海朗高投资咨询",
    date: "2024.01 - 2025.01",
    description: "前端开发工程师",
  },
  {
    title: "绿盟科技集团有限公司(实习)",
    date: "2023.09 - 2023.12",
    description: "前端开发工程师",
  },
];

const Resume = () => {
  return (
    <div className="resume_wrapper flex flex-col gap-6">
      <div className="resume_title flex items-center gap-4">
        <div className="icon relative w-9 h-9 z-[1] bg-gradient-border-onyx text-orange-yellow-crayola rounded-lg flex items-center justify-center before:content-[''] before:absolute  before:rounded-lg before:bg-eerie-black-1 before:z-[-1] before:inset-px">
          <BookOpen className="w-5 h-5" strokeWidth={2} />
        </div>
        <h3 className="text-[18px] text-white-2 font-bold">Education</h3>
      </div>
      <ul className="resume_content">
        {educationData.map((item, index) => (
          <li
            key={index}
            className={`resume_line_item relative ml-[52px] ${
              index !== educationData.length - 1 ? "mb-5" : ""
            } after:absolute after:w-2 after:h-2 after:bg-gradient-text-yellow after:rounded-full after:shadow-[0_0_0_4px] after:shadow-jet after:top-2 after:left-[-38px]`}
          >
            <h4 className="text-[15px] text-white-2 font-bold mb-1.5">
              {item.title}
            </h4>
            <span className="text-[15px] text-vegas-gold font-normal">
              {item.date}
            </span>
            <p className="text-[15px] font-light text-light-gray">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="resume_title flex items-center gap-4">
        <div className="icon relative w-9 h-9 z-[1] bg-gradient-border-onyx text-orange-yellow-crayola rounded-lg flex items-center justify-center before:content-[''] before:absolute  before:rounded-lg before:bg-eerie-black-1 before:z-[-1] before:inset-px">
          <BookOpen className="w-5 h-5" strokeWidth={2} />
        </div>
        <h3 className="text-[18px] text-white-2 font-bold">Experience</h3>
      </div>
      <ul className="resume_content">
        {experienceData.map((item, index) => (
          <li
            key={index}
            className={`resume_line_item relative ml-[52px] ${
              index !== experienceData.length - 1 ? "mb-5" : ""
            } after:absolute after:w-2 after:h-2 after:bg-gradient-text-yellow after:rounded-full after:shadow-[0_0_0_4px] after:shadow-jet after:top-2 after:left-[-38px]`}
          >
            <h4 className="text-[15px] text-white-2 font-bold mb-1.5">
              {item.title}
            </h4>
            <span className="text-[15px] text-vegas-gold font-normal">
              {item.date}
            </span>
            <p className="text-[15px] font-light text-light-gray">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="resume_skill">
        <h3 className="text-white-2 text-2xl mb-5">My Skills</h3>
        <div className="relative py-8 px-6 bg-gradient-border-onyx rounded-[14px] shadow-[0_16px_30px] z-[1] before:content-[''] before:absolute before:inset-px before:bg-gradient-jet before:z-[-1] before:rounded-[14px]">
          1111
        </div>
      </div>
    </div>
  );
};

export default Resume;
