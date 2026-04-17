<template>
  <div class="spec-management">
    <div class="breadcrumb">
      基础数据 > 规格书管理
    </div>
    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="name">名称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
        <button class="btn btn-primary" @click="showBatchImportForm = true">+ 批量上传</button>
      </div>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th>名称</th>
          <th>文件</th>
          <th>上传时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="spec in specs" :key="spec.id">
          <td>{{ spec.name }}</td>
          <td v-if="spec.fileUrl">
            <a href="#" class="file-link" @click.prevent="viewPdf(spec)">查看</a>
          </td>
          <td v-else>-</td>
          <td>{{ spec.uploadTime }}</td>
          <td class="action-icons">
            <a href="#" class="edit-icon" @click.prevent="editSpec(spec)">
              <span class="icon">✏️</span>
            </a>
            <a href="#" class="delete-icon" @click.prevent="confirmDelete(spec.id)">
              <span class="icon">🗑️</span>
            </a>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="pagination">
      <span>共66条</span>
      <div class="pages">
        <a href="#" class="page active">1</a>
        <a href="#" class="page">2</a>
        <a href="#" class="page">3</a>
        <a href="#" class="page">4</a>
        <a href="#" class="page">5</a>
        <a href="#" class="page">6</a>
      </div>
      <select class="page-size">
        <option>10条/页</option>
      </select>
    </div>
    <!-- 添加弹窗 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveSpec">
          <div class="form-group">
            <label for="specName">* SPEC名称：</label>
            <input type="text" id="specName" v-model="formData.name" placeholder="请输入spec名称" required />
          </div>
          <div class="form-group">
            <label>文件：</label>
            <div class="file-upload-area">
              <div class="upload-placeholder">
                <span class="upload-icon">+</span>
              </div>
            </div>
            <div class="upload-hint">仅支持PDF文件上传</div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 修改弹窗 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="saveSpec">
          <div class="form-group">
            <label for="specName">* SPEC名称：</label>
            <input type="text" id="specName" v-model="formData.name" placeholder="请输入spec名称" disabled />
          </div>
          <div class="form-group">
            <label>文件：</label>
            <div class="file-upload-area">
              <div class="upload-placeholder">
                <span class="upload-icon">+</span>
              </div>
            </div>
            <div v-if="formData.fileName" class="file-name">
              {{ formData.fileName }}
              <span class="delete-file">🗑️</span>
            </div>
            <div class="upload-hint">仅支持PDF文件上传</div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteConfirm" class="modal">
      <div class="modal-content">
        <h3>确认删除</h3>
        <p>确定要删除这条记录吗？</p>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelDelete">取消</button>
          <button type="button" class="btn btn-danger" @click="deleteSpec">确定</button>
        </div>
      </div>
    </div>
    <!-- 批量导入弹窗 -->
    <div v-if="showBatchImportForm" class="modal">
      <div class="modal-content">
        <h3>批量导入</h3>
        <div class="batch-upload-area">
          <div class="upload-placeholder">
            <div class="upload-icon-large">☁️</div>
            <div class="upload-text">选择文件夹上传</div>
            <div class="upload-hint">仅支持PDF文件上传</div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelBatchImport">取消</button>
          <button type="button" class="btn btn-primary" @click="batchUpload">点击上传</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showAddForm: false,
      showEditForm: false,
      showDeleteConfirm: false,
      showBatchImportForm: false,
      formData: {
        id: '',
        name: '',
        fileUrl: '',
        fileName: ''
      },
      specs: [
        { id: 1, name: '主轴五金支架', fileUrl: 'file1.pdf', uploadTime: '2025-12-10 13:20:31' },
        { id: 2, name: '化锡槽', fileUrl: 'file2.pdf', uploadTime: '2026-04-03 09:56:40' },
        { id: 3, name: '10_0026640933_50060125', fileUrl: 'file3.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 4, name: '16_00612987_50060125', fileUrl: 'file4.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 5, name: '10_006662858_50060125', fileUrl: 'file5.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 6, name: 'T1_006664957_50060125', fileUrl: 'file6.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 7, name: 'T7_00612981_50060125', fileUrl: 'file7.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 8, name: '15_006278677_50060125', fileUrl: 'file8.pdf', uploadTime: '2026-04-03 09:56:46' },
        { id: 9, name: '12_006278677_50060125', fileUrl: 'file9.pdf', uploadTime: '2026-04-03 09:55:46' }
      ],
      deleteId: null
    }
  },
  methods: {
    reset() {
      // 重置筛选条件
    },
    editSpec(spec) {
      this.formData = {
        id: spec.id,
        name: spec.name,
        fileUrl: spec.fileUrl,
        fileName: spec.name + '.PDF'
      };
      this.showEditForm = true;
    },
    confirmDelete(id) {
      this.deleteId = id;
      this.showDeleteConfirm = true;
    },
    deleteSpec() {
      // 实现删除功能
      this.showDeleteConfirm = false;
      // 刷新列表
    },
    cancelDelete() {
      this.showDeleteConfirm = false;
      this.deleteId = null;
    },
    saveSpec() {
      // 实现保存功能
      this.showAddForm = false;
      this.showEditForm = false;
      // 刷新列表
    },
    cancelForm() {
      this.showAddForm = false;
      this.showEditForm = false;
      this.formData = {
        id: '',
        name: '',
        fileUrl: '',
        fileName: ''
      };
    },
    cancelBatchImport() {
      this.showBatchImportForm = false;
    },
    batchUpload() {
      // 实现批量上传功能
      this.showBatchImportForm = false;
      // 刷新列表
    },
    viewPdf(spec) {
      // 打开一个新窗口显示PDF内容示意
      const pdfWindow = window.open('', '_blank');
      if (pdfWindow) {
        pdfWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>${spec.name}.PDF</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
              }
              .pdf-container {
                max-width: 800px;
                margin: 0 auto;
                background-color: white;
                padding: 40px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
              }
              .pdf-header {
                text-align: center;
                margin-bottom: 40px;
              }
              .pdf-title {
                font-size: 24px;
                font-weight: bold;
                margin-bottom: 10px;
              }
              .pdf-meta {
                font-size: 14px;
                color: #666;
                margin-bottom: 20px;
              }
              .pdf-content {
                border-top: 1px solid #e8e8e8;
                padding-top: 20px;
              }
              .pdf-section {
                margin-bottom: 20px;
              }
              .section-title {
                font-size: 16px;
                font-weight: bold;
                margin-bottom: 10px;
              }
              .section-content {
                font-size: 14px;
                line-height: 1.5;
              }
            </style>
          </head>
          <body>
            <div class="pdf-container">
              <div class="pdf-header">
                <div class="pdf-title">${spec.name}</div>
                <div class="pdf-meta">
                  <p>上传时间: ${spec.uploadTime}</p>
                  <p>文件类型: PDF</p>
                </div>
              </div>
              <div class="pdf-content">
                <div class="pdf-section">
                  <div class="section-title">1. 规格说明</div>
                  <div class="section-content">
                    <p>这是${spec.name}的规格说明书内容示意。</p>
                    <p>本说明书包含了产品的详细规格、技术参数、使用方法等信息。</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">2. 技术参数</div>
                  <div class="section-content">
                    <p>参数1: 示例值</p>
                    <p>参数2: 示例值</p>
                    <p>参数3: 示例值</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">3. 使用方法</div>
                  <div class="section-content">
                    <p>1. 步骤一</p>
                    <p>2. 步骤二</p>
                    <p>3. 步骤三</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">4. 注意事项</div>
                  <div class="section-content">
                    <p>1. 注意事项一</p>
                    <p>2. 注意事项二</p>
                    <p>3. 注意事项三</p>
                  </div>
                </div>
              </div>
            </div>
          </body>
          </html>
        `);
        pdfWindow.document.close();
      }
    }
  }
}
</script>

<style scoped>
.spec-management {
  height: 100%;
}
.breadcrumb {
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}
.filter-bar {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.filter-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.filter-select,
.filter-input {
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}
.filter-select {
  min-width: 100px;
}
.filter-input {
  width: 200px;
  padding-right: 30px;
}
.search-input {
  position: relative;
  display: inline-block;
}
.search-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  cursor: pointer;
}
.btn {
  padding: 6px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}
.btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}
.btn-primary {
  background-color: #1890ff;
  border-color: #1890ff;
  color: white;
}
.btn-primary:hover {
  background-color: #40a9ff;
  border-color: #40a9ff;
  color: white;
}
.btn-danger {
  background-color: #ff4d4f;
  border-color: #ff4d4f;
  color: white;
}
.btn-danger:hover {
  background-color: #ff7875;
  border-color: #ff7875;
  color: white;
}
.action-buttons {
  display: flex;
  gap: 10px;
}
.action-buttons button {
  padding: 8px 15px;
}
.data-table {
  width: 100%;
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-collapse: separate;
  border-spacing: 0;
  margin-bottom: 20px;
}
.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
  border-right: 1px solid #e8e8e8;
}
.data-table th {
  background-color: #fafafa;
  font-weight: 600;
  border-top: 1px solid #e8e8e8;
  border-left: 1px solid #e8e8e8;
}
.data-table td {
  border-left: 1px solid #e8e8e8;
}
.data-table th:first-child,
.data-table td:first-child {
  border-left: 1px solid #e8e8e8;
}
.data-table th {
  border-top: 1px solid #e8e8e8;
}
.file-link {
  color: #1890ff;
  text-decoration: none;
}
.file-link:hover {
  text-decoration: underline;
}
.action-icons {
  display: flex;
  gap: 10px;
  justify-content: center;
}
.edit-icon,
.delete-icon {
  color: #666;
  text-decoration: none;
}
.edit-icon:hover {
  color: #1890ff;
}
.delete-icon:hover {
  color: #ff4d4f;
}
.icon {
  font-size: 16px;
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
.pages {
  display: flex;
  gap: 5px;
}
.page {
  padding: 5px 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  text-decoration: none;
  color: #666;
  transition: all 0.3s;
}
.page:hover {
  border-color: #1890ff;
  color: #1890ff;
}
.page.active {
  background-color: #1890ff;
  color: white;
  border-color: #1890ff;
}
.page-size {
  padding: 5px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-content {
  background-color: white;
  padding: 30px;
  border-radius: 4px;
  width: 800px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: visible;
}
.form-group {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.form-group label {
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
  min-width: 100px;
}
.form-group input,
.form-group select {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}
.form-group.full-width {
  flex: 1;
  min-width: 100%;
}
.modal-content h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: 600;
}
.file-upload-area {
  border: 2px dashed #d9d9d9;
  border-radius: 4px;
  padding: 40px;
  text-align: center;
  margin: 10px 0;
}
.upload-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
.upload-icon {
  font-size: 32px;
  color: #d9d9d9;
}
.file-name {
  margin-top: 10px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.delete-file {
  cursor: pointer;
  color: #ff4d4f;
}
.batch-upload-area {
  border: 2px dashed #d9d9d9;
  border-radius: 4px;
  padding: 60px;
  text-align: center;
  margin: 20px 0;
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}
.upload-icon-large {
  font-size: 48px;
  color: #d9d9d9;
}
.upload-text {
  font-size: 16px;
  color: #666;
}
.upload-hint {
  font-size: 14px;
  color: #ff4d4f;
}
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
