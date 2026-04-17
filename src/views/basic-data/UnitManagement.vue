<template>
  <div class="unit-management">
    <div class="breadcrumb">
      基础数据 > 计量单位
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <label>单位编码：</label>
        <input type="text" placeholder="请输入单位编码" class="filter-input" v-model="filterForm.code" />
      </div>
      <div class="filter-item">
        <label>单位名称：</label>
        <input type="text" placeholder="请输入单位名称" class="filter-input" v-model="filterForm.name" />
      </div>
      <button class="btn btn-primary" @click="search">查询</button>
      <button class="btn" @click="reset">重置</button>
    </div>
    <div class="action-buttons">
      <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
    </div>
    <table>
      <thead>
        <tr>
          <th><input type="checkbox" /></th>
          <th>单位编码</th>
          <th>单位名称</th>
          <th>是否主单位</th>
          <th>与主单位换算比例</th>
          <th>是否启用</th>
          <th>备注</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="unit in units" :key="unit.id">
          <td><input type="checkbox" /></td>
          <td>{{ unit.code }}</td>
          <td>{{ unit.name }}</td>
          <td>{{ unit.isMain ? '是' : '否' }}</td>
          <td>{{ unit.conversionRatio || '' }}</td>
          <td>{{ unit.isEnabled ? '是' : '否' }}</td>
          <td>{{ unit.remark || '' }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editUnit(unit)">✏️</a>
            <a href="#" class="action-link" @click.prevent="deleteUnit(unit.id)">🗑️</a>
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
    <!-- 添加弹窗 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveUnit">
          <div class="form-group">
            <label for="code">* 单位编码：</label>
            <input type="text" id="code" v-model="formData.code" placeholder="请输入单位编码" required />
          </div>
          <div class="form-group">
            <label for="name">* 单位名称：</label>
            <input type="text" id="name" v-model="formData.name" placeholder="请输入单位名称" required />
          </div>
          <div class="form-group">
            <label>* 是否主单位：</label>
            <div class="radio-group">
              <label><input type="radio" v-model="formData.isMain" :value="true" /> 是</label>
              <label><input type="radio" v-model="formData.isMain" :value="false" /> 否</label>
            </div>
          </div>
          <div v-if="!formData.isMain" class="form-group">
            <label>主单位：</label>
            <select v-model="formData.mainUnit" class="form-control">
              <option value="">请选择</option>
              <option v-for="unit in mainUnits" :key="unit.id" :value="unit.id">{{ unit.name }}</option>
            </select>
          </div>
          <div v-if="!formData.isMain" class="form-group">
            <label>与主单位换算比例：</label>
            <div class="counter">
              <button type="button" class="btn counter-btn" @click="decreaseRatio">-</button>
              <input type="number" v-model="formData.conversionRatio" min="0" class="form-control" />
              <button type="button" class="btn counter-btn" @click="increaseRatio">+</button>
            </div>
          </div>
          <div class="form-group">
            <label>* 是否启用：</label>
            <div class="radio-group">
              <label><input type="radio" v-model="formData.isEnabled" value="true" /> 是</label>
              <label><input type="radio" v-model="formData.isEnabled" value="false" /> 否</label>
            </div>
          </div>
          <div class="form-group">
            <label for="remark">备注：</label>
            <input type="text" id="remark" v-model="formData.remark" placeholder="请输入备注" />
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
        <form @submit.prevent="saveUnit">
          <div class="form-group">
            <label for="code">* 单位编码：</label>
            <input type="text" id="code" v-model="formData.code" placeholder="请输入单位编码" disabled />
          </div>
          <div class="form-group">
            <label for="name">* 单位名称：</label>
            <input type="text" id="name" v-model="formData.name" placeholder="请输入单位名称" required />
          </div>
          <div class="form-group">
            <label>* 是否主单位：</label>
            <div class="radio-group">
              <label><input type="radio" v-model="formData.isMain" :value="true" /> 是</label>
              <label><input type="radio" v-model="formData.isMain" :value="false" /> 否</label>
            </div>
          </div>
          <div v-if="!formData.isMain" class="form-group">
            <label>主单位：</label>
            <select v-model="formData.mainUnit" class="form-control">
              <option value="">请选择</option>
              <option v-for="unit in mainUnits" :key="unit.id" :value="unit.id">{{ unit.name }}</option>
            </select>
          </div>
          <div v-if="!formData.isMain" class="form-group">
            <label>与主单位换算比例：</label>
            <div class="counter">
              <button type="button" class="btn counter-btn" @click="decreaseRatio">-</button>
              <input type="number" v-model="formData.conversionRatio" min="0" class="form-control" />
              <button type="button" class="btn counter-btn" @click="increaseRatio">+</button>
            </div>
          </div>
          <div class="form-group">
            <label>* 是否启用：</label>
            <div class="radio-group">
              <label><input type="radio" v-model="formData.isEnabled" value="true" /> 是</label>
              <label><input type="radio" v-model="formData.isEnabled" value="false" /> 否</label>
            </div>
          </div>
          <div class="form-group">
            <label for="remark">备注：</label>
            <input type="text" id="remark" v-model="formData.remark" placeholder="请输入备注" />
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
      <div class="modal-content delete-confirm">
        <h3>确认</h3>
        <p>确定删除这条名称吗？</p>
        <div class="form-actions">
          <button type="button" class="btn" @click="showDeleteConfirm = false">取消</button>
          <button type="button" class="btn btn-primary" @click="confirmDelete">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UnitManagement',
  data() {
    return {
      filterForm: {
        code: '',
        name: ''
      },
      showAddForm: false,
      showEditForm: false,
      showDeleteConfirm: false,
      formData: {
        id: '',
        code: '',
        name: '',
        isMain: true,
        mainUnit: '',
        isEnabled: true,
        conversionRatio: 0,
        remark: ''
      },
      units: [
        { id: 1, code: '01', name: '件', isMain: true, isEnabled: true, remark: '' }
      ],
      mainUnits: [
        { id: 1, code: '01', name: '件', isMain: true, isEnabled: true, remark: '' }
      ],
      deleteId: null
    }
  },
  methods: {
    search() {
      console.log('查询', this.filterForm);
    },
    reset() {
      this.filterForm = {
        code: '',
        name: ''
      };
    },
    editUnit(unit) {
      this.formData = { ...unit };
      this.showEditForm = true;
      this.showAddForm = false;
    },
    deleteUnit(id) {
      this.deleteId = id;
      this.showDeleteConfirm = true;
    },
    confirmDelete() {
      if (this.deleteId) {
        this.units = this.units.filter(unit => unit.id !== this.deleteId);
        this.showDeleteConfirm = false;
        this.deleteId = null;
      }
    },
    saveUnit() {
      if (this.showAddForm) {
        // 添加新单位
        const newUnit = {
          id: this.units.length + 1,
          ...this.formData
        };
        this.units.push(newUnit);
      } else if (this.showEditForm) {
        // 编辑现有单位
        const index = this.units.findIndex(unit => unit.id === this.formData.id);
        if (index !== -1) {
          this.units[index] = { ...this.formData };
        }
      }
      this.cancelForm();
    },
    decreaseRatio() {
      if (this.formData.conversionRatio > 0) {
        this.formData.conversionRatio--;
      }
    },
    increaseRatio() {
      this.formData.conversionRatio++;
    },
    cancelForm() {
      this.showAddForm = false;
      this.showEditForm = false;
      this.formData = {
        id: '',
        code: '',
        name: '',
        isMain: true,
        mainUnit: '',
        isEnabled: true,
        conversionRatio: 0,
        remark: ''
      };
    }
  }
}
</script>

<style scoped>
.unit-management {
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
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}
.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}
.filter-item label {
  font-weight: bold;
  font-size: 14px;
}
.filter-input {
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  width: 150px;
}
.action-buttons {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}
.action-buttons button {
  padding: 8px 15px;
}
button {
  padding: 8px 15px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
}
.btn-primary {
  background-color: #1890ff;
  color: white;
  border-color: #1890ff;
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
  width: 600px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: visible;
}
.delete-confirm {
  width: 400px;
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
.form-group input {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
}
.form-group.full-width {
  flex: 1;
  min-width: 100%;
}
.form-group input:disabled {
  background-color: #f5f5f5;
  cursor: not-allowed;
}
.radio-group {
  display: flex;
  gap: 20px;
}
.radio-group label {
  font-weight: normal;
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 0;
}
.form-control {
  width: 100%;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
}
.counter {
  display: flex;
  align-items: center;
  gap: 5px;
}
.counter .form-control {
  flex: 1;
  text-align: center;
  width: 100px;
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