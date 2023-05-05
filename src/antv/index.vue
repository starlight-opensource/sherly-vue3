<template>
  <div class="content">
    <div id="left" ref="leftEl"></div>
    <div id="container" ref="containerEl"></div>
    <div id="right">
      <div style="margin-bottom: 10px">
        <el-button type="success" plain @click="handleImport"
          >导入json</el-button
        >
        <el-button type="warning" plain @click="handleExportJSON"
          >导出json</el-button
        >
        <el-button type="primary" plain @click="handleExportSVG"
          >导出svg</el-button
        >
      </div>
      <el-form>
        <el-form-item label="属性值">
          <el-input
            v-model="classValue"
            placeholder="请输入"
            @input="handleClass"
          />
        </el-form-item>
      </el-form>
    </div>
    <el-drawer
      v-model="visible"
      title="输入JSON数据"
      direction="ltr"
      size="50%"
    >
      <el-input
        type="textarea"
        rows="30"
        v-model="jsonData"
        placeholder="将Json数据粘贴在这里"
        clearable
      />
      <template #footer>
        <div style="flex: auto">
          <el-button type="primary" @click="confirmClick">确定</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script lang="ts" setup>
import { defineComponent, onMounted, ref } from "vue";
import { AntVData } from "./index";
import { useStore } from "@/store/index";

const Store = useStore();
const AntVDataFn = AntVData();
const containerEl = AntVDataFn.containerEl;
const leftEl = AntVDataFn.leftEl;

defineComponent({
  name: "AntV",
  props: {
    msg: String,
  },
});

let graph = ref(null);

onMounted(() => {
  AntVDataFn.initGraph();
  graph.value = AntVDataFn.initGraph().graph!;
});

const classValue = ref("");

// 添加点击节点的属性
const handleClass = () => {
  console.log(graph.value);
  // 更新 class 值
  Store.nodeData.attr("new-class", classValue.value);
};

// 导入
const handleImport = () => {
  console.log("导入");
  visible.value = true;
};

// 下载
const handleExport = (data) => {
  if (data.cells.length) {
    const jsonData = JSON.stringify(data);
    // 下载文件
    const blob = new Blob([jsonData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "graph-data.json";
    link.click();
    // 释放URL对象和移除<a>元素
    URL.revokeObjectURL(url);
    // document.body.removeChild(link);
  } else {
    alert("画布检测为空！");
  }
};

// 导出JSON
const handleExportJSON = () => {
  const data = graph.value.toJSON();
  handleExport(data);
};

// 导出SVG
const handleExportSVG = () => {
  graph.value.toSVG((svgString) => {
    console.log(svgString);
    const base64Data = btoa(svgString);
    const dataUri = "data:image/svg+xml;base64," + base64Data;
    // const blob = new Blob([svgString], { type: "image/svg+xml" });
    // const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = dataUri;
    link.download = "graph.svg";
    link.click();
  });
  // console.log(data);
};

// 打开抽屉
const visible = ref(false);
const jsonData = ref("");
const confirmClick = () => {
  graph.value.fromJSON(JSON.parse(jsonData.value));
  console.log(JSON.parse(jsonData.value));
  visible.value = false;
  jsonData.value = "";
};
</script>

<style scoped lang="less">
.content {
  display: flex;
  width: 100%;
  height: 1000px;
  text-align: left;

  #left {
    position: relative;
    width: 230px;
    overflow: hidden;
  }

  #container {
    flex: 1;
    height: 100%;
  }

  #right {
    width: 300px;
    height: 100%;
    background-color: #f5f5f5;
    padding: 10px;
  }
}
</style>
