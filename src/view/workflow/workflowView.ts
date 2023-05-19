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

  graph.resetCells(cells);
  graph.zoomToFit({ padding: 10, maxScale: 1 });
};
