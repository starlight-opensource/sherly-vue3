import { Graph, Shape } from "@antv/x6";
import arrowsRightIcon from "@/assets/svgs/arrow-right.svg";
import errorIcon1 from "@/assets/svgs/error1.svg";

Graph.registerNode(
  "event",
  {
    inherit: "circle",
    attrs: {
      body: {
        strokeWidth: 2,
        stroke: "#5F95FF",
        fill: "#5F95FF",
      },
      label: {
        text: "+",
        fontSize: 35,
        fill: "#fff",
      },
    },
  },
  true
);

Graph.registerNode(
  "activity",
  {
    inherit: "rect",
    markup: [
      {
        tagName: "rect",
        selector: "body",
      },
      {
        tagName: "image",
        selector: "img",
      },
      {
        tagName: "text",
        selector: "label",
      },
    ],
    attrs: {
      body: {
        rx: 6,
        ry: 6,
        stroke: "#5F95FF",
        fill: "#EFF4FF",
        strokeWidth: 1,
      },
      img: {
        x: 6,
        y: 6,
        width: 16,
        height: 16,
        "xlink:href":
          "https://gw.alipayobjects.com/mdn/rms_43231b/afts/img/A*pwLpRr7QPGwAAAAAAAAAAAAAARQnAQ",
      },
      label: {
        fontSize: 12,
        fill: "#262626",
      },
    },
  },
  true
);

Graph.registerNode(
  "gateway",
  {
    inherit: "polygon",
    attrs: {
      body: {
        refPoints: "0,10 10,0 20,10 10,20",
        strokeWidth: 2,
        stroke: "#5F95FF",
        fill: "#EFF4FF",
      },
      label: {
        text: "+",
        fontSize: 40,
        fill: "#5F95FF",
      },
    },
  },
  true
);

Graph.registerEdge(
  "bpmn-edge",
  {
    inherit: "edge",
    attrs: {
      line: {
        stroke: "#A2B1C3",
        strokeWidth: 2,
      },
    },
  },
  true
);

Shape.HTML.register({
  shape: "custom-html",
  width: 100,
  height: 60,
  html() {
    return `
        <div class="cardId">
            <div class="cardId-title">
                <span>发起人</span>
                <img hidden class="cardId-title-img" src=${errorIcon1} alt="">
            </div>
            <div class="cardId-content">
                <span>部门主管</span>
                <img class="cardId-content-img" src=${arrowsRightIcon} alt="">
            </div>
        </div>
      `;
  },
});

export const data = [
  {
    id: "1",
    shape: "custom-html",
    width: 200,
    height: 80,
    position: {
      x: 20,
      y: 80,
    },
  },
  {
    id: "2",
    shape: "event",
    width: 40,
    height: 40,
    position: {
      x: 100,
      y: 240,
    },
  },
  {
    id: "3",
    shape: "bpmn-edge",
    source: "1",
    target: "2",
  },
];
