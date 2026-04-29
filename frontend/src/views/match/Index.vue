<template>
  <div class="match-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>智能匹配</span>
          <el-button type="primary" @click="handleMatch" :loading="matching">
            <el-icon><Refresh /></el-icon>开始匹配
          </el-button>
        </div>
      </template>

      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="匹配类型">
          <el-select v-model="filterForm.matchType" placeholder="请选择">
            <el-option label="人找岗位" value="person2job" />
            <el-option label="岗位找人" value="job2person" />
          </el-select>
        </el-form-item>
        <el-form-item label="最低匹配度">
          <el-slider v-model="filterForm.minScore" :min="0" :max="100" show-input style="width: 200px" />
        </el-form-item>
      </el-form>

      <el-table :data="matchList" style="width: 100%">
        <el-table-column prop="rank" label="排名" width="80" />
        <el-table-column prop="targetName" label="目标" />
        <el-table-column prop="matchScore" label="匹配度" width="120">
          <template #default="{ row }">
            <el-progress :percentage="row.matchScore" :color="getScoreColor(row.matchScore)" />
          </template>
        </el-table-column>
        <el-table-column label="分项评分" width="300">
          <template #default="{ row }">
            <div class="score-detail">
              <div class="score-item">
                <span>技能:</span>
                <el-tag size="small">{{ row.skillScore }}%</el-tag>
              </div>
              <div class="score-item">
                <span>学历:</span>
                <el-tag size="small">{{ row.eduScore }}%</el-tag>
              </div>
              <div class="score-item">
                <span>经验:</span>
                <el-tag size="small">{{ row.expScore }}%</el-tag>
              </div>
              <div class="score-item">
                <span>图谱:</span>
                <el-tag size="small">{{ row.graphScore }}%</el-tag>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="viewDetail(row)">查看详情</el-button>
            <el-button type="success" link size="small" @click="contact(row)">联系</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="showDetail" title="匹配详情" width="700px">
      <div v-if="currentMatch" class="match-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="目标">{{ currentMatch.targetName }}</el-descriptions-item>
          <el-descriptions-item label="综合匹配度">
            <el-tag type="success" size="large">{{ currentMatch.matchScore }}%</el-tag>
          </el-descriptions-item>
        </el-descriptions>
        
        <div style="margin-top: 20px">
          <h4>雷达图分析</h4>
          <div ref="radarContainer" class="radar-chart"></div>
        </div>

        <div style="margin-top: 20px">
          <h4>差距分析</h4>
          <el-table :data="gapAnalysis" style="width: 100%">
            <el-table-column prop="item" label="项目" />
            <el-table-column prop="requirement" label="要求" />
            <el-table-column prop="actual" label="实际" />
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="row.status === 'match' ? 'success' : row.status === 'partial' ? 'warning' : 'danger'">
                  {{ row.status === 'match' ? '匹配' : row.status === 'partial' ? '部分匹配' : '不匹配' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import request from '@/utils/request'

const matching = ref(false)
const showDetail = ref(false)
const currentMatch = ref(null)
const radarContainer = ref(null)
let radarChart = null

const filterForm = ref({
  matchType: 'person2job',
  minScore: 60
})

const matchList = ref([])
const gapAnalysis = ref([])

const loadMatches = async () => {
  try {
    const res = await request.get('/matches', { params: filterForm.value })
    matchList.value = res.data
  } catch {
    matchList.value = [
      {
        id: 1,
        rank: 1,
        targetName: '高级前端工程师 - XX科技',
        matchScore: 85,
        skillScore: 88,
        eduScore: 100,
        expScore: 72,
        graphScore: 82
      },
      {
        id: 2,
        rank: 2,
        targetName: 'Vue开发工程师 - YY互联网',
        matchScore: 78,
        skillScore: 80,
        eduScore: 100,
        expScore: 65,
        graphScore: 76
      }
    ]
  }
}

const handleMatch = async () => {
  try {
    matching.value = true
    await request.post('/matches/run')
    ElMessage.success('匹配完成')
    loadMatches()
  } catch (error) {
    console.error(error)
  } finally {
    matching.value = false
  }
}

const viewDetail = async (row) => {
  currentMatch.value = row
  showDetail.value = true
  gapAnalysis.value = []
  
  await nextTick()
  initRadarChart()
}

const initRadarChart = () => {
  if (!radarContainer.value) return
  
  radarChart = echarts.init(radarContainer.value)
  
  const option = {
    radar: {
      indicator: [
        { name: '技能', max: 100 },
        { name: '学历', max: 100 },
        { name: '经验', max: 100 },
        { name: '图谱', max: 100 }
      ]
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: [currentMatch.value.skillScore, currentMatch.value.eduScore, currentMatch.value.expScore, currentMatch.value.graphScore],
            name: '评分',
            areaStyle: {
              color: 'rgba(64, 158, 255, 0.3)'
            }
          }
        ]
      }
    ]
  }
  
  radarChart.setOption(option)
}

const contact = (row) => {
  ElMessage.info('联系功能')
}

const getScoreColor = (score) => {
  if (score >= 80) return '#67c23a'
  if (score >= 60) return '#e6a23c'
  return '#f56c6c'
}

onMounted(() => {
  loadMatches()
})
</script>

<style scoped>
.match-page {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter-form {
  margin-bottom: 20px;
}

.score-detail {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.score-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.radar-chart {
  width: 100%;
  height: 300px;
}

h4 {
  margin-bottom: 15px;
  color: #333;
}
</style>
