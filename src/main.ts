import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import "@/assets/style.less";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

const app = createApp(App);

// 创建Pinia实例
const pinia = createPinia();

app.use(pinia).use(ElementPlus).mount("#app");
