<template>
  <div class="department-management">
    <div class="breadcrumb">
      账户管理 > 部门管理
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="departmentName">部门名称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" v-model="searchKeyword" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
    </div>
    <div class="action-buttons">
      <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
    </div>
    <table>
      <thead>
        <tr>
          <th>部门名称</th>
          <th>领班/拉长</th>
          <th>显示顺序</th>
          <th>状态</th>
          <th>创建日期</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="department in departments.filter(dept => dept.parentId === 0)" :key="department.id">
          <tr>
            <td>
              <div class="tree-node-content">
                <span v-if="hasChildren(department.id)" class="tree-toggle" @click="toggleNode(department.id)">
                  {{ expandedNodes.has(department.id) ? '▼' : '▶' }}
                </span>
                <span v-else class="tree-toggle-placeholder"></span>
                <span class="tree-node-name">{{ department.name }}</span>
              </div>
            </td>
            <td>{{ department.manager || '' }}</td>
            <td>{{ department.displayOrder || 0 }}</td>
            <td>{{ department.status || '正常' }}</td>
            <td>{{ department.createDate || '' }}</td>
            <td>
              <a href="#" class="action-link" @click.prevent="editDepartment(department)">✏️</a>
              <a href="#" class="action-link" @click.prevent="deleteDepartment(department.id)">🗑️</a>
            </td>
          </tr>
          <template v-if="expandedNodes.has(department.id) && hasChildren(department.id)">
            <template v-for="child in getChildren(department.id)" :key="child.id">
              <tr class="tree-child">
                <td>
                  <div class="tree-node-content">
                    <span class="tree-indent"></span>
                    <span v-if="hasChildren(child.id)" class="tree-toggle" @click="toggleNode(child.id)">
                      {{ expandedNodes.has(child.id) ? '▼' : '▶' }}
                    </span>
                    <span v-else class="tree-toggle-placeholder"></span>
                    <span class="tree-node-name">{{ child.name }}</span>
                  </div>
                </td>
                <td>{{ child.manager || '' }}</td>
                <td>{{ child.displayOrder || 0 }}</td>
                <td>{{ child.status || '正常' }}</td>
                <td>{{ child.createDate || '' }}</td>
                <td>
                  <a href="#" class="action-link" @click.prevent="editDepartment(child)">✏️</a>
                  <a href="#" class="action-link" @click.prevent="deleteDepartment(child.id)">🗑️</a>
                </td>
              </tr>
              <template v-if="expandedNodes.has(child.id) && hasChildren(child.id)">
                <tr v-for="grandchild in getChildren(child.id)" :key="grandchild.id" class="tree-child tree-grandchild">
                  <td>
                    <div class="tree-node-content">
                      <span class="tree-indent"></span>
                      <span class="tree-indent"></span>
                      <span class="tree-node-name">{{ grandchild.name }}</span>
                    </div>
                  </td>
                  <td>{{ grandchild.manager || '' }}</td>
                  <td>{{ grandchild.displayOrder || 0 }}</td>
                  <td>{{ grandchild.status || '正常' }}</td>
                  <td>{{ grandchild.createDate || '' }}</td>
                  <td>
                    <a href="#" class="action-link" @click.prevent="editDepartment(grandchild)">✏️</a>
                    <a href="#" class="action-link" @click.prevent="deleteDepartment(grandchild.id)">🗑️</a>
                  </td>
                </tr>
              </template>
            </template>
          </template>
        </template>
      </tbody>
    </table>
    <div class="pagination">
      <span class="page-info">共 9 条</span>
      <button class="btn" disabled>上一页</button>
      <button class="btn active">1</button>
      <button class="btn" disabled>下一页</button>
      <select class="page-size">
        <option value="10">10条/页</option>
        <option value="20">20条/页</option>
        <option value="50">50条/页</option>
      </select>
    </div>
    <!-- 添加部门表单 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveDepartment">
          <div class="form-row">
            <div class="form-group">
              <label for="parentOrganization">* 上级机构：</label>
              <TreeSelect v-model="formData.parentOrganization" :treeData="departments" />
            </div>
            <div class="form-group">
              <label for="name">* 部门名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入部门名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="manager">领班/拉长：</label>
              <select id="manager" v-model="formData.manager">
                <option value="">请选择</option>
                <option value="管理员">管理员</option>
              </select>
            </div>
            <div class="form-group">
              <label for="displayOrder">* 显示顺序：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseOrder">-</button>
                <input type="number" id="displayOrder" v-model="formData.displayOrder" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseOrder">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">联系电话：</label>
              <input type="text" id="phone" v-model="formData.phone" placeholder="请输入联系电话" />
            </div>
            <div class="form-group">
              <label for="email">邮箱：</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入邮箱" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="status">* 状态：</label>
              <select id="status" v-model="formData.status" required>
                <option value="">请选择</option>
                <option value="正常">正常</option>
                <option value="禁用">禁用</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 编辑部门表单 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="saveDepartment">
          <div class="form-row">
            <div class="form-group">
              <label for="parentOrganization">* 上级机构：</label>
              <TreeSelect v-model="formData.parentOrganization" :treeData="departments" />
            </div>
            <div class="form-group">
              <label for="name">* 部门名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入部门名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="manager">领班/拉长：</label>
              <select id="manager" v-model="formData.manager">
                <option value="">请选择</option>
                <option value="管理员">管理员</option>
              </select>
            </div>
            <div class="form-group">
              <label for="displayOrder">* 显示顺序：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseOrder">-</button>
                <input type="number" id="displayOrder" v-model="formData.displayOrder" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseOrder">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">联系电话：</label>
              <input type="text" id="phone" v-model="formData.phone" placeholder="请输入联系电话" />
            </div>
            <div class="form-group">
              <label for="email">邮箱：</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入邮箱" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="status">* 状态：</label>
              <select id="status" v-model="formData.status" required>
                <option value="">请选择</option>
                <option value="正常">正常</option>
                <option value="禁用">禁用</option>
              </select>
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
import TreeSelect from '../../components/TreeSelect.vue'

export default {
  name: 'DepartmentManagement',
  components: {
    TreeSelect
  },
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      formData: {
        id: '',
        name: '',
        parentOrganization: '',
        manager: '',
        displayOrder: 0,
        phone: '',
        email: '',
        status: '正常',
        createDate: ''
      },
      departments: [
        { id: 1, name: '部门1', parentId: 0, manager: '管理员', displayOrder: 0, status: '正常', createDate: '2026-03-31 11:26:04' },
        { id: 2, name: '部门11', parentId: 1, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:18' },
        { id: 3, name: '部门12', parentId: 1, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:18' },
        { id: 7, name: '部门111', parentId: 2, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:18' },
        { id: 8, name: '部门112', parentId: 2, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:18' },
        { id: 4, name: '部门2', parentId: 0, manager: '管理员', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:21:36' },
        { id: 5, name: '部门22', parentId: 4, manager: '管理员', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:50' },
        { id: 9, name: '部门221', parentId: 5, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:20:50' },
        { id: 6, name: '部门3', parentId: 0, manager: '', displayOrder: 0, status: '正常', createDate: '2026-04-03 14:22:30' }
      ],
      expandedNodes: new Set([1, 4])
    }
  },
  methods: {
    editDepartment(department) {
      this.formData = { ...department }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteDepartment(id) {
      if (confirm('确定要删除该部门吗？')) {
        this.departments = this.departments.filter(dept => dept.id !== id)
      }
    },
    increaseOrder() {
      this.formData.displayOrder++
    },
    decreaseOrder() {
      if (this.formData.displayOrder > 0) {
        this.formData.displayOrder--
      }
    },
    saveDepartment() {
      if (this.showAddForm) {
        // 添加新部门
        const newDepartment = {
          id: this.departments.length + 1,
          ...this.formData,
          createDate: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }
        this.departments.push(newDepartment)
      } else if (this.showEditForm) {
        // 编辑现有部门
        const index = this.departments.findIndex(dept => dept.id === this.formData.id)
        if (index !== -1) {
          this.departments[index] = { ...this.formData }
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
        parentOrganization: '',
        manager: '',
        displayOrder: 0,
        phone: '',
        email: '',
        status: '正常',
        createDate: ''
      }
    },
    toggleNode(id) {
      if (this.expandedNodes.has(id)) {
        this.expandedNodes.delete(id)
      } else {
        this.expandedNodes.add(id)
      }
    },
    hasChildren(id) {
      return this.departments.some(dept => dept.parentId === id)
    },
    getChildren(id) {
      return this.departments.filter(dept => dept.parentId === id)
    },
    buildDepartmentTree() {
      const tree = []
      const rootDepts = this.departments.filter(dept => dept.parentId === 0)
      
      const buildTree = (depts, level = 0) => {
        depts.forEach(dept => {
          tree.push({
            id: dept.id,
            name: '  '.repeat(level) + dept.name,
            level
          })
          const children = this.getChildren(dept.id)
          if (children.length > 0) {
            buildTree(children, level + 1)
          }
        })
      }
      
      buildTree(rootDepts)
      return tree
    }
  }
}
</script>

<style scoped>
.department-management {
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
.tree-node-content {
  display: flex;
  align-items: center;
}
.tree-node-name {
  flex: 1;
}
.tree-toggle {
  display: inline-block;
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  cursor: pointer;
  font-size: 12px;
  user-select: none;
  margin-right: 5px;
}
.tree-toggle-placeholder {
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-right: 5px;
}
.tree-indent {
  display: inline-block;
  width: 30px;
}
.tree-child {
  background-color: #f9f9f9;
}
.tree-grandchild {
  background-color: #f0f0f0;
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
  display: inline-block;
  font-size: 14px;
  font-weight: bold;
  min-width: 100px;
}
.form-group input,
.form-group select,
.form-group .tree-select {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
  height: 32px;
  font-size: 14px;
  color: #333;
}

.form-group .tree-select {
  padding: 0;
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