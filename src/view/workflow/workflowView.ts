import { Graph, Cell, Shape } from "@antv/x6";
import { data } from "./data";

export const init = (el: HTMLElement) => {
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

  graph.on("node:click", ({ x, y, node }) => {
    switch (node.shape) {
      case "event":
        console.log("点击节点", node);
        graph.addNode({
          shape: "custom-html2",
          x: x - 50,
          y: y + 100,
          source: node.id,
        });
        break;
      default:
        console.log("点击节点", node);
        return;
    }
  });

  graph.resetCells(cells);
  graph.zoomToFit({ padding: 10, maxScale: 1 });
};
