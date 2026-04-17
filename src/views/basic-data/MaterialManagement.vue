<template>
  <div class="material-management">
    <div class="breadcrumb">
      <a href="#">首页</a> &gt; <a href="#">物料管理</a>
    </div>
    <div class="main-content">
      <div class="left-panel">
        <div class="search-box">
          <input type="text" placeholder="输入关键字进行过滤" class="search-input">
        </div>
        <div class="category-tree">
          <div class="tree-content">
            <div v-for="category in categories" :key="category.id" class="tree-node">
              <div class="node-header" @click="toggleNode(category)">
                <span v-if="category.children && category.children.length > 0" class="expand-icon">{{ category.expanded ? '▼' : '▶' }}</span>
                <span v-else class="expand-icon-placeholder"></span>
                <span class="node-name">{{ category.name }}</span>
              </div>
              <div v-if="category.children && category.children.length > 0 && category.expanded" class="tree-children">
                <div v-for="child in category.children" :key="child.id" class="tree-node">
                  <div class="node-header" @click="toggleNode(child)">
                    <span v-if="child.children && child.children.length > 0" class="expand-icon">{{ child.expanded ? '▼' : '▶' }}</span>
                    <span v-else class="expand-icon-placeholder"></span>
                    <span class="node-name">{{ child.name }}</span>
                  </div>
                  <div v-if="child.children && child.children.length > 0 && child.expanded" class="tree-children">
                    <div v-for="grandchild in child.children" :key="grandchild.id" class="tree-node">
                      <div class="node-header">
                        <span class="expand-icon-placeholder"></span>
                        <span class="node-name">{{ grandchild.name }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="right-panel">
        <div class="filter-bar">
          <div class="filter-item">
            <select class="filter-select">
              <option value="名称">名称</option>
            </select>
            <input type="text" class="filter-input" placeholder="请输入">
            <button class="btn">重置</button>
          </div>
          <div class="action-buttons">
            <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
            <button class="btn">模板下载</button>
            <button class="btn">导入</button>
            <button class="btn">导出</button>
          </div>
        </div>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>名称</th>
                <th>物料编号</th>
                <th>产品简称</th>
                <th>文件</th>
                <th>物料类型</th>
                <th>物料型号</th>
                <th>SPEC名称</th>
                <th>供应商名称</th>
                <th>客户名称</th>
                <th>最小重量(g)</th>
                <th>最大重量(g)</th>
                <th>单位名称</th>
                <th class="fixed-action-column">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="material in materials" :key="material.id">
                <td>{{ material.name }}</td>
                <td>{{ material.code }}</td>
                <td>{{ material.productName }}</td>
                <td>
                  <a href="#" class="file-link" @click.prevent="viewSpecPdf(material.specName)">查看</a>
                </td>
                <td>{{ material.materialType }}</td>
                <td>{{ material.materialModel }}</td>
                <td v-if="material.specName">
                  <a href="#" class="file-link" @click.prevent="viewSpecPdf(material.specName)">{{ material.specName }}</a>
                </td>
                <td v-else></td>
                <td>{{ material.supplierName }}</td>
                <td>{{ material.customerName }}</td>
                <td>{{ material.minWeight }}</td>
                <td>{{ material.maxWeight }}</td>
                <td>{{ material.unitName }}</td>
                <td class="fixed-action-column">
                  <a href="#" class="action-link" @click.prevent="editMaterial(material)">✏️</a>
                  <a href="#" class="action-link" @click.prevent="deleteMaterial(material.id)">🗑️</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="pagination">
          <span class="page-info">共 3 条</span>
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
    <!-- 添加物料表单 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveMaterial">
          <div class="form-row">
            <div class="form-group">
              <label for="materialCode">* 物料编号：</label>
              <div class="code-input">
                <input type="text" id="materialCode" v-model="formData.code" required :disabled="autoGenerateCode" />
                <label class="toggle-label">
                  <input type="checkbox" v-model="autoGenerateCode" @change="handleAutoGenerateChange" />
                  <span class="toggle-switch"></span>
                  <span class="toggle-text">自动生成</span>
                </label>
              </div>
            </div>
            <div class="form-group">
              <label for="materialName">* 物料名称：</label>
              <input type="text" id="materialName" v-model="formData.name" placeholder="请输入物料名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="productName">产品简称：</label>
              <select id="productName" v-model="formData.productName">
                <option value="">请选择</option>
                <option value="配件物料">配件物料</option>
                <option value="产品1">产品1</option>
                <option value="产品111">产品111</option>
              </select>
            </div>
            <div class="form-group">
              <label for="materialType">物料类型：</label>
              <select id="materialType" v-model="formData.materialType">
                <option value="">请选择</option>
                <option value="原材料">原材料</option>
                <option value="半成品">半成品</option>
                <option value="成品">成品</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="materialModel">物料型号：</label>
              <input type="text" id="materialModel" v-model="formData.materialModel" placeholder="请输入物料型号" />
            </div>
            <div class="form-group">
              <label for="specName">SPEC名称：</label>
              <select id="specName" v-model="formData.specName">
                <option value="">请选择</option>
                <option value="主屏五金支架">主屏五金支架</option>
                <option value="化油器">化油器</option>
                <option value="10_0026640933_50060125">10_0026640933_50060125</option>
                <option value="11_0026639587_50060125">11_0026639587_50060125</option>
                <option value="16_0062128887_50060125">16_0062128887_50060125</option>
                <option value="10_0066962588_50060125">10_0066962588_50060125</option>
                <option value="11_0066948957_50060125">11_0066948957_50060125</option>
                <option value="17_0062129617_50060125">17_0062129617_50060125</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="supplierName">供应商名称：</label>
              <select id="supplierName" v-model="formData.supplierName">
                <option value="">请选择</option>
              </select>
            </div>
            <div class="form-group">
              <label for="supplierMaterialCode">供应商物料编号：</label>
              <input type="text" id="supplierMaterialCode" v-model="formData.supplierMaterialCode" placeholder="请输入供应商物料编号" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="customerName">客户名称：</label>
              <select id="customerName" v-model="formData.customerName">
                <option value="">请选择</option>
              </select>
            </div>
            <div class="form-group">
              <label for="customerMaterialCode">客户物料编号：</label>
              <input type="text" id="customerMaterialCode" v-model="formData.customerMaterialCode" placeholder="请输入客户物料编号" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="minWeight">最小重量(g)：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseMinWeight">-</button>
                <input type="number" id="minWeight" v-model.number="formData.minWeight" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseMinWeight">+</button>
              </div>
            </div>
            <div class="form-group">
              <label for="maxWeight">最大重量(g)：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseMaxWeight">-</button>
                <input type="number" id="maxWeight" v-model.number="formData.maxWeight" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseMaxWeight">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="unitName">单位名称：</label>
              <select id="unitName" v-model="formData.unitName">
                <option value="">请选择</option>
              </select>
            </div>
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
    <!-- 编辑物料表单 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="saveMaterial">
          <div class="form-row">
            <div class="form-group">
              <label for="editMaterialCode">* 物料编号：</label>
              <div class="code-input">
                <input type="text" id="editMaterialCode" v-model="formData.code" required disabled />
              </div>
            </div>
            <div class="form-group">
              <label for="editMaterialName">* 物料名称：</label>
              <input type="text" id="editMaterialName" v-model="formData.name" placeholder="请输入物料名称" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editProductName">产品简称：</label>
              <select id="editProductName" v-model="formData.productName">
                <option value="">请选择</option>
                <option value="配件物料">配件物料</option>
                <option value="产品1">产品1</option>
                <option value="产品111">产品111</option>
              </select>
            </div>
            <div class="form-group">
              <label for="editMaterialType">物料类型：</label>
              <select id="editMaterialType" v-model="formData.materialType">
                <option value="">请选择</option>
                <option value="原材料">原材料</option>
                <option value="半成品">半成品</option>
                <option value="成品">成品</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editMaterialModel">物料型号：</label>
              <input type="text" id="editMaterialModel" v-model="formData.materialModel" placeholder="请输入物料型号" />
            </div>
            <div class="form-group">
              <label for="editSpecName">SPEC名称：</label>
              <select id="editSpecName" v-model="formData.specName">
                <option value="">请选择</option>
                <option value="主屏五金支架">主屏五金支架</option>
                <option value="化油器">化油器</option>
                <option value="10_0026640933_50060125">10_0026640933_50060125</option>
                <option value="11_0026639587_50060125">11_0026639587_50060125</option>
                <option value="16_0062128887_50060125">16_0062128887_50060125</option>
                <option value="10_0066962588_50060125">10_0066962588_50060125</option>
                <option value="11_0066948957_50060125">11_0066948957_50060125</option>
                <option value="17_0062129617_50060125">17_0062129617_50060125</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editSupplierName">供应商名称：</label>
              <select id="editSupplierName" v-model="formData.supplierName">
                <option value="">请选择</option>
              </select>
            </div>
            <div class="form-group">
              <label for="editSupplierMaterialCode">供应商物料编号：</label>
              <input type="text" id="editSupplierMaterialCode" v-model="formData.supplierMaterialCode" placeholder="请输入供应商物料编号" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editCustomerName">客户名称：</label>
              <select id="editCustomerName" v-model="formData.customerName">
                <option value="">请选择</option>
              </select>
            </div>
            <div class="form-group">
              <label for="editCustomerMaterialCode">客户物料编号：</label>
              <input type="text" id="editCustomerMaterialCode" v-model="formData.customerMaterialCode" placeholder="请输入客户物料编号" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editMinWeight">最小重量(g)：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseMinWeight">-</button>
                <input type="number" id="editMinWeight" v-model.number="formData.minWeight" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseMinWeight">+</button>
              </div>
            </div>
            <div class="form-group">
              <label for="editMaxWeight">最大重量(g)：</label>
              <div class="counter">
                <button type="button" class="btn counter-btn" @click="decreaseMaxWeight">-</button>
                <input type="number" id="editMaxWeight" v-model.number="formData.maxWeight" min="0" />
                <button type="button" class="btn counter-btn" @click="increaseMaxWeight">+</button>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editUnitName">单位名称：</label>
              <select id="editUnitName" v-model="formData.unitName">
                <option value="">请选择</option>
              </select>
            </div>
            <div class="form-group">
              <label for="editRemark">备注：</label>
              <input type="text" id="editRemark" v-model="formData.remark" placeholder="请输入备注" />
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
  name: 'MaterialManagement',
  data() {
    return {
      searchKeyword: '',
      showAddForm: false,
      showEditForm: false,
      autoGenerateCode: true,
      categories: [
        {
          id: 1,
          name: '配件物料',
          type: 'material',
          expanded: true,
          children: [
            {
              id: 2,
              name: '物料1',
              type: 'material',
              expanded: true,
              children: []
            }
          ]
        },
        {
          id: 3,
          name: '产品',
          type: 'product',
          expanded: true,
          children: [
            {
              id: 4,
              name: '产品1',
              type: 'product',
              expanded: true,
              children: [
                {
                  id: 5,
                  name: '产品11',
                  type: 'product',
                  expanded: true,
                  children: []
                }
              ]
            }
          ]
        }
      ],
      formData: {
        id: '',
        code: 'IF20260403011',
        name: '',
        productName: '',
        materialType: '',
        materialModel: '',
        specName: '',
        supplierName: '',
        supplierMaterialCode: '',
        customerName: '',
        customerMaterialCode: '',
        minWeight: 0,
        maxWeight: 0,
        unitName: '',
        remark: ''
      },
      materials: [
        { id: 1, name: '物料1', code: 'IF20260403008', productName: '配件物料', materialType: '原材料', materialModel: '', specName: '', supplierName: '', customerName: '', minWeight: 0, maxWeight: 0, unitName: '个' },
        { id: 2, name: 'CPU', code: 'IF20260403009', productName: '产品1', materialType: '成品', materialModel: 'Intel i7', specName: '主屏五金支架', supplierName: 'Intel', customerName: '中移物联网', minWeight: 100, maxWeight: 150, unitName: '个' },
        { id: 3, name: '产品11', code: 'IF20260403010', productName: '产品1', materialType: '半成品', materialModel: 'tt', specName: '化油器', supplierName: '供应商A', customerName: '客户B', minWeight: 200, maxWeight: 250, unitName: '个' }
      ]
    }
  },
  mounted() {
    // 组件加载时，如果自动生成开启，生成物料编号
    if (this.autoGenerateCode) {
      this.handleAutoGenerateChange();
    }
  },
  methods: {
    editMaterial(material) {
      this.formData = { ...material }
      this.showEditForm = true
      this.showAddForm = false
    },
    deleteMaterial(id) {
      if (confirm('确定要删除这个物料吗？')) {
        this.materials = this.materials.filter(material => material.id !== id);
      }
    },
    viewSpecPdf(specName) {
      // 参考规格书管理页面的实现方式，打开一个新窗口显示PDF内容示意
      const pdfWindow = window.open('', '_blank');
      if (pdfWindow) {
        pdfWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>${specName}.PDF</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
              }
              .pdf-container {
                max-width: 800px;
                margin: 0 auto;
                background-color: white;
                padding: 40px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
              }
              .pdf-header {
                text-align: center;
                margin-bottom: 40px;
              }
              .pdf-title {
                font-size: 24px;
                font-weight: bold;
                margin-bottom: 10px;
              }
              .pdf-meta {
                font-size: 14px;
                color: #666;
                margin-bottom: 20px;
              }
              .pdf-content {
                border-top: 1px solid #e8e8e8;
                padding-top: 20px;
              }
              .pdf-section {
                margin-bottom: 20px;
              }
              .section-title {
                font-size: 16px;
                font-weight: bold;
                margin-bottom: 10px;
              }
              .section-content {
                font-size: 14px;
                line-height: 1.5;
              }
            </style>
          </head>
          <body>
            <div class="pdf-container">
              <div class="pdf-header">
                <div class="pdf-title">${specName}</div>
                <div class="pdf-meta">
                  <p>上传时间: 2026-04-03 09:55:46</p>
                  <p>文件类型: PDF</p>
                </div>
              </div>
              <div class="pdf-content">
                <div class="pdf-section">
                  <div class="section-title">1. 规格说明</div>
                  <div class="section-content">
                    <p>这是${specName}的规格说明书内容示意。</p>
                    <p>本说明书包含了产品的详细规格、技术参数、使用方法等信息。</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">2. 技术参数</div>
                  <div class="section-content">
                    <p>参数1: 示例值</p>
                    <p>参数2: 示例值</p>
                    <p>参数3: 示例值</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">3. 使用方法</div>
                  <div class="section-content">
                    <p>1. 步骤一</p>
                    <p>2. 步骤二</p>
                    <p>3. 步骤三</p>
                  </div>
                </div>
                <div class="pdf-section">
                  <div class="section-title">4. 注意事项</div>
                  <div class="section-content">
                    <p>1. 注意事项一</p>
                    <p>2. 注意事项二</p>
                    <p>3. 注意事项三</p>
                  </div>
                </div>
              </div>
            </div>
          </body>
          </html>
        `);
        pdfWindow.document.close();
      }
    },
    toggleNode(node) {
      if (node.children && node.children.length > 0) {
        node.expanded = !node.expanded
      }
    },
    increaseMinWeight() {
      this.formData.minWeight++
    },
    decreaseMinWeight() {
      if (this.formData.minWeight > 0) {
        this.formData.minWeight--
      }
    },
    increaseMaxWeight() {
      this.formData.maxWeight++
    },
    decreaseMaxWeight() {
      if (this.formData.maxWeight > 0) {
        this.formData.maxWeight--
      }
    },
    handleAutoGenerateChange() {
      if (this.autoGenerateCode) {
        // 自动生成物料编号
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const randomNum = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        this.formData.code = `IF${year}${month}${day}${randomNum}`;
      }
    },
    saveMaterial() {
      if (this.showAddForm) {
        // 添加新物料
        const newMaterial = {
          id: this.materials.length + 1,
          ...this.formData
        }
        this.materials.push(newMaterial)
      } else if (this.showEditForm) {
        // 编辑现有物料
        const index = this.materials.findIndex(material => material.id === this.formData.id)
        if (index !== -1) {
          this.materials[index] = { ...this.formData }
        }
      }
      this.cancelForm()
    },
    cancelForm() {
      this.showAddForm = false
      this.showEditForm = false
      this.formData = {
        id: '',
        code: 'IF20260403011',
        name: '',
        productName: '',
        materialType: '',
        materialModel: '',
        specName: '',
        supplierName: '',
        supplierMaterialCode: '',
        customerName: '',
        customerMaterialCode: '',
        minWeight: 0,
        maxWeight: 0,
        unitName: '',
        remark: ''
      }
    }
  }
}
</script>

<style scoped>
.material-management {
  height: 100%;
}

.breadcrumb {
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}

.main-content {
  display: flex;
  gap: 20px;
  height: calc(100% - 60px);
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

.search-box .search-input {
  width: 100%;
  margin-bottom: 0;
}

.category-tree {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.tree-content {
  margin-left: 20px;
}

.tree-node {
  margin-bottom: 5px;
}

.node-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
  cursor: pointer;
}

.expand-icon {
  width: 16px;
  text-align: center;
  font-size: 12px;
  color: #666;
}

.expand-icon-placeholder {
  width: 16px;
}

.node-name {
  flex: 1;
  font-size: 14px;
}

.tree-children {
  margin-left: 20px;
  margin-top: 5px;
}

.right-panel {
  flex: 1;
  overflow-y: auto;
  overflow-x: auto;
}

.data-table-container {
  min-width: 1000px;
  overflow-x: auto;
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
  width: 300px;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  margin-bottom: 10px;
}

.search-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.search-tag {
  padding: 4px 12px;
  background-color: #e6f7ff;
  color: #1890ff;
  border-radius: 12px;
  font-size: 12px;
  cursor: pointer;
}

.search-tag:hover {
  background-color: #bae7ff;
}

.action-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.action-buttons button {
  padding: 8px 15px;
}

.data-table {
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

.fixed-action-column {
  position: sticky;
  right: 0;
  background-color: white;
  z-index: 1;
  min-width: 80px;
  text-align: center;
  border-left: 1px solid #e8e8e8;
}

.data-table {
  table-layout: auto;
  width: 100%;
  min-width: 1200px;
}

.data-table th,
.data-table td {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.data-table th.fixed-action-column,
.data-table td.fixed-action-column {
  position: sticky;
  right: 0;
  background-color: white;
  z-index: 1;
  min-width: 80px;
  text-align: center;
  border-left: 1px solid #e8e8e8;
}

.file-link {
  color: #1890ff;
  text-decoration: none;
}

.file-link:hover {
  text-decoration: underline;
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
}

.modal-content h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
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
  display: flex;
  font-size: 14px;
  font-weight: bold;
  width: 100px;
  text-align: right;
  color: #333;
  margin-right: 5px;
}

.form-group input,
.form-group select {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-sizing: border-box;
  height: 32px;
  font-size: 14px;
  color: #333;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #1890ff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.code-input {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: nowrap;
  min-width: 450px;
  width: 100%;
}

.code-input input {
  flex: 0 0 160px;
  min-width: 140px;
}

.toggle-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}

.toggle-switch {
  position: relative;
  width: 50px;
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
  transform: translateX(26px);
}

.toggle-label input {
  display: none;
}

.toggle-text {
  font-size: 14px;
  color: #666;
}

.counter {
  display: flex;
  align-items: center;
  gap: 5px;
  flex: 1;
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
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.btn {
  padding: 8px 16px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.btn.btn-primary {
  background-color: #1890ff;
  color: white;
  border-color: #1890ff;
}

.btn.btn-primary:hover {
  background-color: #40a9ff;
  border-color: #40a9ff;
}
</style>