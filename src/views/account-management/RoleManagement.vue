<template>
  <div class="role-management">
    <div class="breadcrumb">
      账户管理 > 角色管理
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="name">名称</option>
          <option value="identifier">标识</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" v-model="searchKeyword" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th>标识</th>
          <th>名称</th>
          <th>类型</th>
          <th>标识</th>
          <th>备注</th>
          <th>状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="role in roles" :key="role.id">
          <td>{{ role.id }}</td>
          <td>{{ role.name }}</td>
          <td>{{ role.type || '系统创建' }}</td>
          <td>{{ role.identifier }}</td>
          <td>{{ role.remark || '系统自动生成' }}</td>
          <td>{{ role.status ? '启用' : '禁用' }}</td>
          <td>{{ role.createTime }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editRole(role)">✏️</a>
            <a href="#" class="action-link" @click.prevent="deleteRole(role.id)">🗑️</a>
            <a href="#" class="action-link" @click.prevent="assignPermissions(role)">🔒</a>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="pagination">
      <span class="page-info">共 2 条</span>
      <button class="btn" disabled>上一页</button>
      <button class="btn active">1</button>
      <button class="btn" disabled>下一页</button>
      <select class="page-size">
        <option value="10">10条/页</option>
        <option value="20">20条/页</option>
        <option value="50">50条/页</option>
      </select>
    </div>
    <!-- 添加/编辑角色表单 -->
    <div v-if="showAddForm || showEditForm" class="modal">
      <div class="modal-content">
        <h3>{{ showAddForm ? '添加' : '修改' }}</h3>
        <form @submit.prevent="saveRole">
          <div class="form-row">
            <div class="form-group">
              <label for="name">* 名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" required />
            </div>
            <div class="form-group">
              <label for="identifier">* 标识：</label>
              <input type="text" id="identifier" v-model="formData.identifier" placeholder="请输入标识" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="displayOrder">* 显示顺序：</label>
              <input type="number" id="displayOrder" v-model="formData.displayOrder" placeholder="请输入显示顺序" required />
            </div>
            <div class="form-group">
              <label for="status">* 状态：</label>
              <select id="status" v-model="formData.status" required>
                <option value="">请选择</option>
                <option value="true">启用</option>
                <option value="false">禁用</option>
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
    <!-- 权限分配弹窗 -->
    <div v-if="showPermissionModal" class="modal">
      <div class="modal-content permission-modal">
        <h3>菜单权限详情</h3>
        <div class="permission-header">
          <div class="permission-info">
            <div class="info-item">
              <label>角色名称：</label>
              <input type="text" v-model="selectedRole.name" readonly />
            </div>
            <div class="info-item">
              <label>角色标识：</label>
              <input type="text" v-model="selectedRole.identifier" readonly />
            </div>
          </div>
        </div>
        <div class="permission-controls">
          <div class="control-item">
            <label>全选/全不选</label>
            <div class="toggle-switch">
              <span>否</span>
              <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
              <span>是</span>
            </div>
          </div>
          <div class="control-item">
            <label>全部展开/折叠</label>
            <div class="toggle-switch">
              <span>折叠</span>
              <input type="checkbox" v-model="expandAll" @change="toggleExpandAll" />
              <span>展开</span>
            </div>
          </div>
        </div>
        <div class="permission-tree">
          <div class="tree-container">
            <div v-for="menu in menuTree" :key="menu.id" class="menu-item">
              <div class="menu-header">
                  <span v-if="menu.children && menu.children.length > 0" class="expand-icon" @click="toggleExpand(menu)">{{ menu.expanded ? '▼' : '▶' }}</span>
                  <span v-else class="expand-icon placeholder"></span>
                  <input type="checkbox" :id="'menu-' + menu.id" v-model="menu.checked" @change="toggleMenu(menu)" />
                  <label :for="'menu-' + menu.id">{{ menu.name }}</label>
                </div>
              <div v-if="menu.expanded && menu.children && menu.children.length > 0" class="submenu">
                <div v-for="submenu in menu.children" :key="submenu.id" class="menu-item">
                  <div class="menu-header">
                    <span v-if="submenu.children && submenu.children.length > 0" class="expand-icon" @click="toggleExpand(submenu)">{{ submenu.expanded ? '▼' : '▶' }}</span>
                    <span v-else class="expand-icon placeholder"></span>
                    <input type="checkbox" :id="'submenu-' + submenu.id" v-model="submenu.checked" @change="toggleMenu(submenu)" />
                    <label :for="'submenu-' + submenu.id">{{ submenu.name }}</label>
                  </div>
                  <div v-if="submenu.expanded && submenu.children && submenu.children.length > 0" class="submenu">
                    <div v-for="subsubmenu in submenu.children" :key="subsubmenu.id" class="menu-item">
                      <div class="menu-header">
                        <span class="expand-icon placeholder"></span>
                        <input type="checkbox" :id="'subsubmenu-' + subsubmenu.id" v-model="subsubmenu.checked" />
                        <label :for="'subsubmenu-' + subsubmenu.id">{{ subsubmenu.name }}</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showPermissionModal = false">取消</button>
          <button type="button" class="btn btn-primary" @click="savePermissions">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RoleManagement',
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      showPermissionModal: false,
      selectedRole: null,
      selectAll: false,
      expandAll: false,
      formData: {
        id: '',
        name: '',
        identifier: '',
        displayOrder: 0,
        status: true,
        remark: '',
        createTime: ''
      },
      roles: [
        { id: 445, name: 't1', type: '', identifier: 'a1', remark: '', status: true, createTime: '2025-12-13 17:18:15' },
        { id: 446, name: '租户管理员', type: '系统创建', identifier: 'tenant_admin', remark: '系统自动生成', status: true, createTime: '2025-12-10 19:20:17' }
      ],
      menuTree: [
        {
          id: 1,
          name: 'eSOP',
          checked: true,
          expanded: true,
          children: [
            {
              id: 11,
              name: '账户管理',
              checked: true,
              expanded: true,
              children: [
                {
                  id: 111,
                  name: '租户管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1111, name: '查看', checked: true },
                    { id: 1112, name: '新增', checked: true },
                    { id: 1113, name: '编辑', checked: true },
                    { id: 1114, name: '删除', checked: true }
                  ]
                },
                {
                  id: 112,
                  name: '角色管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1121, name: '查看', checked: true },
                    { id: 1122, name: '新增', checked: true },
                    { id: 1123, name: '编辑', checked: true },
                    { id: 1124, name: '删除', checked: true }
                  ]
                },
                {
                  id: 113,
                  name: '用户管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1131, name: '查看', checked: true },
                    { id: 1132, name: '新增', checked: true },
                    { id: 1133, name: '编辑', checked: true },
                    { id: 1134, name: '删除', checked: true }
                  ]
                },
                {
                  id: 114,
                  name: '部门管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1141, name: '查看', checked: true },
                    { id: 1142, name: '新增', checked: true },
                    { id: 1143, name: '编辑', checked: true },
                    { id: 1144, name: '删除', checked: true }
                  ]
                },
                {
                  id: 115,
                  name: '岗位管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1151, name: '查看', checked: true },
                    { id: 1152, name: '新增', checked: true },
                    { id: 1153, name: '编辑', checked: true },
                    { id: 1154, name: '删除', checked: true }
                  ]
                }
              ]
            },
            {
              id: 12,
              name: '平板管理',
              checked: true,
              expanded: true,
              children: [
                {
                  id: 121,
                  name: '租户设备',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1211, name: '查看', checked: true },
                    { id: 1212, name: '新增', checked: true },
                    { id: 1213, name: '编辑', checked: true },
                    { id: 1214, name: '删除', checked: true }
                  ]
                }
              ]
            },
            {
              id: 13,
              name: '基础数据',
              checked: true,
              expanded: true,
              children: [
                {
                  id: 131,
                  name: '计量单位',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1311, name: '查看', checked: true },
                    { id: 1312, name: '新增', checked: true },
                    { id: 1313, name: '编辑', checked: true },
                    { id: 1314, name: '删除', checked: true }
                  ]
                },
                {
                  id: 132,
                  name: '规格书管理',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1321, name: '查看', checked: true },
                    { id: 1322, name: '新增', checked: true },
                    { id: 1323, name: '编辑', checked: true },
                    { id: 1324, name: '删除', checked: true }
                  ]
                },
                {
                  id: 133,
                  name: '物料分类',
                  checked: true,
                  expanded: true,
                  children: [
                    { id: 1331, name: '查看', checked: true },
                    { id: 1332, name: '新增', checked: true },
                    { id: 1333, name: '编辑', checked: true },
                    { id: 1334, name: '删除', checked: true }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },
  methods: {
    editRole(role) {
      this.formData = {
        ...role,
        displayOrder: role.displayOrder || 0
      }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteRole(id) {
      if (confirm('确定要删除该角色吗？')) {
        this.roles = this.roles.filter(role => role.id !== id)
      }
    },
    assignPermissions(role) {
      this.selectedRole = { ...role }
      this.showPermissionModal = true
    },
    saveRole() {
      if (this.showAddForm) {
        // 添加新角色
        const newRole = {
          id: this.roles.length + 1,
          ...this.formData,
          createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }
        this.roles.push(newRole)
      } else if (this.showEditForm) {
        // 编辑现有角色
        const index = this.roles.findIndex(role => role.id === this.formData.id)
        if (index !== -1) {
          this.roles[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    savePermissions() {
      // 保存权限分配
      console.log('保存权限分配:', this.selectedRole.name, this.menuTree)
      this.showPermissionModal = false
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        name: '',
        identifier: '',
        displayOrder: 0,
        status: true,
        remark: '',
        createTime: ''
      }
    },
    toggleSelectAll() {
      this.menuTree.forEach(menu => {
        menu.checked = this.selectAll
        if (menu.children) {
          menu.children.forEach(submenu => {
            submenu.checked = this.selectAll
          })
        }
      })
    },
    toggleExpandAll() {
      this.menuTree.forEach(menu => {
        menu.expanded = this.expandAll
      })
    },
    toggleMenu(menu) {
      this.toggleMenuRecursive(menu, menu.checked)
    },
    toggleMenuRecursive(menu, checked) {
      if (menu.children) {
        menu.children.forEach(child => {
          child.checked = checked
          this.toggleMenuRecursive(child, checked)
        })
      }
    },
    toggleExpand(menu) {
      menu.expanded = !menu.expanded
    }
  }
}
</script>

<style scoped>
.role-management {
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
.permission-modal {
  width: 700px;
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
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.permission-header {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e8e8e8;
}
.permission-info {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
}
.info-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.info-item input {
  width: 200px;
  background-color: #f5f5f5;
}
.permission-controls {
  margin: 20px 0;
  padding: 15px;
  background-color: #f5f5f5;
  border-radius: 4px;
  display: flex;
  gap: 30px;
}
.control-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.control-item label {
  font-weight: bold;
  cursor: default;
}
.toggle-switch {
  display: flex;
  align-items: center;
  gap: 10px;
}
.toggle-switch input[type="checkbox"] {
  position: relative;
  width: 40px;
  height: 20px;
  -webkit-appearance: none;
  background: #ccc;
  outline: none;
  border-radius: 10px;
  transition: .4s;
  cursor: pointer;
}
.toggle-switch input:checked[type="checkbox"] {
  background: #1890ff;
}
.toggle-switch input[type="checkbox"]::before {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  top: 2px;
  left: 2px;
  transition: .4s;
}
.toggle-switch input:checked[type="checkbox"]::before {
  left: 22px;
}
.permission-tree {
  margin: 20px 0;
  padding: 15px;
  background-color: #f9f9f9;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
}
.tree-container {
  max-height: 300px;
  overflow-y: auto;
}
.menu-item {
  margin-bottom: 5px;
}
.menu-header {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 0;
}
.menu-header input {
  margin: 0;
  width: 16px;
  height: 16px;
}
.expand-icon {
  cursor: pointer;
  font-size: 12px;
  color: #999;
  width: 16px;
  text-align: center;
}
.submenu {
  margin-left: 20px;
  margin-top: 3px;
}
</style>