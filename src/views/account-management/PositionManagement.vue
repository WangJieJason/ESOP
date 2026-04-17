<template>
  <div class="position-management">
    <div class="breadcrumb">
      账户管理 > 岗位管理
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="positionName">岗位名称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" v-model="searchKeyword" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
        <button class="btn">导出</button>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th>岗位名称</th>
          <th>岗位编码</th>
          <th>岗位顺序</th>
          <th>备注</th>
          <th>状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="position in positions" :key="position.id">
          <td>{{ position.name }}</td>
          <td>{{ position.code }}</td>
          <td>{{ position.order || 0 }}</td>
          <td>{{ position.remark || '' }}</td>
          <td>{{ position.status || '启用' }}</td>
          <td>{{ position.createTime || '' }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editPosition(position)">✏️</a>
            <a href="#" class="action-link" @click.prevent="deletePosition(position.id)">🗑️</a>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="pagination">
      <span class="page-info">共 1 条</span>
      <button class="btn" disabled>上一页</button>
      <button class="btn active">1</button>
      <button class="btn" disabled>下一页</button>
      <select class="page-size">
        <option value="10">10条/页</option>
        <option value="20">20条/页</option>
        <option value="50">50条/页</option>
      </select>
    </div>
    <!-- 新增岗位表单 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>新增岗位</h3>
        <form @submit.prevent="savePosition">
          <div class="form-row">
            <div class="form-group">
              <label for="name">* 岗位名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入岗位名称" required />
            </div>
            <div class="form-group">
              <label for="code">* 岗位编码：</label>
              <input type="text" id="code" v-model="formData.code" placeholder="请输入岗位编码" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="order">岗位顺序：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseOrder">-</button>
                <input type="number" id="order" v-model="formData.order" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseOrder">+</button>
              </div>
            </div>
            <div class="form-group">
              <label for="status">* 状态：</label>
              <select id="status" v-model="formData.status" required>
                <option value="">请选择</option>
                <option value="启用">启用</option>
                <option value="禁用">禁用</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="remark">备注：</label>
              <input type="text" id="remark" v-model="formData.remark" placeholder="请输入备注" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 编辑岗位表单 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>编辑岗位</h3>
        <form @submit.prevent="savePosition">
          <div class="form-row">
            <div class="form-group">
              <label for="name">* 岗位名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入岗位名称" required />
            </div>
            <div class="form-group">
              <label for="code">* 岗位编码：</label>
              <input type="text" id="code" v-model="formData.code" placeholder="请输入岗位编码" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="order">岗位顺序：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseOrder">-</button>
                <input type="number" id="order" v-model="formData.order" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseOrder">+</button>
              </div>
            </div>
            <div class="form-group">
              <label for="status">* 状态：</label>
              <select id="status" v-model="formData.status" required>
                <option value="">请选择</option>
                <option value="启用">启用</option>
                <option value="禁用">禁用</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="remark">备注：</label>
              <input type="text" id="remark" v-model="formData.remark" placeholder="请输入备注" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PositionManagement',
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      formData: {
        id: '',
        name: '',
        code: '',
        order: 0,
        remark: '',
        status: '启用',
        createTime: ''
      },
      positions: [
        { id: 1, name: '岗位1', code: '01', order: 0, remark: '', status: '启用', createTime: '2026-03-31 11:26:18' }
      ]
    }
  },
  methods: {
    editPosition(position) {
      this.formData = { ...position }
      this.showEditForm = true
      this.showAddForm = false
    },
    deletePosition(id) {
      if (confirm('确定要删除该岗位吗？')) {
        this.positions = this.positions.filter(position => position.id !== id)
      }
    },
    increaseOrder() {
      this.formData.order++
    },
    decreaseOrder() {
      if (this.formData.order > 0) {
        this.formData.order--
      }
    },
    savePosition() {
      if (this.showAddForm) {
        // 添加新岗位
        const newPosition = {
          id: this.positions.length + 1,
          ...this.formData,
          createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }
        this.positions.push(newPosition)
      } else if (this.showEditForm) {
        // 编辑现有岗位
        const index = this.positions.findIndex(position => position.id === this.formData.id)
        if (index !== -1) {
          this.positions[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        name: '',
        code: '',
        order: 0,
        remark: '',
        status: '启用',
        createTime: ''
      }
    }
  }
}
</script>

<style scoped>
.position-management {
  height: 100%;
}
.breadcrumb {
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}
.page-header {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}
.page-header h2 {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
}
.filter-bar {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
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
.action-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.action-buttons button {
  padding: 8px 15px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}
th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}
th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
}
.action-link {
  margin-right: 10px;
  text-decoration: none;
  font-size: 16px;
}
.pagination {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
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
  width: 800px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: visible;
}
.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
}
.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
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
.counter {
  display: flex;
  align-items: center;
  gap: 5px;
}
.counter input {
  flex: 1;
  text-align: center;
}
.counter-btn {
  min-width: 30px;
  height: 30px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>