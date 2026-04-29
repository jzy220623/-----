<template>
  <div class="graph-page">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <template #header>
            <span>图谱类型</span>
          </template>
          <el-radio-group v-model="graphType" direction="vertical" @change="loadGraph">
            <el-radio label="person">个人能力图谱</el-radio>
            <el-radio label="job">岗位需求图谱</el-radio>
          </el-radio-group>
        </el-card>
        
        <el-card style="margin-top: 20px">
          <template #header>
            <span>节点图例</span>
          </template>
          <div class="legend-list">
            <div class="legend-item">
              <span class="legend-dot" style="background: #409eff"></span>
              <span>个人/岗位</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: #67c23a"></span>
              <span>技能</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: #e6a23c"></span>
              <span>项目</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: #f56c6c"></span>
              <span>教育</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-card style="height: calc(100vh - 140px)">
          <div ref="graphContainer" class="graph-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import request from '@/utils/request'

const graphType = ref('person')
const graphContainer = ref(null)
let chart = null

const getGraphData = () => {
  return {
    nodes: [],
    links: [],
    categories: [
      { name: '个人/岗位' },
      { name: '技能' },
      { name: '项目' },
      { name: '教育' }
    ]
  }
}

const initChart = () => {
  chart = echarts.init(graphContainer.value)
  renderChart()
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

const renderChart = () => {
  const data = getGraphData()
  
  const option = {
    title: {
      text: graphType.value === 'person' ? '个人能力图谱' : '岗位需求图谱',
      left: 'center',
      top: 10
    },
    tooltip: {},
    legend: {
      data: data.categories.map(c => c.name),
      bottom: 10
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        data: data.nodes.map(node => ({
          ...node,
          itemStyle: {
            color: node.category === 0 ? '#409eff' : 
                   node.category === 1 ? '#67c23a' :
                   node.category === 2 ? '#e6a23c' : '#f56c6c'
          }
        })),
        links: data.links,
        categories: data.categories,
        roam: true,
        label: {
          show: true,
          position: 'right',
          formatter: '{b}'
        },
        force: {
          repulsion: 400,
          edgeLength: 100
        },
        lineStyle: {
          color: 'source',
          curveness: 0.3
        }
      }
    ]
  }
  
  chart.setOption(option)
}

const loadGraph = async () => {
  try {
    await request.get(`/graph/${graphType.value}`)
  } finally {
    if (chart) {
      renderChart()
    }
  }
}

onMounted(async () => {
  await nextTick()
  initChart()
})
</script>

<style scoped>
.graph-page {
  padding: 0;
}

.graph-container {
  width: 100%;
  height: 100%;
}

.legend-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.legend-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
}
</style>
