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
    image: "http://local.vrmaker.vip:38080/JXT-images/icon1.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon2.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon3.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon4.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon5.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon6.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon7.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon8.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon9.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon10.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon11.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon12.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon13.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon14.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon15.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon16.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon17.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon18.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon19.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon20.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon21.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon22.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon23.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon24.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon25.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon26.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon27.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon28.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon29.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon30.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon31.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon32.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon33.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon34.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon35.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon36.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon37.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon38.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon39.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon40.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon41.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon42.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon43.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon44.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon45.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon46.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon47.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon48.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon49.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon50.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon51.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon52.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon53.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon54.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon55.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon56.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon57.svg",
  },
  {
    label: "",
    image: "http://local.vrmaker.vip:38080/JXT-images/icon58.svg",
  },
];
