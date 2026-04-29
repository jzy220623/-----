<template>
  <div class="admin-page">
    <el-card>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="用户管理" name="users">
          <div class="tab-header">
            <el-input v-model="userSearch" placeholder="搜索用户" style="width: 300px" clearable />
            <el-button type="primary">新增用户</el-button>
          </div>
          <el-table :data="userList" style="width: 100%; margin-top: 15px">
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="role" label="角色">
              <template #default="{ row }">
                <el-tag>{{ row.role === 'person' ? '个人' : row.role === 'company' ? '企业' : '管理员' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="phone" label="手机号" />
            <el-table-column prop="createTime" label="注册时间" />
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="row.status === 'active' ? 'success' : 'danger'">
                  {{ row.status === 'active' ? '正常' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="{ row }">
                <el-button type="primary" link size="small">编辑</el-button>
                <el-button :type="row.status === 'active' ? 'warning' : 'success'" link size="small">
                  {{ row.status === 'active' ? '禁用' : '启用' }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="系统监控" name="monitor">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-card>
                <div class="monitor-item">
                  <el-icon :size="40" color="#409eff"><DataLine /></el-icon>
                  <div class="monitor-info">
                    <div class="monitor-value">CPU: 45%</div>
                    <div class="monitor-label">使用率</div>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card>
                <div class="monitor-item">
                  <el-icon :size="40" color="#67c23a"><Odometer /></el-icon>
                  <div class="monitor-info">
                    <div class="monitor-value">内存: 3.2GB</div>
                    <div class="monitor-label">使用量</div>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :span="8">
              <el-card>
                <div class="monitor-item">
                  <el-icon :size="40" color="#e6a23c"><HardDrive /></el-icon>
                  <div class="monitor-info">
                    <div class="monitor-value">磁盘: 120GB</div>
                    <div class="monitor-label">已用</div>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </el-tab-pane>

        <el-tab-pane label="日志管理" name="logs">
          <div class="tab-header">
            <el-select v-model="logLevel" placeholder="日志级别" style="width: 150px">
              <el-option label="全部" value="" />
              <el-option label="INFO" value="info" />
              <el-option label="WARN" value="warn" />
              <el-option label="ERROR" value="error" />
            </el-select>
            <el-button type="primary">查询</el-button>
          </div>
          <el-table :data="logList" style="width: 100%; margin-top: 15px">
            <el-table-column prop="time" label="时间" width="180" />
            <el-table-column prop="level" label="级别" width="100">
              <template #default="{ row }">
                <el-tag :type="row.level === 'ERROR' ? 'danger' : row.level === 'WARN' ? 'warning' : 'info'">
                  {{ row.level }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="module" label="模块" width="150" />
            <el-table-column prop="message" label="内容" />
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="数据统计" name="stats">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-card>
                <template #header>用户增长趋势</template>
                <div ref="userChart" class="chart"></div>
              </el-card>
            </el-col>
            <el-col :span="12">
              <el-card>
                <template #header>匹配量统计</template>
                <div ref="matchChart" class="chart"></div>
              </el-card>
            </el-col>
          </el-row>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import { DataLine, Odometer, HardDrive } from '@element-plus/icons-vue'

const activeTab = ref('users')
const userSearch = ref('')
const logLevel = ref('')

const userList = ref([])

const logList = ref([])

const userChart = ref(null)
const matchChart = ref(null)
let userChartInstance = null
let matchChartInstance = null

const initCharts = () => {
  if (userChart.value) {
    userChartInstance = echarts.init(userChart.value)
    const option = {
      xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月', '5月'] },
      yAxis: { type: 'value' },
      series: [{ data: [20, 45, 60, 85, 120], type: 'line', smooth: true }]
    }
    userChartInstance.setOption(option)
  }

  if (matchChart.value) {
    matchChartInstance = echarts.init(matchChart.value)
    const option = {
      xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
      yAxis: { type: 'value' },
      series: [{ data: [50, 80, 120, 90, 150, 200, 180], type: 'bar', itemStyle: { color: '#409eff' } }]
    }
    matchChartInstance.setOption(option)
  }
}

onMounted(async () => {
  await nextTick()
  if (activeTab.value === 'stats') {
    initCharts()
  }
})
</script>

<style scoped>
.admin-page {
  padding: 0;
}

.tab-header {
  display: flex;
  gap: 15px;
  align-items: center;
}

.monitor-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 0;
}

.monitor-info {
  flex: 1;
}

.monitor-value {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.monitor-label {
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}

.chart {
  width: 100%;
  height: 300px;
}
</style>
