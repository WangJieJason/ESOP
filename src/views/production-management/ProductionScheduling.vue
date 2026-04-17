<template>
  <div class="production-scheduling">
    <div class="breadcrumb">
      生产管理 > 产线排产
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <div class="filter-dropdown">
          <select class="filter-select" v-model="filter.type">
            <option value="productName">产品名称</option>
            <option value="processName">工艺名称</option>
            <option value="productionLine">产线名称</option>
            <option value="workOrderId">工单号</option>
            <option value="workOrderStatus">工单状态</option>
            <option value="schedulingStatus">排产状态</option>
            <option value="startTime">开始时间</option>
            <option value="endTime">结束时间</option>
          </select>
          <input type="text" placeholder="请选择" class="filter-input" v-model="filter.keyword" />
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 新增排产计划</button>
      </div>
    </div>

    <div class="scheduling-list">
      <table class="scheduling-table">
        <thead>
          <tr>
            <th>排产名称</th>
            <th>产线名称</th>
            <th>产品名称</th>
            <th>工艺名称</th>
            <th>排产状态</th>
            <th>工单状态</th>
            <th>工单号</th>
            <th>物料编号</th>
            <th>生产数量</th>
            <th>班别名称</th>
            <th>开始时间</th>
            <th>结束时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>排产1</td>
            <td>产线3</td>
            <td>F0209B_A1-1690CS</td>
            <td>YF0209B_A1-1690CS工艺作业指导书</td>
            <td>开线</td>
            <td>生产中</td>
            <td>MO202604080008</td>
            <td>IF20260408001</td>
            <td></td>
            <td></td>
            <td>2026-04-14</td>
            <td>2026-04-15</td>
            <td class="action-buttons-row">
              <button class="action-btn play" @click="openLine" title="开线">▶</button>
              <button class="action-btn pause" @click="stopLine" title="停线">⏸</button>
              <button class="action-btn stop" @click="closeLine" title="收线">✕</button>
              <button class="action-btn edit" @click="editScheduling" title="编辑">✏️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <span class="page-info">共 1 条</span>
      <button class="btn" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
      <button class="btn" :class="{ active: currentPage === 1 }" @click="currentPage = 1">1</button>
      <button class="btn" :disabled="currentPage === 1" @click="currentPage++">下一页</button>
      <select class="page-size" v-model="pageSize">
        <option value="10">10条/页</option>
      </select>
    </div>

    <!-- 新增排产计划表单 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>新建排产计划</h3>
        <form @submit.prevent="saveScheduling">
          <div class="form-section">
            <div class="form-item">
              <label>排产名称：</label>
              <input type="text" v-model="formData.schedulingName" placeholder="请输入排产名称" required />
            </div>
            <div class="form-item">
              <label>工单号：</label>
              <select v-model="formData.workOrderId">
                <option value="">请选择工单号</option>
                <option value="MO202604080008">MO202604080008</option>
                <option value="MO202604100003">MO202604100003</option>
              </select>
            </div>
            <div class="form-item">
              <label>物料编号：</label>
              <input type="text" v-model="formData.materialNumber" placeholder="请输入物料编号" />
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>* 产品名称：</label>
              <select v-model="formData.productName" required>
                <option value="">请选择</option>
                <option value="YF2028-A1-1690CS">YF2028-A1-1690CS</option>
                <option value="FQ2028-A1-1690CS">FQ2028-A1-1690CS</option>
              </select>
            </div>
            <div class="form-item">
              <label>* 工艺名称：</label>
              <select v-model="formData.processName" required>
                <option value="">请选择</option>
                <option value="YF2028-A1-1690CS工作指导书">YF2028-A1-1690CS工作指导书</option>
                <option value="FQ2028-A1-1690CS工作指导书">FQ2028-A1-1690CS工作指导书</option>
              </select>
            </div>
            <div class="form-item">
              <label>* 开始时间：</label>
              <input type="date" v-model="formData.startTime" required />
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>* 结束时间：</label>
              <input type="date" v-model="formData.endTime" required />
            </div>
            <div class="form-item">
              <label>* 请选择：</label>
              <select v-model="formData.productionLine" required>
                <option value="">请选择</option>
                <option value="产线1">产线1</option>
                <option value="产线2">产线2</option>
              </select>
            </div>
            <div class="form-item">
              <label>起始工位：</label>
              <select v-model="formData.startStation">
                <option value="">请选择</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
              </select>
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>班别名称：</label>
              <select v-model="formData.shiftName">
                <option value="">请选择</option>
                <option value="早班">早班</option>
                <option value="中班">中班</option>
                <option value="晚班">晚班</option>
              </select>
            </div>
            <div class="form-item">
              <label>生产数量：</label>
              <input type="number" v-model="formData.productionQuantity" placeholder="请输入生产数量" />
            </div>
            <div class="form-item">
              <label>工单流向：</label>
              <div class="flow-direction">
                <button type="button" class="flow-btn">→</button>
                <button type="button" class="flow-btn">↺</button>
                <button type="button" class="flow-btn">↻</button>
              </div>
            </div>
          </div>
          
          <!-- 产线布局预览 -->
          <div class="layout-preview">
            <h4>产线</h4>
            <div class="double-row">
              <div class="row">
                <div class="station">A1</div>
                <div class="station">A2</div>
                <div class="station">A3</div>
                <div class="station">A4</div>
                <div class="station">A5</div>
                <div class="station">A6</div>
                <div class="station">A7</div>
              </div>
              <div class="arrow"></div>
              <div class="row">
                <div class="station">B1</div>
                <div class="station">B2</div>
                <div class="station">B3</div>
                <div class="station">B4</div>
                <div class="station">B5</div>
                <div class="station">B6</div>
                <div class="station">B7</div>
              </div>
            </div>
            <h4>工序名称</h4>
            <div class="double-row">
              <div class="row">
                <div class="station">物料箱</div>
                <div class="station">M1</div>
                <div class="station">M2</div>
                <div class="station">M3</div>
                <div class="station">M4</div>
                <div class="station">M5</div>
                <div class="station">M6</div>
                <div class="station">M7</div>
                <div class="station">M8</div>
                <div class="station">M9</div>
                <div class="station">M10</div>
                <div class="station">M11</div>
                <div class="station">M12</div>
                <div class="station">M13</div>
                <div class="station">M14</div>
              </div>
              <div class="arrow"></div>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- 开线弹窗 -->
    <div v-if="showOpenLineForm" class="modal">
      <div class="modal-content">
        <h3>下发接收与实时显示</h3>
        <div class="layout-preview">
          <h4>产线</h4>
          <div class="double-row">
            <div class="row">
              <div class="station">左12</div>
              <div class="station">左11</div>
              <div class="station">左10</div>
              <div class="station">左9</div>
              <div class="station">左8</div>
              <div class="station">左7</div>
            </div>
            <div class="arrow"></div>
            <div class="row">
              <div class="station">右1</div>
              <div class="station">右2</div>
              <div class="station">右3</div>
              <div class="station">M3</div>
              <div class="station">右4</div>
              <div class="station">右5</div>
              <div class="station">右6</div>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelOpenLine">取消</button>
          <button type="button" class="btn btn-primary" @click="confirmOpenLine">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 停线弹窗 -->
    <div v-if="showStopLineForm" class="modal">
      <div class="modal-content" style="width: 400px;">
        <h3>备注</h3>
        <div class="form-section">
          <div class="form-item">
            <label>请输入原因：</label>
            <input type="text" v-model="stopReason" placeholder="请输入停线原因" style="width: 100%;" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelStopLine">取消</button>
          <button type="button" class="btn btn-primary" @click="saveStopReason">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 收线弹窗 -->
    <div v-if="showCloseLineForm" class="modal">
      <div class="modal-content">
        <h3>下发接收与实时显示</h3>
        <div class="layout-preview">
          <h4>产线</h4>
          <div class="double-row">
            <div class="row">
              <div class="station">左12</div>
              <div class="station">左11</div>
              <div class="station">左10</div>
              <div class="station">左9</div>
              <div class="station">左8</div>
              <div class="station">左7</div>
            </div>
            <div class="arrow"></div>
            <div class="row">
              <div class="station">右1</div>
              <div class="station">右2</div>
              <div class="station">右3</div>
              <div class="station">M3</div>
              <div class="station">右4</div>
              <div class="station">右5</div>
              <div class="station">右6</div>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelCloseLine">取消</button>
          <button type="button" class="btn btn-primary" @click="confirmCloseLine">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 编辑弹窗 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>编辑排产计划</h3>
        <form @submit.prevent="saveEdit">
          <div class="form-section">
            <div class="form-item">
              <label>排产名称：</label>
              <input type="text" v-model="formData.schedulingName" placeholder="请输入排产名称" required />
            </div>
            <div class="form-item">
              <label>工单号：</label>
              <select v-model="formData.workOrderId">
                <option value="">请选择工单号</option>
                <option value="MO202604080008">MO202604080008</option>
                <option value="MO202604100003">MO202604100003</option>
              </select>
            </div>
            <div class="form-item">
              <label>物料编号：</label>
              <input type="text" v-model="formData.materialNumber" placeholder="请输入物料编号" />
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>* 产品名称：</label>
              <select v-model="formData.productName" required>
                <option value="">请选择</option>
                <option value="YF2028-A1-1690CS">YF2028-A1-1690CS</option>
                <option value="FQ2028-A1-1690CS">FQ2028-A1-1690CS</option>
                <option value="F0209B_A1-1690CS">F0209B_A1-1690CS</option>
              </select>
            </div>
            <div class="form-item">
              <label>* 工艺名称：</label>
              <select v-model="formData.processName" required>
                <option value="">请选择</option>
                <option value="YF2028-A1-1690CS工作指导书">YF2028-A1-1690CS工作指导书</option>
                <option value="FQ2028-A1-1690CS工作指导书">FQ2028-A1-1690CS工作指导书</option>
                <option value="YF0209B_A1-1690CS工艺作业指导书">YF0209B_A1-1690CS工艺作业指导书</option>
              </select>
            </div>
            <div class="form-item">
              <label>* 开始时间：</label>
              <input type="date" v-model="formData.startTime" required />
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>* 结束时间：</label>
              <input type="date" v-model="formData.endTime" required />
            </div>
            <div class="form-item">
              <label>* 请选择：</label>
              <select v-model="formData.productionLine" required>
                <option value="">请选择</option>
                <option value="产线1">产线1</option>
                <option value="产线2">产线2</option>
                <option value="产线3">产线3</option>
              </select>
            </div>
            <div class="form-item">
              <label>起始工位：</label>
              <select v-model="formData.startStation">
                <option value="">请选择</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
              </select>
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>班别名称：</label>
              <select v-model="formData.shiftName">
                <option value="">请选择</option>
                <option value="早班">早班</option>
                <option value="中班">中班</option>
                <option value="晚班">晚班</option>
              </select>
            </div>
            <div class="form-item">
              <label>生产数量：</label>
              <input type="number" v-model="formData.productionQuantity" placeholder="请输入生产数量" />
            </div>
            <div class="form-item">
              <label>工单流向：</label>
              <div class="flow-direction">
                <button type="button" class="flow-btn">→</button>
                <button type="button" class="flow-btn">↺</button>
                <button type="button" class="flow-btn">↻</button>
              </div>
            </div>
          </div>
          
          <!-- 产线布局预览 -->
          <div class="layout-preview">
            <h4>产线</h4>
            <div class="double-row">
              <div class="row">
                <div class="station">A1</div>
                <div class="station">A2</div>
                <div class="station">A3</div>
                <div class="station">A4</div>
                <div class="station">A5</div>
                <div class="station">A6</div>
                <div class="station">A7</div>
              </div>
              <div class="arrow"></div>
              <div class="row">
                <div class="station">B1</div>
                <div class="station">B2</div>
                <div class="station">B3</div>
                <div class="station">B4</div>
                <div class="station">B5</div>
                <div class="station">B6</div>
                <div class="station">B7</div>
              </div>
            </div>
            <h4>工序名称</h4>
            <div class="double-row">
              <div class="row">
                <div class="station">物料箱</div>
                <div class="station">M1</div>
                <div class="station">M2</div>
                <div class="station">M3</div>
                <div class="station">M4</div>
                <div class="station">M5</div>
                <div class="station">M6</div>
                <div class="station">M7</div>
                <div class="station">M8</div>
                <div class="station">M9</div>
                <div class="station">M10</div>
                <div class="station">M11</div>
                <div class="station">M12</div>
                <div class="station">M13</div>
                <div class="station">M14</div>
              </div>
              <div class="arrow"></div>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelEdit">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductionScheduling',
  data() {
    return {
      showAddForm: false,
      showOpenLineForm: false,
      showStopLineForm: false,
      showCloseLineForm: false,
      showEditForm: false,
      currentPage: 1,
      pageSize: 10,
      filter: {
        type: 'productName',
        keyword: ''
      },
      formData: {
        schedulingName: '',
        workOrderId: '',
        materialNumber: '',
        productName: '',
        processName: '',
        startTime: '',
        endTime: '',
        productionLine: '',
        startStation: '',
        shiftName: '',
        productionQuantity: 0
      },
      stopReason: ''
    }
  },
  methods: {
    saveScheduling() {
      // 保存排产计划逻辑
      console.log('保存排产计划:', this.formData)
      this.showAddForm = false
      this.cancelForm()
    },
    cancelForm() {
      this.formData = {
        schedulingName: '',
        workOrderId: '',
        materialNumber: '',
        productName: '',
        processName: '',
        startTime: '',
        endTime: '',
        productionLine: '',
        startStation: '',
        shiftName: '',
        productionQuantity: 0
      }
      this.showAddForm = false
    },
    openLine() {
      this.showOpenLineForm = true
    },
    stopLine() {
      this.showStopLineForm = true
      this.stopReason = ''
    },
    closeLine() {
      this.showCloseLineForm = true
    },
    editScheduling() {
      this.showEditForm = true
      // 填充编辑数据
      this.formData = {
        schedulingName: '排产1',
        workOrderId: 'MO202604080008',
        materialNumber: 'IF20260408001',
        productName: 'F0209B_A1-1690CS',
        processName: 'YF0209B_A1-1690CS工艺作业指导书',
        startTime: '2026-04-14',
        endTime: '2026-04-15',
        productionLine: '产线3',
        startStation: '',
        shiftName: '',
        productionQuantity: 0
      }
    },
    saveStopReason() {
      console.log('保存停线原因:', this.stopReason)
      this.showStopLineForm = false
    },
    cancelStopLine() {
      this.showStopLineForm = false
      this.stopReason = ''
    },
    confirmOpenLine() {
      console.log('确认开线')
      this.showOpenLineForm = false
    },
    confirmCloseLine() {
      console.log('确认收线')
      this.showCloseLineForm = false
    },
    cancelOpenLine() {
      this.showOpenLineForm = false
    },
    cancelCloseLine() {
      this.showCloseLineForm = false
    },
    saveEdit() {
      console.log('保存编辑:', this.formData)
      this.showEditForm = false
    },
    cancelEdit() {
      this.showEditForm = false
    }
  }
}
</script>

<style scoped>
.production-scheduling {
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
  min-width: 150px;
}

.filter-input {
  width: 200px;
  padding-right: 30px;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.action-buttons button {
  padding: 8px 15px;
}

.scheduling-list {
  margin-bottom: 20px;
}

.scheduling-table,
.work-order-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.scheduling-table th,
.scheduling-table td,
.work-order-table th,
.work-order-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.scheduling-table th,
.work-order-table th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
}

.action-buttons-row {
  display: flex;
  gap: 5px;
  align-items: center;
}

.action-btn {
  width: 24px;
  height: 24px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.action-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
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
  width: 900px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  padding-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
}

.form-section {
  margin-bottom: 15px;
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.form-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.form-item label {
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
  min-width: 100px;
}

.form-item input,
.form-item select {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  min-width: 120px;
}

.flow-direction {
  display: flex;
  gap: 5px;
}

.flow-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.flow-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.layout-preview {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: #f9f9f9;
}

.layout-preview h4 {
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: bold;
}

.double-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.row {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.station {
  width: 60px;
  height: 40px;
  border: 1px solid #1890ff;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f8ff;
  font-size: 12px;
  color: #1890ff;
}

.arrow {
  width: 100%;
  height: 20px;
  position: relative;
  margin: 5px 0;
}

.arrow::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #1890ff;
  transform: translateY(-50%);
}

.arrow::before {
  content: '';
  position: absolute;
  top: 50%;
  right: 0;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-left: 10px solid #1890ff;
  transform: translateY(-50%);
}

.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  padding-top: 15px;
  border-top: 1px solid #e8e8e8;
}

.btn {
  padding: 8px 20px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  min-width: 80px;
}

.btn-primary {
  background-color: #1890ff;
  color: white;
  border-color: #1890ff;
}

.btn-primary:hover {
  background-color: #40a9ff;
  border-color: #40a9ff;
}

.btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}
</style>