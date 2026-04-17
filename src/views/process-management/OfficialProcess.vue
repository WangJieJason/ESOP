<template>
  <div class="official-process">
    <div class="breadcrumb">
      工艺管理 > 正式工艺
    </div>
    
    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧产品工艺列表 -->
      <div class="left-panel">
        <div class="panel-header">
          <h3>产品工艺列表</h3>
          <div class="search-box">
            <input type="text" placeholder="请输入" class="search-input" />
            <span class="search-icon">🔍</span>
          </div>
        </div>
        <div class="tree-content">
          <div class="tree-node">
            <span class="tree-toggle">▶</span>
            <span class="tree-node-name">MR9038-A1-1690CS</span>
            <div class="tree-children">
              <div class="tree-node">
                <span class="tree-toggle">▶</span>
                <span class="tree-node-name">产品1</span>
                <div class="tree-children">
                  <div class="tree-node">
                    <span class="tree-toggle">▶</span>
                    <span class="tree-node-name">产品1-1-1</span>
                  </div>
                </div>
              </div>
              <div class="tree-node">
                <span class="tree-toggle">▶</span>
                <span class="tree-node-name">产品2</span>
              </div>
            </div>
          </div>
          <div class="tree-node">
            <span class="tree-toggle">▶</span>
            <span class="tree-node-name">YF0209B-A1-1690CS</span>
            <div class="tree-children">
              <div class="tree-node">
                <span class="tree-toggle">▶</span>
                <span class="tree-node-name">YF0209B-A1-1690CS</span>
                <div class="tree-children">
                  <div class="tree-node active">
                    <span class="tree-toggle">▶</span>
                    <span class="tree-node-name">YF0209B-A1-1690CS工艺作业指导书</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="tree-node">
            <span class="tree-toggle">▶</span>
            <span class="tree-node-name">TR9038-A1-1690CS</span>
            <div class="tree-children">
              <div class="tree-node">
                <span class="tree-toggle">▶</span>
                <span class="tree-node-name">TR9038-A1-1690CS工艺作业指导书</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 右侧内容区域 -->
      <div class="right-panel">
        <!-- 筛选和操作区域 -->
        <div class="filter-and-actions">
          <div class="filter-section">
            <select class="filter-select">
              <option value="operationName">工序名称</option>
              <option value="operationCode">工序编码</option>
              <option value="workstation">工位</option>
            </select>
            <input type="text" placeholder="请输入" class="filter-input" />
            <button class="btn btn-primary">筛选</button>
            <button class="btn">重置</button>
          </div>
          <div class="action-buttons">
            <button class="btn">模板更新</button>
            <button class="btn">视频同步</button>
            <button class="btn">绑定过站工艺</button>
            <button class="btn">SOP下载</button>
            <button class="btn">节拍分析</button>
            <button class="btn btn-danger">工艺EOL</button>
            <button class="btn btn-danger">产品工艺删除</button>
            <button class="btn btn-primary" @click="openSortModal">工序排序</button>
          </div>
        </div>
        
        <!-- 数据表格 -->
        <div class="scroll-container">
          <div class="table-container">
            <table>
            <thead>
              <tr>
                <th class="fixed-left">工序名称</th>
                <th>工序编码</th>
                <th>工位</th>
                <th>节拍信息</th>
                <th>工时(ms)</th>
                <th>版本号</th>
                <th>制作人</th>
                <th>审核人</th>
                <th class="fixed-right">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="fixed-left">变更履历表</td>
                <td>履历表</td>
                <td></td>
                <td></td>
                <td>20000</td>
                <td></td>
                <td>中移物联网</td>
                <td></td>
                <td class="fixed-right">
                  <a href="#" class="action-link" title="PDF查看" @click.prevent="openPdfModal">📋</a>
                  <a href="#" class="action-link" title="下载" @click.prevent="downloadFile">📥</a>
                  <a href="#" class="action-link" title="编辑" @click.prevent="openEditModal">✏️</a>
                  <a href="#" class="action-link" title="删除" @click.prevent="openDeleteModal(1)">🗑️</a>
                </td>
              </tr>
              <tr>
                <td class="fixed-left">工艺流程图</td>
                <td>流程图</td>
                <td></td>
                <td></td>
                <td>20000</td>
                <td></td>
                <td>中移物联网</td>
                <td></td>
                <td class="fixed-right">
                  <a href="#" class="action-link" title="PDF查看" @click.prevent="openPdfModal">📋</a>
                  <a href="#" class="action-link" title="下载" @click.prevent="downloadFile">📥</a>
                  <a href="#" class="action-link" title="编辑" @click.prevent="openEditModal">✏️</a>
                  <a href="#" class="action-link" title="删除" @click.prevent="openDeleteModal(1)">🗑️</a>
                </td>
              </tr>
              <tr>
                <td class="fixed-left">人员、设备需求清单</td>
                <td>设备需求清单</td>
                <td></td>
                <td></td>
                <td>20000</td>
                <td></td>
                <td>中移物联网</td>
                <td></td>
                <td class="fixed-right">
                  <a href="#" class="action-link" title="PDF查看" @click.prevent="openPdfModal">📋</a>
                  <a href="#" class="action-link" title="下载" @click.prevent="downloadFile">📥</a>
                  <a href="#" class="action-link" title="编辑" @click.prevent="openEditModal">✏️</a>
                  <a href="#" class="action-link" title="删除" @click.prevent="openDeleteModal(1)">🗑️</a>
                </td>
              </tr>
              <tr>
                <td class="fixed-left">排位表</td>
                <td>表</td>
                <td></td>
                <td></td>
                <td>20000</td>
                <td>制定人</td>
                <td>A1</td>
                <td>A2</td>
                <td class="fixed-right">
                  <a href="#" class="action-link" title="PDF查看" @click.prevent="openPdfModal">📋</a>
                  <a href="#" class="action-link" title="教学视频" @click.prevent="openVideoModal">📹</a>
                  <a href="#" class="action-link" title="批量上传教学视频" @click.prevent="openUploadModal">📤</a>
                  <a href="#" class="action-link" title="案列文件" @click.prevent="openCaseModal">📁</a>
                  <a href="#" class="action-link" title="编辑" @click.prevent="openEditModal">✏️</a>
                  <a href="#" class="action-link" title="删除" @click.prevent="openDeleteModal(1)">🗑️</a>
                </td>
              </tr>
              <tr>
                <td class="fixed-left">装固定杆装固定杆管塞，通管</td>
                <td></td>
                <td>A1</td>
                <td></td>
                <td>20000</td>
                <td>A1</td>
                <td>A1</td>
                <td>A2</td>
                <td class="fixed-right">
                  <a href="#" class="action-link" title="PDF查看" @click.prevent="openPdfModal">📋</a>
                  <a href="#" class="action-link" title="教学视频" @click.prevent="openVideoModal">📹</a>
                  <a href="#" class="action-link" title="批量上传教学视频" @click.prevent="openUploadModal">📤</a>
                  <a href="#" class="action-link" title="案列文件" @click.prevent="openCaseModal">📁</a>
                  <a href="#" class="action-link" title="编辑" @click.prevent="openEditModal">✏️</a>
                  <a href="#" class="action-link" title="删除" @click.prevent="openDeleteModal(1)">🗑️</a>
                </td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>
        
        <!-- 分页 -->
        <div class="pagination">
          <span class="page-info">共 23 条</span>
          <button class="btn">上一页</button>
          <button class="btn active">1</button>
          <button class="btn">2</button>
          <button class="btn">3</button>
          <button class="btn">下一页</button>
          <select class="page-size">
            <option value="10">10条/页</option>
          </select>
        </div>
      </div>
    </div>
    
    <!-- 视频查看弹窗 -->
    <div v-if="showVideoModal" class="modal">
      <div class="modal-content video-modal">
        <h3>视频查看</h3>
        <div class="video-container">
          <video controls width="100%" height="400px">
            <source src="" type="video/mp4">
            您的浏览器不支持视频标签。
          </video>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showVideoModal = false">取消</button>
          <button type="button" class="btn btn-primary">更新</button>
        </div>
      </div>
    </div>
    
    <!-- 放线视频批量上传弹窗 -->
    <div v-if="showUploadModal" class="modal">
      <div class="modal-content upload-modal">
        <h3>放线视频批量上传</h3>
        <div class="upload-header">
          <button class="btn btn-danger">清空工序</button>
          <div class="upload-option">
            <span class="upload-icon">📁</span>
            <span>选择文件夹上传</span>
          </div>
        </div>
        <div class="upload-table">
          <table>
            <thead>
              <tr>
                <th>上传视频</th>
                <th>工序名称</th>
                <th>上传状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colspan="4" class="no-data">暂无数据</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showUploadModal = false">关闭</button>
          <button type="button" class="btn btn-primary">上传</button>
        </div>
      </div>
    </div>
    
    <!-- 工序编辑弹窗 -->
    <div v-if="showEditModal" class="modal">
      <div class="modal-content">
        <h3>工序编辑</h3>
        <div class="edit-form">
          <div class="form-item">
            <label>PDF文件</label>
            <div class="pdf-upload">
              <div class="upload-area">
                <span class="upload-icon">+</span>
              </div>
              <div class="file-info">
                <span class="file-name">{{ editForm.pdfFile }}</span>
                <span class="file-status">✓</span>
              </div>
            </div>
          </div>
          <div class="form-item">
            <label><span class="required">*</span>工序名称</label>
            <input type="text" v-model="editForm.operationName" class="form-input" />
          </div>
          <div class="form-item">
            <label><span class="required">*</span>工序编码</label>
            <input type="text" v-model="editForm.operationCode" class="form-input" />
          </div>
          <div class="form-item">
            <label>工序节拍</label>
            <div class="cycle-time">
              <button class="btn minus">-</button>
              <input type="number" v-model="editForm.cycleTime" class="form-input cycle-input" />
              <button class="btn plus">+</button>
            </div>
          </div>
          <div class="form-item">
            <label><span class="required">*</span>版本号</label>
            <input type="text" v-model="editForm.version" class="form-input" />
          </div>
          <div class="form-item">
            <label>工位</label>
            <input type="text" v-model="editForm.workstation" class="form-input" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showEditModal = false">取消</button>
          <button type="button" class="btn btn-primary">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteModal" class="modal">
      <div class="modal-content delete-modal">
        <h3>提示</h3>
        <div class="delete-content">
          <span class="warning-icon">⚠️</span>
          <p>确定要删除此工序吗</p>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelDelete">取消</button>
          <button type="button" class="btn btn-primary" @click="confirmDelete">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 案例文件弹窗 -->
    <div v-if="showCaseModal" class="modal">
      <div class="modal-content case-modal">
        <h3>案例文件</h3>
        <div class="case-info">
          <p>支持批量上传图片 / 视频 / PDF，单次最多20个文件。</p>
        </div>
        <div class="case-upload-area">
          <div class="upload-zone">
            <span class="upload-icon-large">+</span>
            <p>点击或拖拽上传</p>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showCaseModal = false">取消</button>
          <button type="button" class="btn btn-primary">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 工序排序弹窗 -->
    <div v-if="showSortModal" class="modal">
      <div class="modal-content sort-modal">
        <h3>工序排序</h3>
        <div class="sort-info">
          <div class="info-item">
            <span class="label">产品名称：</span>
            <span class="value">{{ sortData.productName }}</span>
          </div>
          <div class="info-item">
            <span class="label">工艺名称：</span>
            <span class="value">{{ sortData.processName }}</span>
          </div>
          <div class="info-item">
            <span class="label">提示：</span>
            <span class="value">拖拽工作卡片或使用上下按钮调整顺序</span>
          </div>
        </div>
        <div class="sort-list">
          <div v-for="(operation, index) in sortData.operations" :key="operation.id" class="sort-item">
            <div class="sort-item-left">
              <span class="sort-index">{{ index + 1 }}</span>
              <div class="sort-item-content">
                <div class="operation-name">{{ operation.name }}</div>
                <div class="operation-code">工序编码: {{ operation.code }}</div>
              </div>
            </div>
            <div class="sort-item-right">
              <button class="btn move-btn" @click="moveUp(index)" :disabled="index === 0">上移</button>
              <button class="btn move-btn" @click="moveDown(index)" :disabled="index === sortData.operations.length - 1">下移</button>
              <label class="show-checkbox">
                <input type="checkbox" v-model="operation.show" @change="toggleShow(index)" />
                <span>显示</span>
              </label>
            </div>
          </div>
        </div>
        <div class="sort-footer">
          <div class="sort-stats">
            总计：{{ sortData.operations.length }} | 显示：{{ sortData.operations.filter(op => op.show).length }} | 隐藏：{{ sortData.operations.filter(op => !op.show).length }}
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelSort">取消</button>
            <button type="button" class="btn btn-primary" @click="saveSort">保存</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showVideoModal: false,
      showUploadModal: false,
      showEditModal: false,
      showDeleteModal: false,
      showCaseModal: false,
      showSortModal: false,
      currentOperationId: null,
      sortData: {
        productName: '工艺名称',
        processName: 'YF0209B-A1-1690CS工艺作业指导书',
        operations: [
          { id: 1, name: '变更履历表', code: '履历表', show: true },
          { id: 2, name: '工艺流程图', code: '流程图', show: true },
          { id: 3, name: '人员、设备需求清单', code: '设备需求清单', show: true },
          { id: 4, name: '排位表', code: '表', show: true },
          { id: 5, name: '装固定杆装固定杆管塞，通管', code: '', show: true },
          { id: 6, name: '装固定杆管塞，治具顶到位，', code: '', show: true },
          { id: 7, name: '装伸缩管塞，套旋钮，拧旋钮', code: 'M3', show: true }
        ]
      },
      editForm: {
        pdfFile: 'M3.pdf',
        operationName: '装伸缩管塞，套旋钮，拧旋钮',
        operationCode: 'M3',
        cycleTime: 20000,
        version: 'A1',
        workstation: '工位1'
      }
    };
  },
  methods: {
    // 打开工序编辑弹窗
    openEditModal() {
      this.showEditModal = true;
    },
    // 打开视频查看弹窗
    openVideoModal() {
      this.showVideoModal = true;
    },
    // 打开视频上传弹窗
    openUploadModal() {
      this.showUploadModal = true;
    },
    // 打开案例文件弹窗
    openCaseModal() {
      this.showCaseModal = true;
    },
    // 打开工序排序弹窗
    openSortModal() {
      this.showSortModal = true;
    },
    // 打开删除确认弹窗
    openDeleteModal(id) {
      this.currentOperationId = id;
      this.showDeleteModal = true;
    },
    // 确认删除
    confirmDelete() {
      // 这里可以添加删除的逻辑，例如调用API
      console.log('删除工序ID:', this.currentOperationId);
      // 关闭弹窗
      this.showDeleteModal = false;
      // 重置当前操作ID
      this.currentOperationId = null;
    },
    // 取消删除
    cancelDelete() {
      this.showDeleteModal = false;
      this.currentOperationId = null;
    },
    // 上移工序
    moveUp(index) {
      if (index > 0) {
        const temp = this.sortData.operations[index];
        this.sortData.operations.splice(index, 1);
        this.sortData.operations.splice(index - 1, 0, temp);
      }
    },
    // 下移工序
    moveDown(index) {
      if (index < this.sortData.operations.length - 1) {
        const temp = this.sortData.operations[index];
        this.sortData.operations.splice(index, 1);
        this.sortData.operations.splice(index + 1, 0, temp);
      }
    },
    // 切换工序显示状态
    toggleShow(index) {
      this.sortData.operations[index].show = !this.sortData.operations[index].show;
    },
    // 保存工序排序
    saveSort() {
      // 这里可以添加保存排序的逻辑，例如调用API
      console.log('保存工序排序:', this.sortData.operations);
      // 关闭弹窗
      this.showSortModal = false;
    },
    // 取消工序排序
    cancelSort() {
      this.showSortModal = false;
    }
  }
};
</script>

<style scoped>
.official-process {
  height: 100%;
}

.breadcrumb {
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}


/* 主要内容区域 */
.main-content {
  display: flex;
  gap: 20px;
  height: calc(100vh - 200px);
}

/* 左侧面板 */
.left-panel {
  width: 300px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 15px;
  border-bottom: 1px solid #d9d9d9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f5f5f5;
}

.panel-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
}

.search-box {
  position: relative;
  width: 150px;
}

.search-input {
  width: 100%;
  padding: 5px 25px 5px 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
}

.search-icon {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  cursor: pointer;
  font-size: 14px;
}

/* 树状结构 */
.tree-content {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
}

.tree-node {
  margin-bottom: 5px;
  cursor: pointer;
  padding: 5px;
  border-radius: 4px;
  transition: all 0.3s;
}

.tree-node:hover {
  background-color: #f0f0f0;
}

.tree-node.active {
  background-color: #e6f7ff;
  border: 1px solid #91d5ff;
}

.tree-toggle {
  cursor: pointer;
  display: inline-block;
  width: 20px;
  font-size: 12px;
}

.tree-node-name {
  cursor: pointer;
  font-size: 14px;
}

.tree-children {
  margin-left: 20px;
  margin-top: 5px;
}

/* 右侧面板 */
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  overflow-x: visible;
  overflow-y: auto;
}

/* 筛选和操作区域 */
.filter-and-actions {
  padding: 15px;
  border-bottom: 1px solid #d9d9d9;
  background-color: #f5f5f5;
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 20;
}

.filter-section {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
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
}

.action-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: nowrap;
  overflow-x: auto;
  padding-bottom: 10px;
}

.action-buttons button {
  padding: 8px 15px;
}

/* 按钮样式 */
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

/* 滚动容器样式 */
.scroll-container {
  overflow-x: auto;
  overflow-y: hidden;
  margin-bottom: 0;
  width: 100%;
}

/* 表格容器样式 */
.table-container {
  flex: 1;
  min-width: 1500px;
  max-height: calc(100vh - 400px);
  width: 100%;
  display: block;
  position: relative;
}

/* 表格样式 */
.right-panel table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.right-panel table thead {
  position: sticky;
  top: 0;
  background-color: #fafafa;
  z-index: 10;
}

.right-panel table tbody {
  max-height: calc(100vh - 400px);
  overflow-y: auto;
}

.right-panel table tr {
  display: table-row;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 100px;
}

th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
}

/* 固定列样式 */
.fixed-left {
  position: sticky;
  left: 0;
  background-color: white;
  z-index: 10;
  width: 160px;
  max-width: 160px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-right: 1px solid #e8e8e8;
}

.fixed-right {
  position: sticky;
  right: 0;
  background-color: white;
  z-index: 10;
  min-width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border-left: 1px solid #e8e8e8;
}

.right-panel table thead .fixed-left {
  background-color: #fafafa;
  z-index: 20;
  border-right: 1px solid #e8e8e8;
}

.right-panel table thead .fixed-right {
  background-color: #fafafa;
  z-index: 20;
  border-left: 1px solid #e8e8e8;
}

.action-link {
  margin-right: 10px;
  text-decoration: none;
  font-size: 16px;
  cursor: pointer;
}

/* 分页样式 */
.pagination {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: flex-end;
  padding: 15px;
  border-top: 1px solid #e8e8e8;
  background-color: #f5f5f5;
  overflow-x: hidden;
  overflow-y: visible;
}

.page-info {
  font-size: 14px;
  color: #666;
}

.pagination button {
  padding: 5px 10px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
}

.pagination button.active {
  background-color: #1890ff;
  color: white;
  border-color: #1890ff;
}

.pagination button:disabled {
  cursor: not-allowed;
  color: #d9d9d9;
}

.page-size {
  padding: 5px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}

/* 弹窗样式 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  padding: 30px;
  border-radius: 4px;
  width: 600px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: auto;
}

.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
}

.video-container {
  margin-bottom: 20px;
}

.upload-container {
  margin-bottom: 20px;
}

.upload-list {
  margin-top: 10px;
  padding: 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-list p {
  color: #999;
}

/* 工序编辑表单样式 */
.edit-form {
  margin-bottom: 20px;
}

.form-item {
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.form-item label {
  width: 100px;
  font-size: 14px;
  font-weight: bold;
}

.required {
  color: #ff4d4f;
  margin-right: 5px;
}

.form-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
}

.pdf-upload {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 20px;
}

.upload-area {
  width: 100px;
  height: 100px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-area:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.upload-icon {
  font-size: 24px;
  color: #999;
}

.file-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.file-name {
  font-size: 14px;
}

.file-status {
  color: #52c41a;
  font-size: 16px;
}

.cycle-time {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.cycle-input {
  width: 100px;
  text-align: center;
}

.minus,
.plus {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

/* 删除确认弹窗样式 */
.delete-modal {
  width: 400px;
}

.delete-content {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 20px 0;
  padding: 20px;
  background-color: #fff7e6;
  border-radius: 4px;
  border-left: 4px solid #faad14;
}

.warning-icon {
  font-size: 24px;
}

.delete-content p {
  margin: 0;
  font-size: 14px;
  color: #333;
}

/* 视频查看弹窗样式 */
.video-modal {
  width: 800px;
}

.video-container {
  margin: 20px 0;
}

/* 放线视频批量上传弹窗样式 */
.upload-modal {
  width: 800px;
}

.upload-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.upload-option {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #1890ff;
  font-size: 14px;
}

.upload-icon {
  font-size: 16px;
}

.upload-table {
  margin-bottom: 20px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  overflow: hidden;
}

.upload-table table {
  width: 100%;
  border-collapse: collapse;
}

.upload-table th,
.upload-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.upload-table th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
}

.no-data {
  text-align: center;
  color: #999;
  padding: 40px;
}

/* 案例文件弹窗样式 */
.case-modal {
  width: 600px;
}

.case-info {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

.case-upload-area {
  margin-bottom: 20px;
}

.upload-zone {
  width: 100%;
  height: 200px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-zone:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.upload-icon-large {
  font-size: 36px;
  margin-bottom: 10px;
}

.upload-zone p {
  margin: 0;
  font-size: 14px;
}

/* 工序排序弹窗样式 */
.sort-modal {
  width: 800px;
}

.sort-info {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.info-item {
  margin-bottom: 10px;
  font-size: 14px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.label {
  font-weight: bold;
  margin-right: 10px;
}

.value {
  color: #333;
}

.sort-list {
  margin-bottom: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.sort-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  margin-bottom: 10px;
  background-color: white;
  transition: all 0.3s;
}

.sort-item:hover {
  border-color: #1890ff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.sort-item-left {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
}

.sort-index {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: #1890ff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

.sort-item-content {
  flex: 1;
}

.operation-name {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 5px;
}

.operation-code {
  font-size: 12px;
  color: #666;
}

.sort-item-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.move-btn {
  padding: 4px 12px;
  font-size: 12px;
}

.show-checkbox {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  cursor: pointer;
}

.sort-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #e8e8e8;
}

.sort-stats {
  font-size: 14px;
  color: #666;
}
</style>