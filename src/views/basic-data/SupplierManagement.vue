<template>
  <div class="supplier-management">
    <div class="breadcrumb">
      基础数据 > 供应商管理
    </div>
    
    <!-- 筛选区域 -->
    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="code">供应商编码</option>
          <option value="name">供应商名称</option>
          <option value="shortName">供应商简称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
        <button class="btn">导出</button>
        <button class="btn">导入</button>
      </div>
    </div>
    
    <!-- 数据表格 -->
    <table>
      <thead>
        <tr>
          <th>供应商编码</th>
          <th>供应商名称</th>
          <th>供应商简称</th>
          <th>供应商等级</th>
          <th>供应商评分</th>
          <th>供应商电话</th>
          <th>是否启用</th>
          <th>备注</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="supplier in suppliers" :key="supplier.id">
          <td>{{ supplier.code }}</td>
          <td>{{ supplier.name }}</td>
          <td>{{ supplier.shortName }}</td>
          <td>{{ supplier.level }}</td>
          <td>{{ supplier.score }}</td>
          <td>{{ supplier.phone }}</td>
          <td>{{ supplier.enabled ? '是' : '否' }}</td>
          <td>{{ supplier.remarks }}</td>
          <td>
            <a href="#" class="action-link" @click.prevent="editSupplier(supplier)">✏️</a>
            <a href="#" class="action-link" @click.prevent="confirmDelete(supplier.id)">🗑️</a>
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
        <h3>添加</h3>
        <form @submit.prevent="saveSupplier">
          <div class="form-row">
            <div class="form-group">
              <label for="code">* 供应商编码：</label>
              <div class="code-input-container">
                <input type="text" id="code" v-model="formData.code" placeholder="请输入供应商编码" required />
                <label class="toggle-label">
                  <input type="checkbox" v-model="autoGenerate" @change="generateSupplierCode" />
                  <span class="toggle-switch"></span>
                  <span class="toggle-text">自动生成</span>
                </label>
              </div>
            </div>
            <div class="form-group">
              <label for="name">* 供应商名称：</label>
              <input type="text" id="name" v-model="formData.name" placeholder="请输入供应商名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="shortName">供应商简称：</label>
              <input type="text" id="shortName" v-model="formData.shortName" placeholder="请输入供应商简称" />
            </div>
            <div class="form-group">
              <label for="englishName">供应商英文名称：</label>
              <input type="text" id="englishName" v-model="formData.englishName" placeholder="请输入供应商英文名称" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="introduction">供应商简介：</label>
              <input type="text" id="introduction" v-model="formData.introduction" placeholder="请输入供应商简介" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="address">供应商地址：</label>
              <input type="text" id="address" v-model="formData.address" placeholder="请输入供应商地址" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="level">供应商等级：</label>
              <select id="level" v-model="formData.level">
                <option value="优质供应商">优质供应商</option>
                <option value="正常">正常</option>
                <option value="重点关注">重点关注</option>
                <option value="劣质供应商">劣质供应商</option>
                <option value="黑名单">黑名单</option>
              </select>
            </div>
            <div class="form-group">
              <label for="score">供应商评分：</label>
              <div class="score-input">
                <button type="button" class="score-btn" @click="decreaseScore">-</button>
                <input type="number" id="score" v-model="formData.score" min="0" max="100" readonly />
                <button type="button" class="score-btn" @click="increaseScore">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="website">供应商官网地址：</label>
              <input type="text" id="website" v-model="formData.website" placeholder="请输入供应商官网地址" />
            </div>
            <div class="form-group">
              <label for="email">供应商邮箱地址：</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入供应商邮箱地址" />
            </div>
            <div class="form-group">
              <label for="phone">供应商电话：</label>
              <input type="tel" id="phone" v-model="formData.phone" placeholder="请输入供应商电话" />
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
              <label>* 是否启用：</label>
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
            <div class="form-group">
              <label for="logo">供应商LOGO地址：</label>
              <input type="text" id="logo" v-model="formData.logo" placeholder="请输入供应商logo地址" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="remarks">备注：</label>
              <input type="text" id="remarks" v-model="formData.remarks" placeholder="请输入备注" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showAddForm = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- 编辑弹窗 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="updateSupplier">
          <div class="form-row">
            <div class="form-group">
              <label for="editCode">* 供应商编码：</label>
              <div class="code-input-container">
                <input type="text" id="editCode" v-model="formData.code" placeholder="请输入供应商编码" required />
                <label class="toggle-label">
                  <input type="checkbox" v-model="autoGenerate" @change="generateSupplierCode" />
                  <span class="toggle-switch"></span>
                  <span class="toggle-text">自动生成</span>
                </label>
              </div>
            </div>
            <div class="form-group">
              <label for="editName">* 供应商名称：</label>
              <input type="text" id="editName" v-model="formData.name" placeholder="请输入供应商名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editShortName">供应商简称：</label>
              <input type="text" id="editShortName" v-model="formData.shortName" placeholder="请输入供应商简称" />
            </div>
            <div class="form-group">
              <label for="editEnglishName">供应商英文名称：</label>
              <input type="text" id="editEnglishName" v-model="formData.englishName" placeholder="请输入供应商英文名称" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="editIntroduction">供应商简介：</label>
              <input type="text" id="editIntroduction" v-model="formData.introduction" placeholder="请输入供应商简介" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="editAddress">供应商地址：</label>
              <input type="text" id="editAddress" v-model="formData.address" placeholder="请输入供应商地址" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editLevel">供应商等级：</label>
              <select id="editLevel" v-model="formData.level">
                <option value="优质供应商">优质供应商</option>
                <option value="正常">正常</option>
                <option value="重点关注">重点关注</option>
                <option value="劣质供应商">劣质供应商</option>
                <option value="黑名单">黑名单</option>
              </select>
            </div>
            <div class="form-group">
              <label for="editScore">供应商评分：</label>
              <div class="score-input">
                <button type="button" class="score-btn" @click="decreaseScore">-</button>
                <input type="number" id="editScore" v-model="formData.score" min="0" max="100" readonly />
                <button type="button" class="score-btn" @click="increaseScore">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editWebsite">供应商官网地址：</label>
              <input type="text" id="editWebsite" v-model="formData.website" placeholder="请输入供应商官网地址" />
            </div>
            <div class="form-group">
              <label for="editEmail">供应商邮箱地址：</label>
              <input type="email" id="editEmail" v-model="formData.email" placeholder="请输入供应商邮箱地址" />
            </div>
            <div class="form-group">
              <label for="editPhone">供应商电话：</label>
              <input type="tel" id="editPhone" v-model="formData.phone" placeholder="请输入供应商电话" />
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
              <label>* 是否启用：</label>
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
            <div class="form-group">
              <label for="editLogo">供应商LOGO地址：</label>
              <input type="text" id="editLogo" v-model="formData.logo" placeholder="请输入供应商logo地址" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group full-width">
              <label for="editRemarks">备注：</label>
              <input type="text" id="editRemarks" v-model="formData.remarks" placeholder="请输入备注" />
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showEditForm = false">取消</button>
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
        introduction: '',
        address: '',
        level: '正常',
        score: 0,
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
        enabled: 'true',
        remarks: ''
      },
      suppliers: [
        {
          id: 1,
          code: 'V00075',
          name: '供应商1',
          shortName: 'v1',
          level: '正常',
          score: 0,
          phone: '',
          enabled: true,
          remarks: ''
        }
      ]
    };
  },
  methods: {
    editSupplier(supplier) {
      this.formData = {
        id: supplier.id,
        code: supplier.code,
        name: supplier.name,
        shortName: supplier.shortName,
        englishName: supplier.englishName || '',
        introduction: supplier.introduction || '',
        address: supplier.address || '',
        level: supplier.level || '正常',
        score: supplier.score || 0,
        website: supplier.website || '',
        email: supplier.email || '',
        phone: supplier.phone || '',
        logo: supplier.logo || '',
        contactPerson1: supplier.contactPerson1 || '',
        contactPhone1: supplier.contactPhone1 || '',
        contactEmail1: supplier.contactEmail1 || '',
        contactPerson2: supplier.contactPerson2 || '',
        contactPhone2: supplier.contactPhone2 || '',
        contactEmail2: supplier.contactEmail2 || '',
        socialCreditCode: supplier.socialCreditCode || '',
        enabled: supplier.enabled ? 'true' : 'false',
        remarks: supplier.remarks || ''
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
    saveSupplier() {
      // 自动生成供应商编码
      if (this.autoGenerate) {
        const lastSupplier = this.suppliers[this.suppliers.length - 1];
        let lastCode = 'V00000';
        if (lastSupplier) {
          lastCode = lastSupplier.code;
        }
        const numericPart = parseInt(lastCode.substring(1)) + 1;
        this.formData.code = 'V' + numericPart.toString().padStart(5, '0');
      }
      // 实现添加功能
      this.showAddForm = false;
      // 刷新列表
    },
    updateSupplier() {
      // 实现修改功能
      this.showEditForm = false;
      // 刷新列表
    },
    generateSupplierCode() {
      if (this.autoGenerate) {
        // 自动生成供应商编码
        const lastSupplier = this.suppliers[this.suppliers.length - 1];
        let lastCode = 'V00000';
        if (lastSupplier) {
          lastCode = lastSupplier.code;
        }
        const numericPart = parseInt(lastCode.substring(1)) + 1;
        this.formData.code = 'V' + numericPart.toString().padStart(5, '0');
      } else {
        // 取消自动生成，清空供应商编码
        this.formData.code = '';
      }
    },
    decreaseScore() {
      if (this.formData.score > 0) {
        this.formData.score--;
      }
    },
    increaseScore() {
      if (this.formData.score < 100) {
        this.formData.score++;
      }
    }
  }
};
</script>

<style scoped>
.supplier-management {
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

.score-input {
  display: flex;
  align-items: center;
  gap: 5px;
}

.score-btn {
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

.score-input input {
  width: 100px;
  text-align: center;
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
}
</style>