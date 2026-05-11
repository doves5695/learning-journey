import { useState } from "react";
import clsx from "clsx";

// ========================================
// 方式1: grid-rows (推荐)
// ========================================
// 优点：无固定高度，动画平滑，无需计算内容高度
// 原理：grid 从 0fr 过渡到 1fr
const GridRowsDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle (grid-rows)</button>
      <div
        className={clsx(
          "grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="p-4 bg-gray-100">
            <p>Grid Rows 动画内容区域</p>
            <p>无需指定具体高度</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========================================
// 方式2: absolute + translateY
// ========================================
// 优点：内容完全隐藏时不影响布局
// 原理：absolute 定位配合 translateY 和 opacity
const AbsoluteDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-10">
      <button onClick={() => setOpen(!open)} className="mb-2">Toggle (absolute)</button>
      <div
        className={clsx(
          "absolute left-0 right-0 top-full transition-all duration-300",
          open ? "translate-y-0 opacity-100" : "translate-y-[-10px] opacity-0 pointer-events-none"
        )}
      >
        <div className="p-4 bg-gray-100">
          <p>Absolute 动画内容</p>
        </div>
      </div>
    </div>
  );
};

// ========================================
// 方式3: height + max-height
// ========================================
// 经典方式：需要设置一个足够大的 max-height 值
const MaxHeightDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)} className="mb-2">Toggle (max-height)</button>
      <div
        className={clsx(
          "overflow-hidden transition-all duration-300 ease-in-out",
          open ? "max-h-[200px]" : "max-h-0"
        )}
      >
        <div className="p-4 bg-gray-100">
          <p>Max-Height 动画内容</p>
        </div>
      </div>
    </div>
  );
};

// ========================================
// 方式4: view-transition (现代 API)
// ========================================
// 需要浏览器支持 view-transition API
// 使用 CSS 容器查询方式
const ViewTransitionDemo = () => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    if (!document.startViewTransition) {
      setOpen(!open);
      return;
    }
    document.startViewTransition(() => {
      setOpen(!open);
    });
  };

  return (
    <div>
      <button onClick={handleToggle}>Toggle (view-transition)</button>
      <div
        className={clsx(
          "transition-all duration-300",
          open ? "h-[100px]" : "h-0 overflow-hidden"
        )}
      >
        <div className="p-4 bg-gray-100">
          <p>View Transition 动画</p>
        </div>
      </div>
    </div>
  );
};

export { GridRowsDemo, AbsoluteDemo, MaxHeightDemo, ViewTransitionDemo };