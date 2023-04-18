import icon1 from "@/assets/images/icon1.svg";
import icon2 from "@/assets/images/icon2.svg";
import icon3 from "@/assets/images/icon3.svg";
import icon4 from "@/assets/images/icon4.svg";
import icon5 from "@/assets/images/icon5.svg";
import icon6 from "@/assets/images/icon6.svg";
import icon7 from "@/assets/images/icon7.svg";
import icon8 from "@/assets/images/icon8.svg";
import icon9 from "@/assets/images/icon9.svg";
import icon10 from "@/assets/images/icon10.svg";
import icon11 from "@/assets/images/icon11.svg";
import icon12 from "@/assets/images/icon12.svg";
import icon13 from "@/assets/images/icon13.svg";
import icon14 from "@/assets/images/icon14.svg";
import icon15 from "@/assets/images/icon15.svg";
import icon16 from "@/assets/images/icon16.svg";
import icon17 from "@/assets/images/icon17.svg";
import icon18 from "@/assets/images/icon18.svg";
import icon19 from "@/assets/images/icon19.svg";
import icon20 from "@/assets/images/icon20.svg";
import icon21 from "@/assets/images/icon21.svg";
import icon22 from "@/assets/images/icon22.svg";
import icon23 from "@/assets/images/icon23.svg";
import icon24 from "@/assets/images/icon24.svg";
import icon25 from "@/assets/images/icon25.svg";
import icon26 from "@/assets/images/icon26.svg";
import icon27 from "@/assets/images/icon27.svg";
import icon28 from "@/assets/images/icon28.svg";
import icon29 from "@/assets/images/icon29.svg";
import icon30 from "@/assets/images/icon30.svg";
import icon31 from "@/assets/images/icon31.svg";
import icon32 from "@/assets/images/icon32.svg";
import icon33 from "@/assets/images/icon33.svg";
import icon34 from "@/assets/images/icon34.svg";
import icon35 from "@/assets/images/icon35.svg";
import icon36 from "@/assets/images/icon36.svg";
import icon37 from "@/assets/images/icon37.svg";
import icon38 from "@/assets/images/icon38.svg";
import icon39 from "@/assets/images/icon39.svg";
import icon40 from "@/assets/images/icon40.svg";
import icon41 from "@/assets/images/icon41.svg";
import icon42 from "@/assets/images/icon42.svg";
import icon43 from "@/assets/images/icon43.svg";
import icon44 from "@/assets/images/icon44.svg";
import icon45 from "@/assets/images/icon45.svg";
import icon46 from "@/assets/images/icon46.svg";
import icon47 from "@/assets/images/icon47.svg";
import icon48 from "@/assets/images/icon48.svg";
import icon49 from "@/assets/images/icon49.svg";
import icon50 from "@/assets/images/icon50.svg";
import icon51 from "@/assets/images/icon51.svg";
import icon52 from "@/assets/images/icon52.svg";
import icon53 from "@/assets/images/icon53.svg";
import icon54 from "@/assets/images/icon54.svg";
import icon55 from "@/assets/images/icon55.svg";
import icon56 from "@/assets/images/icon56.svg";
import icon57 from "@/assets/images/icon57.svg";
import icon58 from "@/assets/images/icon58.svg";

export const EDGE_TOOLS = [
  {
    name: "button-remove", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
  {
    name: "segments", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
  {
    name: "vertices", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
  {
    name: "source-arrowhead", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
  {
    name: "target-arrowhead", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
];

export const NODE_TOOLS = [
  {
    name: "button-remove", // 工具名称
    args: {
      // 工具对应的参数
      x: 10,
      y: 10,
    },
  },
];

export const MENU_LIST = [
  {
    title: "电子元器件",
    name: "group1",
  },
  {
    title: "常用组合",
    name: "group2",
    // graphHeight: 250,
    layoutOptions: {
      // rowHeight: 70,
    },
  },
];

export const ports = {
  groups: {
    top: {
      position: "top",
      attrs: {
        circle: {
          r: 4,
          magnet: true,
          stroke: "#5F95FF",
          strokeWidth: 1,
          fill: "#fff",
          style: {
            visibility: "hidden",
          },
        },
      },
    },
    right: {
      position: "right",
      attrs: {
        circle: {
          r: 4,
          magnet: true,
          stroke: "#5F95FF",
          strokeWidth: 1,
          fill: "#fff",
          style: {
            visibility: "hidden",
          },
        },
      },
    },
    bottom: {
      position: "bottom",
      attrs: {
        circle: {
          r: 4,
          magnet: true,
          stroke: "#5F95FF",
          strokeWidth: 1,
          fill: "#fff",
          style: {
            visibility: "hidden",
          },
        },
      },
    },
    left: {
      position: "left",
      attrs: {
        circle: {
          r: 4,
          magnet: true,
          stroke: "#5F95FF",
          strokeWidth: 1,
          fill: "#fff",
          style: {
            visibility: "hidden",
          },
        },
      },
    },
  },
  items: [
    {
      group: "top",
    },
    {
      group: "right",
    },
    {
      group: "bottom",
    },
    {
      group: "left",
    },
  ],
};

// const commonAttrs = {
//   body: {
//     fill: "#fff",
//     stroke: "#8f8f8f",
//     strokeWidth: 1,
//   },
//   label: {
//     refX: 0.5,
//     refY: "100%",
//     refY2: 4,
//     textAnchor: "middle",
//     textVerticalAnchor: "top",
//   },
// };

export const list1 = [
  // {
  //   shape: "image",
  //   x: 290,
  //   y: 150,
  //   width: 60,
  //   height: 60,
  //   imageUrl: "http://local.vrmaker.vip:38080/LineSvg/%E6%BB%A4%E6%B3%A2.png",
  //   attrs: commonAttrs,
  // },
  {
    x: 200,
    y: 40,
    width: 60,
    height: 30,
    label: "N/A",
    attrs: {
      body: {
        fill: "#fafafb",
        stroke: "#ccc",
        strokeWidth: 1,
      },
    },
    ports: { ...ports },
  },
];
export const list2 = [
  {
    label: "",
    image: icon1,
  },
  {
    label: "",
    image: icon2,
  },
  {
    label: "",
    image: icon3,
  },
  {
    label: "",
    image: icon4,
  },
  {
    label: "",
    image: icon5,
  },
  {
    label: "",
    image: icon6,
  },
  {
    label: "",
    image: icon7,
  },
  {
    label: "",
    image: icon8,
  },
  {
    label: "",
    image: icon9,
  },
  {
    label: "",
    image: icon10,
  },
  {
    label: "",
    image: icon11,
  },
  {
    label: "",
    image: icon12,
  },
  {
    label: "",
    image: icon13,
  },
  {
    label: "",
    image: icon14,
  },
  {
    label: "",
    image: icon15,
  },
  {
    label: "",
    image: icon16,
  },
  {
    label: "",
    image: icon17,
  },
  {
    label: "",
    image: icon18,
  },
  {
    label: "",
    image: icon19,
  },
  {
    label: "",
    image: icon20,
  },
  {
    label: "",
    image: icon21,
  },
  {
    label: "",
    image: icon22,
  },
  {
    label: "",
    image: icon23,
  },
  {
    label: "",
    image: icon24,
  },
  {
    label: "",
    image: icon25,
  },
  {
    label: "",
    image: icon26,
  },
  {
    label: "",
    image: icon27,
  },
  {
    label: "",
    image: icon28,
  },
  {
    label: "",
    image: icon29,
  },
  {
    label: "",
    image: icon30,
  },
  {
    label: "",
    image: icon31,
  },
  {
    label: "",
    image: icon32,
  },
  {
    label: "",
    image: icon33,
  },
  {
    label: "",
    image: icon34,
  },
  {
    label: "",
    image: icon35,
  },
  {
    label: "",
    image: icon36,
  },
  {
    label: "",
    image: icon37,
  },
  {
    label: "",
    image: icon38,
  },
  {
    label: "",
    image: icon39,
  },
  {
    label: "",
    image: icon40,
  },
  {
    label: "",
    image: icon41,
  },
  {
    label: "",
    image: icon42,
  },
  {
    label: "",
    image: icon43,
  },
  {
    label: "",
    image: icon44,
  },
  {
    label: "",
    image: icon45,
  },
  {
    label: "",
    image: icon46,
  },
  {
    label: "",
    image: icon47,
  },
  {
    label: "",
    image: icon48,
  },
  {
    label: "",
    image: icon49,
  },
  {
    label: "",
    image: icon50,
  },
  {
    label: "",
    image: icon51,
  },
  {
    label: "",
    image: icon52,
  },
  {
    label: "",
    image: icon53,
  },
  {
    label: "",
    image: icon54,
  },
  {
    label: "",
    image: icon55,
  },
  {
    label: "",
    image: icon56,
  },
  {
    label: "",
    image: icon57,
  },
  {
    label: "",
    image: icon58,
  },
];
