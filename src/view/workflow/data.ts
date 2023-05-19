import { Graph, Shape } from "@antv/x6";
import arrowsRightIcon from "@/assets/svgs/arrow-right.svg";
import errorIcon1 from "@/assets/svgs/error1.svg";
import userIcon from "@/assets/svgs/user.svg";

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
  "text-react",
  {
    inherit: "rect",
    attrs: {
      body: {
        strokeWidth: 2,
        stroke: "none",
        fill: "none",
      },
      label: {
        fontWeight: "bold",
        fontSize: 18,
        fill: "#999",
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
  shape: "custom-html1",
  width: 200,
  height: 80,
  html() {
    return `
        <div class="cardId">
            <div class="cardId-title1">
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

Shape.HTML.register({
  shape: "custom-html2",
  width: 200,
  height: 80,
  html() {
    return `
        <div class="cardId">
            <div class="cardId-title2">
                <span><img class="cardId-title-img" style="padding-top: 2px" src=${userIcon} alt="">审批人</span>
                <img class="cardId-title-img" src=${errorIcon1} alt="">
            </div>
            <div class="cardId-content">
                <span>部门经理</span>
                <img class="cardId-content-img" src=${arrowsRightIcon} alt="">
            </div>
        </div>
      `;
  },
});

export const data = [
  {
    id: "1",
    shape: "custom-html1",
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
    shape: "custom-html2",
    width: 200,
    height: 80,
    position: {
      x: 20,
      y: 350,
    },
  },
  {
    id: "4",
    shape: "text-react",
    width: 60,
    height: 40,
    position: {
      x: 90,
      y: 500,
    },
    label: "结束",
  },
  {
    id: "5",
    shape: "bpmn-edge",
    source: "1",
    target: "2",
  },
  {
    id: "6",
    shape: "bpmn-edge",
    source: "2",
    target: "3",
  },
  {
    id: "7",
    shape: "bpmn-edge",
    source: "3",
    target: "4",
  },
];
