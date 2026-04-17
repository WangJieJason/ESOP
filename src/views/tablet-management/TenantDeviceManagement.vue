<template>
  <div class="tenant-device-management">
    <div class="breadcrumb">
      平板管理 > 租户设备
    </div>

    <div class="content-wrapper">
      <div class="left-panel">
        <div class="search-box">
          <input type="text" placeholder="输入关键字进行过滤" v-model="tenantSearch" />
        </div>
        <div class="tenant-list">
          <div class="tenant-item">
            <input type="checkbox" />
            <span>中移物联网有限公司</span>
          </div>
          <div class="tenant-item">
            <input type="checkbox" />
            <span>中移物联网2</span>
          </div>
        </div>
      </div>
      <div class="right-panel">
        <div class="filter-bar">
          <div class="filter-item">
            <select class="filter-select">
              <option value="sn">SN号</option>
              <option value="status">状态</option>
              <option value="batch">批号</option>
              <option value="line">产线</option>
            </select>
            <div class="search-input">
              <input type="text" placeholder="请输入" class="filter-input" v-model="searchKeyword" />
              <span class="search-icon">🔍</span>
            </div>
            <button class="btn">重置</button>
          </div>
        </div>
        <div class="device-list">
          <div class="device-actions">
            <button class="btn btn-primary">📱 设备刷新</button>
            <button class="btn btn-primary">🔑 平板管理密码</button>
          </div>
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th><input type="checkbox" /></th>
                  <th>SN号</th>
                  <th>产线</th>
                  <th>工位</th>
                  <th>租户全称</th>
                  <th>租户名称</th>
                  <th>状态</th>
                  <th>批号</th>
                  <th>最近心跳</th>
                  <th>上报时间</th>
                  <th>当前页</th>
                  <th>系统版本</th>
                  <th>SOP版本</th>
                  <th>人脸服务版本</th>
                  <th>AILP版本</th>
                  <th>有效期</th>
                  <th>发货时间</th>
                  <th>上一次付款时间</th>
                  <th>激活时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="device in devices" :key="device.id">
                  <td><input type="checkbox" /></td>
                  <td>{{ device.sn }}</td>
                  <td>{{ device.line }}</td>
                  <td>{{ device.station }}</td>
                  <td>{{ device.tenantFullName }}</td>
                  <td>{{ device.tenantName }}</td>
                  <td>{{ device.status }}</td>
                  <td>{{ device.batch }}</td>
                  <td><a href="#" class="action-link" @click.prevent="viewDevice(device)">查看</a></td>
                  <td>{{ device.reportTime }}</td>
                  <td>{{ device.currentPage }}</td>
                  <td>{{ device.systemVersion }}</td>
                  <td>{{ device.sopVersion }}</td>
                  <td>{{ device.faceServiceVersion }}</td>
                  <td>{{ device.ailpVersion }}</td>
                  <td>{{ device.validityPeriod }}</td>
                  <td>{{ device.deliveryTime }}</td>
                  <td>{{ device.lastPaymentTime }}</td>
                  <td>{{ device.activationTime }}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pagination">
            <span class="page-info">共 {{ devices.length }} 条</span>
            <button class="btn" disabled>上一页</button>
            <button class="btn active">1</button>
            <button class="btn" disabled>下一页</button>
            <select class="page-size">
              <option value="10">10条/页</option>
              <option value="20">20条/页</option>
              <option value="50">50条/页</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 查看弹窗 -->
  <div v-if="showViewModal" class="modal">
    <div class="modal-content">
      <h3>设备状态详情</h3>
      <div class="view-form">
        <div class="form-row">
          <div class="form-group">
            <label>开始时间：</label>
            <input type="datetime-local" v-model="viewForm.startTime" class="form-input" />
          </div>
          <div class="form-group">
            <label>结束时间：</label>
            <input type="datetime-local" v-model="viewForm.endTime" class="form-input" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>设备SN号：</label>
            <input type="text" v-model="viewForm.deviceSn" class="form-input" readonly />
          </div>
        </div>
        <div class="chart-container">
          <div class="chart-content">
            <!-- 图表区域 -->
            <div class="chart-area">
              <!-- Y轴 -->
              <div class="y-axis">
                <div class="status-label">在线</div>
                <div class="status-label">离线</div>
              </div>
              
              <!-- 状态线区域 -->
              <div class="status-lines">
                <!-- 在线状态块 -->
                <div class="online-block"></div>
                
                <!-- 离线状态线 -->
                <div class="status-line offline-line"></div>
                
                <!-- 当前时间线 -->
                <div class="current-time-line"></div>
                
                <!-- 状态点 -->
                <div class="status-point">
                  <div class="status-tooltip">
                    <div class="tooltip-time">2026-04-13 18:30</div>
                    <div class="tooltip-status">在线</div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 时间轴 -->
            <div class="time-axis">
              <div class="time-point">2026-04-13 00:15</div>
              <div class="time-point">2026-04-13 09:00</div>
              <div class="time-point">2026-04-13 17:45</div>
              <div class="time-point">2026-04-14 02:30</div>
              <div class="time-point">2026-04-14 11:15</div>
              <div class="time-point">2026-04-14 20:00</div>
            </div>
            
            <!-- 间隔描述 -->
            <div class="interval-description">15min间隔</div>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn" @click="closeViewModal">关闭</button>
          <button class="btn btn-primary" @click="queryDeviceStatus">查询</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TenantDeviceManagement',
  data() {
    return {
      searchKeyword: '',
      tenantSearch: '',
      showViewModal: false,
      selectedDevice: null,
      viewForm: {
        startTime: '2026-04-13 00:00:00',
        endTime: '2026-04-14 10:29:27',
        deviceSn: ''
      },
      devices: [
        {
          id: 1,
          sn: 'H11A3251229000432',
          line: '产线3',
          station: '右3',
          tenantFullName: '中移物联网有限公司',
          tenantName: 'ZYWLW',
          status: '离线',
          batch: 'H00050520260404',
          lastHeartbeat: '2026-04-14 19:25:40',
          reportTime: '2026-04-14 19:25:40',
          currentPage: 'sop页',
          systemVersion: 'H1151_ONEPOINT_CO',
          sopVersion: '3.26.13.4',
          faceServiceVersion: '刷脸服务未启动',
          ailpVersion: '刷脸服务未启动',
          validityPeriod: '2029-03-30',
          deliveryTime: '2026-04-04',
          lastPaymentTime: '2026-04-04',
          activationTime: '2026-04-04 17:45:04'
        },
        {
          id: 2,
          sn: 'H11A3251229000433',
          line: '产线1',
          station: '左1',
          tenantFullName: '中移物联网有限公司',
          tenantName: 'ZYWLW',
          status: '在线',
          batch: 'H00050520260405',
          lastHeartbeat: '2026-04-16 10:15:30',
          reportTime: '2026-04-16 10:15:30',
          currentPage: '主页',
          systemVersion: 'H1151_ONEPOINT_CO',
          sopVersion: '3.26.13.4',
          faceServiceVersion: '1.0.0',
          ailpVersion: '2.0.0',
          validityPeriod: '2029-03-30',
          deliveryTime: '2026-04-05',
          lastPaymentTime: '2026-04-05',
          activationTime: '2026-04-05 09:30:15'
        },
        {
          id: 3,
          sn: 'H11A3251229000434',
          line: '产线2',
          station: '右2',
          tenantFullName: '中移物联网2',
          tenantName: 'ZYWLW2',
          status: '离线',
          batch: 'H00050520260406',
          lastHeartbeat: '2026-04-15 18:45:20',
          reportTime: '2026-04-15 18:45:20',
          currentPage: '设置页',
          systemVersion: 'H1151_ONEPOINT_CO',
          sopVersion: '3.26.13.4',
          faceServiceVersion: '刷脸服务未启动',
          ailpVersion: '刷脸服务未启动',
          validityPeriod: '2029-03-30',
          deliveryTime: '2026-04-06',
          lastPaymentTime: '2026-04-06',
          activationTime: '2026-04-06 14:20:30'
        }
      ]
    }
  },
  methods: {
    // 设备刷新
    refreshDevices() {
      console.log('设备刷新');
    },
    // 平板管理密码
    managePassword() {
      console.log('平板管理密码');
    },
    // 查看设备详情
    viewDevice(device) {
      this.selectedDevice = device;
      this.viewForm.deviceSn = device.sn;
      this.showViewModal = true;
    },
    // 关闭弹窗
    closeViewModal() {
      this.showViewModal = false;
      this.selectedDevice = null;
    },
    // 查询
    queryDeviceStatus() {
      console.log('查询设备状态', this.viewForm);
    }
  }
}
</script>

<style scoped>
.tenant-device-management {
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
.content-wrapper {
  display: flex;
  gap: 20px;
  height: calc(100% - 100px);
}
.left-panel {
  width: 200px;
  background-color: #f5f5f5;
  border-radius: 4px;
  padding: 15px;
  overflow-y: auto;
}
.search-box {
  margin-bottom: 15px;
}
.search-box input {
  width: 100%;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
}
.tenant-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tenant-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
}
.tenant-item input[type="checkbox"] {
  margin: 0;
}
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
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
.device-actions {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}
.device-actions button {
  padding: 8px 15px;
}
.device-list {
  margin-bottom: 20px;
}

.table-container {
  overflow-x: auto;
  margin-bottom: 20px;
  position: relative;
}
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-bottom: 20px;
}
th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
  border-right: 1px solid #e8e8e8;
}
th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
}
th:first-child, td:first-child {
  border-left: 1px solid #e8e8e8;
}
th:last-child, td:last-child {
  position: sticky;
  right: 0;
  background-color: white;
  z-index: 5;
}
th:last-child {
  background-color: #fafafa;
  z-index: 15;
}
td {
  white-space: nowrap;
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
.action-link {
  color: #1890ff;
  text-decoration: none;
  margin-right: 10px;
}

.action-link:hover {
  text-decoration: underline;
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
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
}

.view-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: flex;
  gap: 20px;
  align-items: center;
}

.form-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.form-group label {
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
  min-width: 100px;
}

.form-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}

.chart-container {
  margin: 20px 0;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.chart-content {
  height: 250px;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* 图表区域 */
.chart-area {
  flex: 1;
  display: flex;
  position: relative;
  margin-bottom: 10px;
}

/* Y轴 */
.y-axis {
  width: 50px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-right: 10px;
}

.status-label {
  font-size: 14px;
  color: #666;
  text-align: right;
}

/* 状态线区域 */
.status-lines {
  flex: 1;
  position: relative;
  border-left: 1px solid #e8e8e8;
  height: 100%;
}

/* 离线状态线 */
.status-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 2;
}

.offline-line {
  background: linear-gradient(to right, transparent 0%, transparent 45%, #1890ff 45%, #1890ff 100%);
}

/* 在线状态块 */
.online-block {
  position: absolute;
  top: 0;
  left: 0;
  width: 45%;
  height: 2px;
  background-color: #1890ff;
  z-index: 2;
}

/* 当前时间线 */
.current-time-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 45%;
  width: 1px;
  background-color: #1890ff;
  z-index: 2;
}

/* 状态点 */
.status-point {
  position: absolute;
  top: -5px;
  left: 45%;
  width: 12px;
  height: 12px;
  background-color: #1890ff;
  border-radius: 50%;
  cursor: pointer;
  z-index: 3;
  transform: translateX(-50%);
}

/* 状态提示框 */
.status-tooltip {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  z-index: 10;
}

.tooltip-time {
  font-weight: bold;
}

.tooltip-status {
  font-size: 11px;
}

/* 时间轴 */
.time-axis {
  display: flex;
  justify-content: space-between;
  padding: 20px 0 0 50px;
  border-top: 1px solid #e8e8e8;
  margin-top: auto;
}

.time-point {
  font-size: 12px;
  color: #999;
  text-align: center;
  flex: 1;
}

/* 间隔描述 */
.interval-description {
  text-align: center;
  font-size: 12px;
  color: #666;
  margin-top: 10px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
</style>