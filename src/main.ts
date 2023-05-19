import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import "@/assets/style.less";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import router from "@/router/router";
import "@/assets/css/common.less";
import "@/assets/css/global.less";
import "@/assets/css/node.less";

const app = createApp(App);

// 创建Pinia实例
const pinia = createPinia();

app.use(pinia).use(router).use(ElementPlus).mount("#app");
