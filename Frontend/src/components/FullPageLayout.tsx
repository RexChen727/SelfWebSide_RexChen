import { useRef } from "react";
import "./FullPageLayout.css";

// 导入组件 
import Homepage from "./sections/Homepage.tsx";

const sectionConfigs = [
  {
    id: 0,
    component: <Homepage />,
  },
  {
    id: 1,
    component: <Homepage />,
  },
  {
    id: 2,
    component: <Homepage />,
  },
] as const;

const FullPageLayout: React.FC = () => {
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  const scrollToSection = (index: number) => {
    sectionsRef.current[index]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="container">
      {/* 固定右侧导航按钮 */}
      <div className="nav">
        {sectionConfigs.map((_, index) => (
          <button key={index} onClick={() => scrollToSection(index)}>
            {index + 1}
          </button>
        ))}
      </div>

      {/* 主内容区域 */}
      <div className="wrapper">
        {sectionConfigs.map((section, index) => (
          <section
            key={section.id}
            ref={(el: HTMLDivElement | null) => {
              if (el) {
                sectionsRef.current[index] = el;
              }
            }}
            className="section"
          >
            {/* 16:9 画布内容区域 */}
            <div className="content">{section.component}</div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default FullPageLayout;
