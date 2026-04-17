<template>
  <div class="customer-management">
    <div class="breadcrumb">
      基础数据 > 客户管理
    </div>
    
    <!-- 筛选区域 -->
    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="code">客户编码</option>
          <option value="name">客户名称</option>
          <option value="shortName">客户简称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
        <button class="btn">导入</button>
      </div>
    </div>
    
    <!-- 数据表格 -->
    <table>
      <thead>
        <tr>
          <th>客户编码</th>
          <th>客户名称</th>
          <th>客户简称</th>
          <th>客户类型</th>
          <th>客户地址</th>
          <th>联系人</th>
          <th>联系人电话</th>
          <th>是否启用</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="customer in customers" :key="customer.id">
          <td>{{ customer.code }}</td>
          <td>{{ customer.name }}</td>
          <td>{{ customer.shortName }}</td>
          <td>{{ customer.type === 'company' ? '企业客户' : '个人' }}</td>
          <td>{{ customer.address }}</td>
          <td>{{ customer.contactPerson }}</td>
          <td>{{ customer.contactPhone }}</td>
          <td>{{ customer.enabled ? '是' : '否' }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editCustomer(customer)">✏️</a>
            <a href="#" class="action-link" @click.prevent="confirmDelete(customer.id)">🗑️</a>
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- 分页 -->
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
        <h3>添加客户</h3>
        <form @submit.prevent="saveCustomer">
          <div class="form-container">
            <div class="form-row">
              <div class="form-group">
                <label for="code">* 客户编码：</label>
                <div class="code-input-container">
                  <input type="text" id="code" v-model="formData.code" placeholder="请输入客户编码" required />
                  <label class="toggle-label">
                    <input type="checkbox" v-model="autoGenerate" @change="generateCustomerCode" />
                    <span class="toggle-switch"></span>
                    <span class="toggle-text">自动生成</span>
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label for="name">* 客户名称：</label>
                <input type="text" id="name" v-model="formData.name" placeholder="请输入客户名称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="shortName">客户简称：</label>
                <input type="text" id="shortName" v-model="formData.shortName" placeholder="请输入客户简称" />
              </div>
              <div class="form-group">
                <label for="englishName">客户英文名称：</label>
                <input type="text" id="englishName" v-model="formData.englishName" placeholder="请输入客户英文名称" />
              </div>
              <div class="form-group">
                <label for="type">客户类型：</label>
                <select id="type" v-model="formData.type">
                  <option value="">请选择</option>
                  <option value="company">企业客户</option>
                  <option value="personal">个人</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="introduction">客户简介：</label>
                <input type="text" id="introduction" v-model="formData.introduction" placeholder="请输入客户简介" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="address">客户地址：</label>
                <input type="text" id="address" v-model="formData.address" placeholder="请输入客户地址" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="website">客户官网地址：</label>
                <input type="text" id="website" v-model="formData.website" placeholder="请输入客户官网地址" />
              </div>
              <div class="form-group">
                <label for="email">客户邮箱地址：</label>
                <input type="email" id="email" v-model="formData.email" placeholder="请输入客户邮箱地址" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="phone">客户电话：</label>
                <input type="tel" id="phone" v-model="formData.phone" placeholder="请输入客户电话" />
              </div>
              <div class="form-group">
                <label for="logo">客户LOGO：</label>
                <input type="text" id="logo" v-model="formData.logo" placeholder="请输入客户LOGO" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="contactPerson1">联系人1：</label>
                <input type="text" id="contactPerson1" v-model="formData.contactPerson1" placeholder="请输入联系人1" />
              </div>
              <div class="form-group">
                <label for="contactPhone1">联系人-电话1：</label>
                <input type="tel" id="contactPhone1" v-model="formData.contactPhone1" placeholder="请输入联系人-电话1" />
              </div>
              <div class="form-group">
                <label for="contactEmail1">联系人-邮箱1：</label>
                <input type="email" id="contactEmail1" v-model="formData.contactEmail1" placeholder="请输入联系人-邮箱1" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="contactPerson2">联系人2：</label>
                <input type="text" id="contactPerson2" v-model="formData.contactPerson2" placeholder="请输入联系人2" />
              </div>
              <div class="form-group">
                <label for="contactPhone2">联系人-电话2：</label>
                <input type="tel" id="contactPhone2" v-model="formData.contactPhone2" placeholder="请输入联系人-电话2" />
              </div>
              <div class="form-group">
                <label for="contactEmail2">联系人-邮箱2：</label>
                <input type="email" id="contactEmail2" v-model="formData.contactEmail2" placeholder="请输入联系人-邮箱2" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="socialCreditCode">社会信用代码：</label>
                <input type="text" id="socialCreditCode" v-model="formData.socialCreditCode" placeholder="请输入社会信用代码" />
              </div>
              <div class="form-group">
                <label>* 是否有效：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="formData.enabled" value="true" />
                    是
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="formData.enabled" value="false" />
                    否
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="remarks">备注：</label>
                <input type="text" id="remarks" v-model="formData.remarks" placeholder="请输入备注" />
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">确定</button>
            <button type="button" class="btn" @click="showAddForm = false">取消</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- 编辑弹窗 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改客户</h3>
        <form @submit.prevent="updateCustomer">
          <div class="form-container">
            <div class="form-row">
              <div class="form-group">
                <label for="editCode">* 客户编码：</label>
                <div class="code-input-container">
                  <input type="text" id="editCode" v-model="formData.code" placeholder="请输入客户编码" required />
                  <label class="toggle-label">
                    <input type="checkbox" v-model="autoGenerate" @change="generateCustomerCode" />
                    <span class="toggle-switch"></span>
                    <span class="toggle-text">自动生成</span>
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label for="editName">* 客户名称：</label>
                <input type="text" id="editName" v-model="formData.name" placeholder="请输入客户名称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editShortName">客户简称：</label>
                <input type="text" id="editShortName" v-model="formData.shortName" placeholder="请输入客户简称" />
              </div>
              <div class="form-group">
                <label for="editEnglishName">客户英文名称：</label>
                <input type="text" id="editEnglishName" v-model="formData.englishName" placeholder="请输入客户英文名称" />
              </div>
              <div class="form-group">
                <label for="editType">客户类型：</label>
                <select id="editType" v-model="formData.type">
                  <option value="">请选择</option>
                  <option value="company">企业客户</option>
                  <option value="personal">个人</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="editIntroduction">客户简介：</label>
                <input type="text" id="editIntroduction" v-model="formData.introduction" placeholder="请输入客户简介" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="editAddress">客户地址：</label>
                <input type="text" id="editAddress" v-model="formData.address" placeholder="请输入客户地址" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editWebsite">客户官网地址：</label>
                <input type="text" id="editWebsite" v-model="formData.website" placeholder="请输入客户官网地址" />
              </div>
              <div class="form-group">
                <label for="editEmail">客户邮箱地址：</label>
                <input type="email" id="editEmail" v-model="formData.email" placeholder="请输入客户邮箱地址" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editPhone">客户电话：</label>
                <input type="tel" id="editPhone" v-model="formData.phone" placeholder="请输入客户电话" />
              </div>
              <div class="form-group">
                <label for="editLogo">客户LOGO：</label>
                <input type="text" id="editLogo" v-model="formData.logo" placeholder="请输入客户LOGO" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editContactPerson1">联系人1：</label>
                <input type="text" id="editContactPerson1" v-model="formData.contactPerson1" placeholder="请输入联系人1" />
              </div>
              <div class="form-group">
                <label for="editContactPhone1">联系人-电话1：</label>
                <input type="tel" id="editContactPhone1" v-model="formData.contactPhone1" placeholder="请输入联系人-电话1" />
              </div>
              <div class="form-group">
                <label for="editContactEmail1">联系人-邮箱1：</label>
                <input type="email" id="editContactEmail1" v-model="formData.contactEmail1" placeholder="请输入联系人-邮箱1" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editContactPerson2">联系人2：</label>
                <input type="text" id="editContactPerson2" v-model="formData.contactPerson2" placeholder="请输入联系人2" />
              </div>
              <div class="form-group">
                <label for="editContactPhone2">联系人-电话2：</label>
                <input type="tel" id="editContactPhone2" v-model="formData.contactPhone2" placeholder="请输入联系人-电话2" />
              </div>
              <div class="form-group">
                <label for="editContactEmail2">联系人-邮箱2：</label>
                <input type="email" id="editContactEmail2" v-model="formData.contactEmail2" placeholder="请输入联系人-邮箱2" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="editSocialCreditCode">社会信用代码：</label>
                <input type="text" id="editSocialCreditCode" v-model="formData.socialCreditCode" placeholder="请输入社会信用代码" />
              </div>
              <div class="form-group">
                <label>* 是否有效：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="formData.enabled" value="true" />
                    是
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="formData.enabled" value="false" />
                    否
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group full-width">
                <label for="editRemarks">备注：</label>
                <input type="text" id="editRemarks" v-model="formData.remarks" placeholder="请输入备注" />
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">确定</button>
            <button type="button" class="btn" @click="showEditForm = false">取消</button>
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
          <button type="button" class="btn btn-danger" @click="deleteSupplier">确定</button>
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
      autoGenerate: false,
      deleteId: null,
      formData: {
        id: '',
        code: '',
        name: '',
        shortName: '',
        englishName: '',
        type: '',
        introduction: '',
        address: '',
        website: '',
        email: '',
        phone: '',
        logo: '',
        contactPerson1: '',
        contactPhone1: '',
        contactEmail1: '',
        contactPerson2: '',
        contactPhone2: '',
        contactEmail2: '',
        socialCreditCode: '',
        taxRegistrationNumber: '',
        enabled: 'true',
        remarks: ''
      },
      customers: [
        {
          id: 1,
          code: 'C00324',
          name: '客户1',
          shortName: 'c1',
          type: 'company',
          address: '',
          contactPerson: '',
          contactPhone: '',
          enabled: true
        }
      ]
    };
  },
  methods: {
    editCustomer(customer) {
      this.formData = {
        id: customer.id,
        code: customer.code,
        name: customer.name,
        shortName: customer.shortName,
        englishName: customer.englishName || '',
        type: customer.type,
        introduction: customer.introduction || '',
        address: customer.address || '',
        website: customer.website || '',
        email: customer.email || '',
        phone: customer.phone || '',
        logo: customer.logo || '',
        contactPerson1: customer.contactPerson1 || '',
        contactPhone1: customer.contactPhone1 || '',
        contactEmail1: customer.contactEmail1 || '',
        contactPerson2: customer.contactPerson2 || '',
        contactPhone2: customer.contactPhone2 || '',
        contactEmail2: customer.contactEmail2 || '',
        socialCreditCode: customer.socialCreditCode || '',
        taxRegistrationNumber: customer.taxRegistrationNumber || '',
        enabled: customer.enabled ? 'true' : 'false',
        remarks: customer.remarks || ''
      };
      this.showEditForm = true;
    },
    confirmDelete(id) {
      this.deleteId = id;
      this.showDeleteConfirm = true;
    },
    deleteSupplier() {
      // 实现删除功能
      this.showDeleteConfirm = false;
      // 刷新列表
    },
    cancelDelete() {
      this.showDeleteConfirm = false;
      this.deleteId = null;
    },
    saveCustomer() {
      // 自动生成客户编码
      if (this.autoGenerate) {
        const lastCustomer = this.customers[this.customers.length - 1];
        let lastCode = 'C00000';
        if (lastCustomer) {
          lastCode = lastCustomer.code;
        }
        const numericPart = parseInt(lastCode.substring(1)) + 1;
        this.formData.code = 'C' + numericPart.toString().padStart(5, '0');
      }
      // 实现添加功能
      this.showAddForm = false;
      // 刷新列表
    },
    updateCustomer() {
      // 实现修改功能
      this.showEditForm = false;
      // 刷新列表
    },
    generateCustomerCode() {
      if (this.autoGenerate) {
        // 自动生成客户编码
        const lastCustomer = this.customers[this.customers.length - 1];
        let lastCode = 'C00000';
        if (lastCustomer) {
          lastCode = lastCustomer.code;
        }
        const numericPart = parseInt(lastCode.substring(1)) + 1;
        this.formData.code = 'C' + numericPart.toString().padStart(5, '0');
      } else {
        // 取消自动生成，清空客户编码
        this.formData.code = '';
      }
    }
  }
};
</script>

<style scoped>
.customer-management {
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
.form-group select,
.form-group textarea {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}

.form-group.full-width {
  flex: 1;
  min-width: 100%;
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.radio-group {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 5px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
}

.code-input-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.toggle-switch {
  position: relative;
  width: 44px;
  height: 24px;
  background-color: #d9d9d9;
  border-radius: 12px;
  transition: background-color 0.3s;
}

.toggle-switch::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 50%;
  transition: transform 0.3s;
}

.toggle-label input:checked + .toggle-switch {
  background-color: #1890ff;
}

.toggle-label input:checked + .toggle-switch::before {
  transform: translateX(20px);
}

.toggle-label input {
  display: none;
}

.toggle-text {
  font-size: 14px;
  color: #666;
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
}
</style>