import { Graph, Cell, Shape } from "@antv/x6";
import { data } from "./data";
export const init = (el: HTMLElement) => {
  Graph.registerNode(
    "event",
    {
      inherit: "circle",
      attrs: {
        body: {
          strokeWidth: 2,
          stroke: "#5F95FF",
          fill: "#FFF",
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
    width: 160,
    height: 80,
    html() {
      return `
        <div 
            style="
                height: 100%;
                color: #666;
                background-color:#fff;
            "
        >
            自定义节点
        </div>
      `;
    },
  });

  const graph = new Graph({
    container: el!,
    autoResize: true,
    panning: true,
    mousewheel: true,
    connecting: {
      router: "orth",
    },
  });

  const cells: Cell[] = [];

  data.forEach((item: any) => {
    if (item.shape === "bpmn-edge") {
      cells.push(graph.createEdge(item));
    } else {
      cells.push(graph.createNode(item));
    }
  });

  graph.resetCells(cells);
  graph.zoomToFit({ padding: 10, maxScale: 1 });
};
