<template>
  <div class="user-management">
    <div class="breadcrumb">
      账户管理 > 用户管理
    </div>

    <div class="filter-bar">
      <div class="filter-item">
            <select class="filter-select">
              <option value="username">账号</option>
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
          <th>账号</th>
          <th>名称</th>
          <th>工号</th>
          <th>图片</th>
          <th>人脸注册</th>
          <th>手机号码</th>
          <th>身份证</th>
          <th>部门名称</th>
          <th>性别</th>
          <th>签到码</th>
          <th>邮箱</th>
          <th>创建时间</th>
          <th>就职状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.username }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.employeeId || '' }}</td>
          <td>{{ user.photo ? '有' : '无' }}</td>
          <td>{{ user.faceRegistered ? '是' : '否' }}</td>
          <td>{{ user.phone || '' }}</td>
          <td>{{ user.idCard || '' }}</td>
          <td>{{ user.department || '部门' }}</td>
          <td>{{ user.gender || '男' }}</td>
          <td>{{ user.signCode || '' }}</td>
          <td>{{ user.email || '' }}</td>
          <td>{{ user.createTime }}</td>
          <td>{{ user.employmentStatus || '正常' }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editUser(user)">✏️</a>
            <a href="#" class="action-link" @click.prevent="deleteUser(user.id)">🗑️</a>
            <a href="#" class="action-link" @click.prevent="assignPermission(user)">🔒</a>
            <a href="#" class="action-link" @click.prevent="resetPassword(user)">🔑</a>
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
    <!-- 添加用户表单 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveUser">
          <div class="form-row">
            <div class="form-group">
              <label for="username">* 账号：</label>
              <input type="text" id="username" v-model="formData.username" placeholder="请输入账号" required />
            </div>
            <div class="form-group">
              <label for="password">* 密码：</label>
              <input type="password" id="password" v-model="formData.password" placeholder="请输入密码" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="name">* 名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" required />
            </div>
            <div class="form-group">
              <label for="employeeId">* 工号：</label>
              <input type="text" id="employeeId" v-model="formData.employeeId" placeholder="请输入工号" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="idCard">* 身份证：</label>
              <input type="text" id="idCard" v-model="formData.idCard" placeholder="请输入身份证" required />
            </div>
            <div class="form-group">
              <label for="phone">* 手机号码：</label>
              <input type="text" id="phone" v-model="formData.phone" placeholder="请输入手机号码" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="email">* 邮箱：</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入邮箱" required />
            </div>
            <div class="form-group">
              <label for="gender">* 性别：</label>
              <select id="gender" v-model="formData.gender" required>
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="department">* 部门名称：</label>
              <select id="department" v-model="formData.department" required>
                <option value="">请选择</option>
                <option value="部门1">部门1</option>
                <option value="部门2">部门2</option>
              </select>
            </div>
            <div class="form-group">
              <label for="position">* 岗位：</label>
              <select id="position" v-model="formData.position" required>
                <option value="">请选择</option>
                <option value="岗位1">岗位1</option>
                <option value="岗位2">岗位2</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="signCode">* 签到码：</label>
              <input type="text" id="signCode" v-model="formData.signCode" placeholder="请输入签到码" required />
            </div>
            <div class="form-group">
              <label for="employmentStatus">* 就职状态：</label>
              <select id="employmentStatus" v-model="formData.employmentStatus" required>
                <option value="">请选择</option>
                <option value="正常">正常</option>
                <option value="离职">离职</option>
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
    <!-- 编辑用户表单 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="saveUser">
          <div class="form-row">
            <div class="form-group">
              <label for="username">* 账号：</label>
              <input type="text" id="username" v-model="formData.username" readonly />
            </div>
            <div class="form-group">
              <label for="name">* 名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="employeeId">工号：</label>
              <input type="text" id="employeeId" v-model="formData.employeeId" placeholder="请输入工号" />
            </div>
            <div class="form-group">
              <label for="idCard">身份证：</label>
              <input type="text" id="idCard" v-model="formData.idCard" placeholder="请输入身份证" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">手机号码：</label>
              <input type="text" id="phone" v-model="formData.phone" placeholder="请输入手机号码" />
            </div>
            <div class="form-group">
              <label for="email">邮箱：</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入邮箱" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="gender">性别：</label>
              <select id="gender" v-model="formData.gender">
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
            <div class="form-group">
              <label for="department">部门名称：</label>
              <select id="department" v-model="formData.department">
                <option value="">请选择</option>
                <option value="部门1">部门1</option>
                <option value="部门2">部门2</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="position">岗位：</label>
              <select id="position" v-model="formData.position">
                <option value="">请选择</option>
                <option value="岗位1">岗位1</option>
                <option value="岗位2">岗位2</option>
              </select>
            </div>
            <div class="form-group">
              <label for="signCode">签到码：</label>
              <input type="text" id="signCode" v-model="formData.signCode" placeholder="请输入签到码" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="employmentStatus">就职状态：</label>
              <select id="employmentStatus" v-model="formData.employmentStatus">
                <option value="">请选择</option>
                <option value="正常">正常</option>
                <option value="离职">离职</option>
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
    <!-- 权限分配弹窗 -->
    <div v-if="showPermissionModal" class="modal">
      <div class="modal-content">
        <h3>权限</h3>
        <form @submit.prevent="savePermission">
          <div class="form-row">
            <div class="form-group">
              <label for="permission-username">账号：</label>
              <input type="text" id="permission-username" v-model="permissionData.username" readonly />
            </div>
            <div class="form-group">
              <label for="permission-name">名称：</label>
              <input type="text" id="permission-name" v-model="permissionData.name" placeholder="请输入名称" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="permission-role">权限：</label>
              <select id="permission-role" v-model="permissionData.role" required>
                <option value="">请选择</option>
                <option value="t1">t1</option>
                <option value="t2">t2</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showPermissionModal = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 重置密码弹窗 -->
    <div v-if="showResetPasswordModal" class="modal">
      <div class="modal-content">
        <h3>重置密码</h3>
        <form @submit.prevent="saveResetPassword">
          <div class="form-group">
            <label for="new-password">请输入密码：</label>
            <input type="password" id="new-password" v-model="resetPasswordData.password" required />
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showResetPasswordModal = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserManagement',
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      showPermissionModal: false,
      showResetPasswordModal: false,
      formData: {
        id: '',
        username: '',
        password: '',
        name: '',
        employeeId: '',
        idCard: '',
        phone: '',
        email: '',
        gender: '',
        department: '',
        position: '',
        signCode: '',
        employmentStatus: '',
        faceRegistered: false,
        photo: false,
        createTime: ''
      },
      permissionData: {
        username: '',
        name: '',
        role: ''
      },
      resetPasswordData: {
        password: ''
      },
      users: [
        { id: 1, username: 'test2', name: '', employeeId: '', photo: false, faceRegistered: false, phone: '', idCard: '', department: '部门', gender: '男', signCode: '', email: '', createTime: '2026-03-31 14:46:46', employmentStatus: '正常' },
        { id: 2, username: 'zyddm', name: '管理员', employeeId: '', photo: false, faceRegistered: false, phone: '', idCard: '', department: '未知', gender: '', signCode: '', email: '', createTime: '2025-12-15 11:57:34', employmentStatus: '正常' }
      ]
    }
  },
  methods: {
    editUser(user) {
      this.formData = { ...user }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteUser(id) {
      if (confirm('确定要删除该用户吗？')) {
        this.users = this.users.filter(user => user.id !== id)
      }
    },
    assignPermission(user) {
      this.permissionData = {
        username: user.username,
        name: user.name,
        role: ''
      }
      this.showPermissionModal = true
    },
    resetPassword(user) {
      this.resetPasswordData = {
        password: ''
      }
      this.showResetPasswordModal = true
    },
    saveUser() {
      if (this.showAddForm) {
        // 添加新用户
        const newUser = {
          id: this.users.length + 1,
          ...this.formData,
          faceRegistered: false,
          photo: false,
          createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }
        this.users.push(newUser)
      } else if (this.showEditForm) {
        // 编辑现有用户
        const index = this.users.findIndex(user => user.id === this.formData.id)
        if (index !== -1) {
          this.users[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    savePermission() {
      // 保存权限分配
      console.log('保存权限分配:', this.permissionData)
      this.showPermissionModal = false
    },
    saveResetPassword() {
      // 保存密码重置
      console.log('重置密码:', this.resetPasswordData.password)
      this.showResetPasswordModal = false
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        username: '',
        password: '',
        name: '',
        employeeId: '',
        idCard: '',
        phone: '',
        email: '',
        gender: '',
        department: '',
        position: '',
        signCode: '',
        employmentStatus: '',
        faceRegistered: false,
        photo: false,
        createTime: ''
      }
    }
  }
}
</script>

<style scoped>
.user-management {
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
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>