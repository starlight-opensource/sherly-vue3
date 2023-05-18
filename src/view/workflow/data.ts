export const data = [
  {
    id: "1",
    shape: "custom-html",
    width: 100,
    height: 60,
    position: {
      x: 20,
      y: 80,
    },
    label: "发起人",
  },
  {
    id: "2",
    shape: "gateway",
    width: 55,
    height: 55,
    position: {
      x: 43,
      y: 200,
    },
  },
  {
    id: "3",
    shape: "bpmn-edge",
    source: "1",
    target: "2",
  },
];
