<template>
  <div class="entity-production-line">
    <div class="breadcrumb">
      生产管理 > 实体产线
    </div>

    <div class="filter-bar">
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 新建产线</button>
        <button class="btn" @click="openSortForm">产线排序</button>
      </div>
    </div>

    <div class="production-line-list">
      <div v-for="line in productionLines" :key="line.id" class="production-line-item">
        <div class="line-header">
          <span class="line-name">① 产线名称：{{ line.name }}</span>
          <div class="line-actions">
            <a href="#" class="action-link" @click.prevent="editProductionLine(line)">📝</a>
            <a href="#" class="action-link" @click.prevent="deleteProductionLine(line.id)">🗑️</a>
          </div>
        </div>
        <div class="line-layout">
          <div v-if="line.stationType === 'double'" class="double-row">
            <div class="row">
              <div v-for="(station, index) in line.topStations" :key="'top-' + index" class="station">
                <div class="station-name">{{ station.name }}</div>
                <div v-if="station.tablet" class="tablet-info">
                  <span class="tablet-icon">📱</span>
                  <span class="tablet-sn">{{ station.tablet.sn }}</span>
                </div>
              </div>
            </div>
            <div class="arrow">→</div>
            <div class="row">
              <div v-for="(station, index) in line.bottomStations" :key="'bottom-' + index" class="station">
                <div class="station-name">{{ station.name }}</div>
                <div v-if="station.tablet" class="tablet-info">
                  <span class="tablet-icon">📱</span>
                  <span class="tablet-sn">{{ station.tablet.sn }}</span>
                </div>
              </div>
            </div>
          </div>
          <div v-else class="single-row">
            <div class="row">
              <div v-for="(station, index) in line.stations" :key="'single-' + index" class="station">
                <div class="station-name">{{ station.name }}</div>
                <div v-if="station.tablet" class="tablet-info">
                  <span class="tablet-icon">📱</span>
                  <span class="tablet-sn">{{ station.tablet.sn }}</span>
                </div>
              </div>
            </div>
            <div class="arrow">→</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 新建产线表单 -->
    <div v-if="showAddForm || showEditForm" class="modal">
      <div class="modal-content">
        <h3>{{ showAddForm ? '新建产线' : '编辑产线' }}</h3>
        <form @submit.prevent="saveProductionLine">
          <div class="form-section">
            <div class="form-item">
              <label>* 产线名称：</label>
              <input type="text" v-model="formData.name" placeholder="请输入产线名称" required />
            </div>
            <div class="form-item">
              <label>* 每排的工位数：</label>
              <input type="number" v-model="formData.stationsPerRow" min="1" required />
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>* 顶排名称前缀：</label>
              <input type="text" v-model="formData.topPrefix" placeholder="请输入顶排名称前缀" required />
              <label class="checkbox">
                <input type="checkbox" v-model="formData.topReverse" />
                逆选
              </label>
              <label class="checkbox">
                <input type="checkbox" v-model="formData.topIncrement" />
                增量
              </label>
            </div>
            <div class="form-item">
              <label>* 底排名称前缀：</label>
              <input type="text" v-model="formData.bottomPrefix" placeholder="请输入底排名称前缀" required />
              <label class="checkbox">
                <input type="checkbox" v-model="formData.bottomReverse" />
                逆选
              </label>
            </div>
          </div>
          <div class="form-section">
            <div class="form-item">
              <label>工位类型：</label>
              <select v-model="formData.stationType">
                <option value="double">双排</option>
                <option value="single">单排</option>
              </select>
            </div>
            <div class="form-item">
              <label>产线类型：</label>
              <select v-model="formData.lineType">
                <option value="assembly">流水线</option>
                <option value="lean">精益线</option>
              </select>
            </div>
          </div>
          
          <!-- 工位布局预览 -->
          <div class="layout-preview">
            <div v-if="formData.stationType === 'double'" class="double-row">
              <div class="row">
                <div v-for="i in formData.stationsPerRow" :key="'top-' + i" class="station">
                  {{ formData.topPrefix }}{{ i }}
                </div>
              </div>
              <div class="arrow">→</div>
              <div class="row">
                <div v-for="i in formData.stationsPerRow" :key="'bottom-' + i" class="station">
                  {{ formData.bottomPrefix }}{{ i }}
                </div>
              </div>
            </div>
            <div v-else class="single-row">
              <div class="row">
                <div v-for="i in formData.stationsPerRow" :key="'single-' + i" class="station">
                  {{ formData.topPrefix }}{{ i }}
                </div>
              </div>
              <div class="arrow">→</div>
            </div>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- 产线排序表单 -->
    <div v-if="showSortForm" class="modal">
      <div class="modal-content">
        <h3>产线排序</h3>
        <div class="sort-list">
          <div 
            v-for="(item, index) in sortData" 
            :key="item.id" 
            class="sort-item"
            draggable="true"
            @dragstart="onDragStart($event, index)"
            @dragend="onDragEnd($event)"
            @dragover="onDragOver($event)"
            @drop="onDrop($event, index)"
          >
            <div class="sort-handle">☰</div>
            <div class="sort-item-name">{{ item.name }}</div>
            <div class="sort-item-index">{{ index + 1 }}</div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelSort">取消</button>
          <button type="button" class="btn btn-primary" @click="saveSort">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EntityProductionLine',
  data() {
    return {
      showAddForm: false,
      showEditForm: false,
      showSortForm: false,
      formData: {
        id: '',
        name: '',
        stationsPerRow: 5,
        topPrefix: '左',
        bottomPrefix: '右',
        topReverse: false,
        topIncrement: false,
        bottomReverse: false,
        stationType: 'double',
        lineType: 'lean'
      },
      sortData: [],
      productionLines: [
        {
          id: 1,
          name: '产线1',
          stationType: 'double',
          lineType: 'assembly',
          topStations: [
            { name: '左1', tablet: null },
            { name: '左2', tablet: null },
            { name: '左3', tablet: { sn: 'HT1A3251229004' } },
            { name: '左4', tablet: null },
            { name: '左5', tablet: null }
          ],
          bottomStations: [
            { name: '右1', tablet: null },
            { name: '右2', tablet: null },
            { name: '右3', tablet: null },
            { name: '右4', tablet: null },
            { name: '右5', tablet: null }
          ]
        },
        {
          id: 2,
          name: '产线2',
          stationType: 'double',
          lineType: 'assembly',
          topStations: [
            { name: '左10', tablet: null },
            { name: '左9', tablet: null },
            { name: '左8', tablet: null },
            { name: '左7', tablet: null },
            { name: '左6', tablet: null },
            { name: '左5', tablet: null },
            { name: '左4', tablet: null },
            { name: '左3', tablet: null },
            { name: '左2', tablet: null },
            { name: '左1', tablet: null }
          ],
          bottomStations: [
            { name: '右10', tablet: null },
            { name: '右9', tablet: null },
            { name: '右8', tablet: null },
            { name: '右7', tablet: null },
            { name: '右6', tablet: null },
            { name: '右5', tablet: null },
            { name: '右4', tablet: null },
            { name: '右3', tablet: null },
            { name: '右2', tablet: null },
            { name: '右1', tablet: null }
          ]
        },
        {
          id: 3,
          name: '产线3',
          stationType: 'double',
          lineType: 'assembly',
          topStations: [
            { name: '左12', tablet: null },
            { name: '左11', tablet: null },
            { name: '左10', tablet: null },
            { name: '左9', tablet: null },
            { name: '左8', tablet: null },
            { name: '左7', tablet: null }
          ],
          bottomStations: [
            { name: '右1', tablet: null },
            { name: '右2', tablet: null },
            { name: '右3', tablet: null },
            { name: '右4', tablet: null },
            { name: '右5', tablet: null },
            { name: '右6', tablet: null }
          ]
        }
      ]
    }
  },
  methods: {
    editProductionLine(line) {
      this.formData = {
        ...line,
        stationsPerRow: line.topStations ? line.topStations.length : line.stations.length
      }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteProductionLine(id) {
      if (confirm('确定要删除该产线吗？')) {
        this.productionLines = this.productionLines.filter(line => line.id !== id)
      }
    },
    saveProductionLine() {
      if (this.showAddForm) {
        // 生成工位数据
        const topStations = []
        const bottomStations = []
        
        for (let i = 1; i <= this.formData.stationsPerRow; i++) {
          topStations.push(`${this.formData.topPrefix}${i}`)
          bottomStations.push(`${this.formData.bottomPrefix}${i}`)
        }
        
        // 添加新产线
        const newLine = {
          id: this.productionLines.length + 1,
          ...this.formData,
          topStations: topStations,
          bottomStations: bottomStations
        }
        this.productionLines.push(newLine)
      } else if (this.showEditForm) {
        // 生成工位数据
        const topStations = []
        const bottomStations = []
        
        for (let i = 1; i <= this.formData.stationsPerRow; i++) {
          topStations.push(`${this.formData.topPrefix}${i}`)
          bottomStations.push(`${this.formData.bottomPrefix}${i}`)
        }
        
        // 编辑现有产线
        const index = this.productionLines.findIndex(line => line.id === this.formData.id)
        if (index !== -1) {
          this.productionLines[index] = {
            ...this.formData,
            topStations: topStations,
            bottomStations: bottomStations
          }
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
        stationsPerRow: 5,
        topPrefix: '左',
        bottomPrefix: '右',
        topReverse: false,
        topIncrement: false,
        bottomReverse: false,
        stationType: 'double',
        lineType: 'lean'
      }
    },
    openSortForm() {
      // 初始化排序数据
      this.sortData = this.productionLines.map((line, index) => ({
        id: line.id,
        name: line.name,
        index: index
      }))
      this.showSortForm = true
    },
    saveSort() {
      // 根据排序数据重新排序产线
      const sortedLines = []
      this.sortData.forEach(item => {
        const line = this.productionLines.find(l => l.id === item.id)
        if (line) {
          sortedLines.push(line)
        }
      })
      this.productionLines = sortedLines
      this.showSortForm = false
    },
    cancelSort() {
      this.showSortForm = false
      this.sortData = []
    },
    // 拖拽开始
    onDragStart(event, index) {
      event.dataTransfer.setData('text/plain', index)
      event.target.classList.add('dragging')
    },
    // 拖拽结束
    onDragEnd(event) {
      event.target.classList.remove('dragging')
    },
    // 允许放置
    onDragOver(event) {
      event.preventDefault()
    },
    // 放置
    onDrop(event, targetIndex) {
      event.preventDefault()
      const sourceIndex = parseInt(event.dataTransfer.getData('text/plain'))
      if (sourceIndex !== targetIndex) {
        // 重新排序
        const movedItem = this.sortData.splice(sourceIndex, 1)[0]
        this.sortData.splice(targetIndex, 0, movedItem)
      }
    }
  }
}
</script>

<style scoped>
.entity-production-line {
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
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.action-buttons button {
  padding: 8px 15px;
}

.production-line-list {
  margin-bottom: 20px;
}

.production-line-item {
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: #fff;
}

.line-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-weight: bold;
}

.line-name {
  font-size: 14px;
  color: #333;
}

.line-actions {
  display: flex;
  gap: 10px;
}

.action-link {
  text-decoration: none;
  font-size: 16px;
  cursor: pointer;
}

.line-layout {
  margin-top: 10px;
}

.double-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.single-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.row {
  display: flex;
  gap: 10px;
  align-items: center;
}

.station {
  width: 100px;
  height: 80px;
  border: 1px solid #1890ff;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f0f8ff;
  font-size: 12px;
  color: #1890ff;
  padding: 5px;
}

.station-name {
  margin-bottom: 5px;
  font-weight: bold;
}

.tablet-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 5px;
}

.tablet-icon {
  font-size: 14px;
  margin-bottom: 2px;
}

.tablet-sn {
  font-size: 10px;
  color: #666;
  text-align: center;
  word-break: break-all;
  max-width: 90px;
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

.form-item .checkbox {
  font-size: 14px;
  font-weight: normal;
  min-width: auto;
  margin-right: 10px;
}

.layout-preview {
  margin: 20px 0;
  padding: 15px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: #f9f9f9;
  display: flex;
  justify-content: center;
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

.sort-list {
  margin: 20px 0;
  max-height: 300px;
  overflow-y: auto;
}

.sort-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #e8e8e8;
  cursor: grab;
  transition: all 0.2s ease;
}

.sort-item:hover {
  background-color: #f5f5f5;
}

.sort-item:active {
  cursor: grabbing;
}

.sort-item.dragging {
  opacity: 0.5;
  background-color: #e6f7ff;
}

.sort-handle {
  margin-right: 10px;
  font-size: 16px;
  color: #999;
  cursor: grab;
  user-select: none;
}

.sort-item:active .sort-handle {
  cursor: grabbing;
}

.sort-item-name {
  flex: 1;
  font-size: 14px;
}

.sort-item-index {
  width: 30px;
  text-align: center;
  font-size: 14px;
  color: #666;
  background-color: #f0f0f0;
  border-radius: 4px;
  padding: 2px 0;
}
</style>