<template>
  <div class="work-order-management">
    <div class="breadcrumb">
      生产管理 > 生产工单
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select" v-model="filterType">
          <option value="workOrderNumber">工单编号</option>
          <option value="status">排产状态</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" v-model="searchKeyword" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn" @click="resetFilter">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 新建工单</button>
      </div>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th class="fixed-left">工单编号</th>
            <th>物料编号</th>
            <th>产品名称</th>
            <th>产品简称</th>
            <th>工单数量</th>
            <th>已完成数量</th>
            <th>开始日期</th>
            <th>计划完成日期</th>
            <th>工单状态</th>
            <th>工单类型</th>
            <th>订单编号</th>
            <th>客户名称</th>
            <th class="fixed-right">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="workOrder in workOrders" :key="workOrder.id">
            <td class="fixed-left">{{ workOrder.workOrderNumber }}</td>
            <td>{{ workOrder.materialNumber }}</td>
            <td>{{ workOrder.productName }}</td>
            <td>{{ workOrder.productAbbreviation }}</td>
            <td>{{ workOrder.quantity }}</td>
            <td>{{ workOrder.completedQuantity }}</td>
            <td>{{ workOrder.startDate || '-' }}</td>
            <td>{{ workOrder.planEndDate || '-' }}</td>
            <td>{{ workOrder.completedQuantity >= workOrder.quantity ? '已完成' : '未完成' }}</td>
            <td>{{ workOrder.workOrderType === 'inventory' ? '库存备货' : workOrder.workOrderType === 'customer' ? '客户订单' : '-' }}</td>
            <td>{{ workOrder.orderNumber || '-' }}</td>
            <td>{{ workOrder.customerName || '-' }}</td>
            <td class="fixed-right">
              <a href="#" class="action-link" @click.prevent="editWorkOrder(workOrder)">✏️</a>
              <a href="#" class="action-link" @click.prevent="checkWorkOrder(workOrder)">✓</a>
              <a href="#" class="action-link" @click.prevent="deleteWorkOrder(workOrder.id)">🗑️</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <span class="page-info">共 {{ workOrders.length }} 条</span>
      <button class="btn" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
      <button class="btn" :class="{ active: currentPage === 1 }" @click="currentPage = 1">1</button>
      <button class="btn" :disabled="currentPage === 1" @click="currentPage++">下一页</button>
      <select class="page-size" v-model="pageSize">
        <option value="10">10条/页</option>
      </select>
    </div>

    <!-- 新建工单表单 -->
    <div v-if="showAddForm || showEditForm" class="modal">
      <div class="modal-content">
        <h3>{{ showAddForm ? '新建工单' : '编辑工单' }}</h3>
        <form @submit.prevent="saveWorkOrder">
          <div class="form-row">
            <div class="form-group">
              <label for="workOrderNumber">* 工单编号：</label>
              <input type="text" id="workOrderNumber" v-model="formData.workOrderNumber" placeholder="请输入工单编号" required />
              <label class="switch">
                <input type="checkbox" v-model="formData.autoGenerate" />
                <span class="slider"></span>
              </label>
            </div>
            <div class="form-group">
              <label for="materialNumber">* 物料编号：</label>
              <select id="materialNumber" v-model="formData.materialNumber" required>
                <option value="">请选择</option>
                <option value="IF20260408001">IF20260408001</option>
                <option value="WL-配件物料">WL-配件物料</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="productName">* 产品名称：</label>
              <input type="text" id="productName" v-model="formData.productName" placeholder="请输入产品名称" required />
            </div>
            <div class="form-group">
              <label for="productAbbreviation">* 产品简称：</label>
              <select id="productAbbreviation" v-model="formData.productAbbreviation" required>
                <option value="">请选择</option>
                <option value="test">test</option>
                <option value="FQ2028-A1-1690CS">FQ2028-A1-1690CS</option>
                <option value="YF2028-A1-1690CS">YF2028-A1-1690CS</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="quantity">* 工单数量：</label>
              <input type="number" id="quantity" v-model="formData.quantity" placeholder="请输入工单数量" required />
            </div>
            <div class="form-group">
              <label for="uph">* UPH：</label>
              <input type="number" id="uph" v-model="formData.uph" placeholder="请输入uph" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="workers">* 投入人数：</label>
              <input type="number" id="workers" v-model="formData.workers" placeholder="请输入投入人数" required />
            </div>
            <div class="form-group">
              <label for="startDate">* 开始日期：</label>
              <input type="date" id="startDate" v-model="formData.startDate" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="planEndDate">计划完成日期：</label>
              <input type="date" id="planEndDate" v-model="formData.planEndDate" />
            </div>
            <div class="form-group">
              <label for="workOrderType">* 工单类型：</label>
              <select id="workOrderType" v-model="formData.workOrderType" required>
                <option value="">请选择</option>
                <option value="inventory">库存备货</option>
                <option value="customer">客户订单</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="orderNumber">订单编号：</label>
              <input type="text" id="orderNumber" v-model="formData.orderNumber" placeholder="请输入订单编号" />
            </div>
            <div class="form-group">
              <label for="customerName">客户名称：</label>
              <input type="text" id="customerName" v-model="formData.customerName" placeholder="请输入客户名称" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="generateSubWorkOrder">生成子工单：</label>
              <label class="switch">
                <input type="checkbox" v-model="formData.generateSubWorkOrder" />
                <span class="slider"></span>
              </label>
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
  name: 'WorkOrder',
  data() {
    return {
      searchKeyword: '',
      filterType: 'workOrderNumber',
      showAddForm: false,
      showEditForm: false,
      currentPage: 1,
      pageSize: 10,
      formData: {
        id: '',
        workOrderNumber: '',
        materialNumber: '',
        productName: '',
        productAbbreviation: '',
        quantity: 0,
        completedQuantity: 0,
        uph: 0,
        workers: 0,
        startDate: '',
        planEndDate: '',
        workOrderType: '',
        orderNumber: '',
        customerName: '',
        autoGenerate: false,
        generateSubWorkOrder: false
      },
      workOrders: [
        { id: 1, workOrderNumber: 'MO202604100003', materialNumber: 'IF20260408001', productName: 'FQ2028-A1-1690CS', productAbbreviation: 'test', quantity: 10, completedQuantity: 0, startDate: '2026-04-10', planEndDate: '2026-04-15', workOrderType: 'inventory', orderNumber: 'PO20260401001', customerName: '北京科技有限公司' },
        { id: 2, workOrderNumber: 'MO202604100002', materialNumber: 'IF20260408001', productName: 'test', productAbbreviation: 'test', quantity: 100, completedQuantity: 0, startDate: '2026-04-10', planEndDate: '2026-04-20', workOrderType: 'customer', orderNumber: 'PO20260401002', customerName: '上海贸易发展公司' },
        { id: 3, workOrderNumber: 'MO202604100001', materialNumber: 'IF20260408001', productName: 'FQ2028-A1-1690CS', productAbbreviation: 'test', quantity: 10, completedQuantity: 0, startDate: '2026-04-10', planEndDate: '2026-04-12', workOrderType: 'customer', orderNumber: 'PO20260401003', customerName: '广州制造产业集团' },
        { id: 4, workOrderNumber: 'MO202604050016', materialNumber: 'IF20260408001', productName: 'FQ2028-A1-1690CS', productAbbreviation: 'FQ2028-A1-1690CS', quantity: 100, completedQuantity: 0, startDate: '2026-04-05', planEndDate: '2026-04-10', workOrderType: 'inventory', orderNumber: 'PO20260330001', customerName: '北京科技有限公司' },
        { id: 5, workOrderNumber: 'MO202604080008', materialNumber: 'IF20260408001', productName: 'FQ2028-A1-1690CS', productAbbreviation: 'FQ2028-A1-1690CS', quantity: 10, completedQuantity: 0, startDate: '2026-04-08', planEndDate: '2026-04-12', workOrderType: 'inventory', orderNumber: 'PO20260405001', customerName: '深圳创新科技公司' },
        { id: 6, workOrderNumber: 'MO202604070010', materialNumber: 'WL-配件物料', productName: 'YF2028-A1-1690CS', productAbbreviation: 'YF2028-A1-1690CS', quantity: 10, completedQuantity: 0, startDate: '2026-04-07', planEndDate: '2026-04-11', workOrderType: 'customer', orderNumber: 'PO20260404001', customerName: '杭州电子科技公司' },
        { id: 7, workOrderNumber: '2026040416420', materialNumber: 'WL-配件物料', productName: 'YF2028-A1-1690CS', productAbbreviation: 'YF2028-A1-1690CS', quantity: 1000, completedQuantity: 1000, startDate: '2026-04-04', planEndDate: '2026-04-08', workOrderType: 'inventory', orderNumber: 'PO20260401004', customerName: '成都信息技术公司' }
      ]
    }
  },
  methods: {
    editWorkOrder(workOrder) {
      this.formData = {
        ...workOrder,
        autoGenerate: false,
        generateSubWorkOrder: false
      }
      this.showEditForm = true
      this.showAddForm = false
    },
    checkWorkOrder(workOrder) {
      console.log('检查工单:', workOrder)
    },
    deleteWorkOrder(id) {
      if (confirm('确定要删除该工单吗？')) {
        this.workOrders = this.workOrders.filter(workOrder => workOrder.id !== id)
      }
    },
    saveWorkOrder() {
      if (this.showAddForm) {
        // 添加新工单
        const newWorkOrder = {
          id: this.workOrders.length + 1,
          ...this.formData,
          completedQuantity: 0
        }
        this.workOrders.push(newWorkOrder)
      } else if (this.showEditForm) {
        // 编辑现有工单
        const index = this.workOrders.findIndex(workOrder => workOrder.id === this.formData.id)
        if (index !== -1) {
          this.workOrders[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    resetFilter() {
      this.searchKeyword = ''
      this.filterType = 'workOrderNumber'
    },
    filter() {
      console.log('筛选:', this.filterType, this.searchKeyword)
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        workOrderNumber: '',
        materialNumber: '',
        productName: '',
        productAbbreviation: '',
        quantity: 0,
        completedQuantity: 0,
        uph: 0,
        workers: 0,
        startDate: '',
        planEndDate: '',
        workOrderType: '',
        orderNumber: '',
        customerName: '',
        autoGenerate: false,
        generateSubWorkOrder: false
      }
    }
  }
}
</script>

<style scoped>
.work-order-management {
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

.table-container {
  overflow-x: auto;
  margin-bottom: 20px;
  position: relative;
}

table {
  width: 100%;
  min-width: 1200px;
  border-collapse: collapse;
}
th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
  white-space: nowrap;
}
th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
  position: sticky;
  top: 0;
  z-index: 10;
}

/* 固定列样式 */
.fixed-left {
  position: sticky;
  left: 0;
  background-color: #fff;
  z-index: 20;
  min-width: 120px;
}

.fixed-right {
  position: sticky;
  right: 0;
  background-color: #fff;
  z-index: 20;
  min-width: 100px;
}

/* 表头固定列样式 */
thead .fixed-left,
thead .fixed-right {
  background-color: #fafafa;
  z-index: 30;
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
  min-width: 120px;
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

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 20px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 20px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 2px;
  bottom: 2px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #1890ff;
}

input:focus + .slider {
  box-shadow: 0 0 1px #1890ff;
}

input:checked + .slider:before {
  transform: translateX(20px);
}
</style>