import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/view/homeView.vue";
import Edit from "@/antv/index.vue";
import Workflow from "@/view/workflow/workflowView.vue";

const routes = [
  {
    path: "/",
    component: Home,
  },
  {
    path: "/edit",
    component: Edit,
  },
  {
    path: "/workflow",
    component: Workflow,
  },
];

const router = createRouter({
  // 4. 内部提供了 history 模式的实现。为了简单起见，我们在这里使用 hash 模式。
  history: createWebHashHistory(),
  routes, // `routes: routes` 的缩写
});

export default router;
