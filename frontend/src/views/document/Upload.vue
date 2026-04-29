<template>
  <div class="document-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>文档管理</span>
          <el-button type="primary" @click="showUpload = true">
            <el-icon><Upload /></el-icon>上传文档
          </el-button>
        </div>
      </template>
      
      <el-table :data="documentList" style="width: 100%">
        <el-table-column prop="filename" label="文件名" />
        <el-table-column prop="fileSize" label="文件大小" />
        <el-table-column prop="uploadTime" label="上传时间" />
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="viewResult(row)">查看解析</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="showUpload" title="上传文档" width="500px">
      <el-upload
        class="upload-demo"
        drag
        :auto-upload="false"
        :on-change="handleFileChange"
        :limit="1"
        accept=".docx,.pdf"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
          将文件拖到此处，或<em>点击上传</em>
        </div>
        <template #tip>
          <div class="el-upload__tip">
            支持 docx 和 pdf 格式，文件大小不超过 20MB
          </div>
        </template>
      </el-upload>
      <template #footer>
        <el-button @click="showUpload = false">取消</el-button>
        <el-button type="primary" :loading="uploading" @click="handleUpload">确认上传</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import request from '@/utils/request'

const showUpload = ref(false)
const uploading = ref(false)
const selectedFile = ref(null)
const documentList = ref([])

const loadDocuments = async () => {
  try {
    const res = await request.get('/documents')
    documentList.value = res.data
  } catch {
    documentList.value = []
  }
}

const handleFileChange = (file) => {
  selectedFile.value = file.raw
}

const handleUpload = async () => {
  if (!selectedFile.value) {
    ElMessage.warning('请选择文件')
    return
  }

  try {
    uploading.value = true
    const formData = new FormData()
    formData.append('file', selectedFile.value)
    await request.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    ElMessage.success('上传成功，正在解析中...')
    showUpload.value = false
    loadDocuments()
  } catch (error) {
    console.error(error)
  } finally {
    uploading.value = false
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确定删除该文档吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await request.delete(`/documents/${row.id}`)
      ElMessage.success('删除成功')
      loadDocuments()
    } catch (error) {
      console.error(error)
    }
  })
}

const viewResult = (row) => {
  ElMessage.info('查看解析结果')
}

const getStatusType = (status) => {
  const map = {
    pending: 'info',
    processing: 'warning',
    completed: 'success',
    failed: 'danger'
  }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = {
    pending: '等待解析',
    processing: '解析中',
    completed: '已完成',
    failed: '解析失败'
  }
  return map[status] || status
}

onMounted(() => {
  loadDocuments()
})
</script>

<style scoped>
.document-page {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.upload-demo {
  width: 100%;
}
</style>
