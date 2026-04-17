<template>
  <div class="tenant-management">
    <div class="breadcrumb">
      账户管理 > 租户管理
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="name">名称</option>
          <option value="customerName">客户名称</option>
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
          <th>名称</th>
          <th>联系人</th>
          <th>客户名称</th>
          <th>租户状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="tenant in tenants" :key="tenant.id">
          <td>{{ tenant.name }}</td>
          <td>{{ tenant.contact }}</td>
          <td>{{ tenant.customerName }}</td>
          <td>{{ tenant.status ? '启用' : '禁用' }}</td>
          <td>{{ tenant.createTime }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editTenant(tenant)">✏️</a>
            <a href="#" class="action-link" @click.prevent="deleteTenant(tenant.id)">🗑️</a>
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
    <!-- 添加/编辑租户表单 -->
    <div v-if="showAddForm || showEditForm" class="modal">
      <div class="modal-content">
        <h3>{{ showAddForm ? '添加' : '修改' }}</h3>
        <form @submit.prevent="saveTenant">
          <div class="form-row">
            <div class="form-group">
              <label for="name">* 租户名：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" required />
            </div>
            <div class="form-group">
              <label for="customerName">全称：</label>
              <input type="text" id="customerName" v-model="formData.customerName" placeholder="请输入客户名称" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="packageName">* 包名：</label>
              <select id="packageName" v-model="formData.packageName" required>
                <option value="">请选择</option>
                <option value="tenantPackage">租户套餐</option>
              </select>
            </div>
            <div class="form-group">
              <label for="contact">* 联系人：</label>
              <input type="text" id="contact" v-model="formData.contact" placeholder="请输入联系人" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="phone">手机号码：</label>
              <input type="text" id="phone" v-model="formData.phone" placeholder="请输入手机号码" />
            </div>
            <div class="form-group">
              <label for="requestUri">* 请求Uri：</label>
              <input type="text" id="requestUri" v-model="formData.requestUri" placeholder="请输入请求uri" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="accountName">* 账号名称：</label>
              <input type="text" id="accountName" v-model="formData.accountName" placeholder="请输入名称" required />
            </div>
            <div class="form-group">
              <label for="accountCount">* 账号数量：</label>
              <div class="count-input">
                <button type="button" class="count-btn" @click="decreaseCount">-</button>
                <input type="number" id="accountCount" v-model="formData.accountCount" min="0" readonly />
                <button type="button" class="count-btn" @click="increaseCount">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="password">* 密码：</label>
              <input type="password" id="password" v-model="formData.password" placeholder="请输入密码" required />
            </div>
            <div class="form-group">
              <label for="expireTime">* 过期时间：</label>
              <input type="date" id="expireTime" v-model="formData.expireTime" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="employmentStatus">* 就职状态：</label>
              <select id="employmentStatus" v-model="formData.employmentStatus" required>
                <option value="">请选择</option>
                <option value="normal">正常</option>
                <option value="resigned">离职</option>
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
export default {
  name: 'TenantManagement',
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      formData: {
        id: '',
        name: '',
        contact: '',
        phone: '',
        customerName: '',
        packageName: '',
        requestUri: '',
        accountName: '',
        accountCount: 0,
        password: '',
        expireTime: '',
        employmentStatus: '',
        status: true,
        createTime: ''
      },
      tenants: [
        { id: 1, name: 'CDQYTWW', contact: 'lzl', customerName: '中移物联网有限公司', status: true, createTime: '2025-12-10 12:03:31' },
        { id: 2, name: 'zywhz2', contact: 'lwl1', customerName: '中移物联网', status: true, createTime: '2026-03-31 14:50:24' }
      ]
    }
  },
  methods: {
    editTenant(tenant) {
      this.formData = {
        ...tenant,
        packageName: tenant.packageName || 'tenantPackage',
        requestUri: tenant.requestUri || `${tenant.name}.onepoint.com`,
        accountCount: tenant.accountCount || 10000,
        expireTime: tenant.expireTime || '2035-12-10',
        employmentStatus: tenant.employmentStatus || 'normal'
      }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteTenant(id) {
      if (confirm('确定要删除该租户吗？')) {
        this.tenants = this.tenants.filter(tenant => tenant.id !== id)
      }
    },
    saveTenant() {
      if (this.showAddForm) {
        // 添加新租户
        const newTenant = {
          id: this.tenants.length + 1,
          ...this.formData,
          createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
        }
        this.tenants.push(newTenant)
      } else if (this.showEditForm) {
        // 编辑现有租户
        const index = this.tenants.findIndex(tenant => tenant.id === this.formData.id)
        if (index !== -1) {
          this.tenants[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    increaseCount() {
      this.formData.accountCount++
    },
    decreaseCount() {
      if (this.formData.accountCount > 0) {
        this.formData.accountCount--
      }
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        name: '',
        contact: '',
        phone: '',
        customerName: '',
        packageName: '',
        requestUri: '',
        accountName: '',
        accountCount: 0,
        password: '',
        expireTime: '',
        employmentStatus: '',
        status: true,
        createTime: ''
      }
    }
  }
}
</script>

<style scoped>
.tenant-management {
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
.form-row {
  margin-bottom: 15px;
  display: flex;
  gap: 20px;
}
.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
}
.count-input {
  display: flex;
  align-items: center;
  gap: 5px;
}
.count-input input {
  width: 100px;
  text-align: center;
}
.count-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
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
  font-size: 14px;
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