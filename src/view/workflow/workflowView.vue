<template>
  <div id="container"></div>
</template>

<script lang="ts" setup>
import { defineComponent, onMounted } from "vue";
import { init } from "./workflowView.ts";

defineComponent({
  name: "workflowView",
});

let container: HTMLElement | null;

onMounted(() => {
  container = document.getElementById("container");
  console.log(window.innerWidth, window.innerHeight);
  init(container);
});
</script>

<style scoped lang="less">
#container {
  width: 100vw;
  height: 100vh;
  background-color: #eee;
}
</style>
