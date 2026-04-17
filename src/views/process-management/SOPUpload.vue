<template>
  <div class="sop-upload">
    <div class="breadcrumb">
      上传管理 > SOP上传
    </div>
    
    <!-- 筛选区域 -->
    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="name">产品名称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
            <button class="btn btn-primary" @click="showExcelUploadForm = true">+ Excel SOP上传</button>
            <button class="btn btn-primary" @click="showPDFUploadForm = true">+ PDF SOP上传</button>
          </div>
    </div>
    
    <!-- 数据表格 -->
    <table>
      <thead>
        <tr>
          <th>产品名称</th>
          <th>工艺名称</th>
          <th>工序名称字段</th>
          <th>工序版本字段</th>
          <th>上传类型</th>
          <th>文件类型</th>
          <th>源文件</th>
          <th>解析状态</th>
          <th>上传时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in uploads" :key="item.id">
          <td>{{ item.productName }}</td>
          <td>{{ item.processName }}</td>
          <td>{{ item.operationNameField }}</td>
          <td>{{ item.operationVersionField }}</td>
          <td>{{ item.uploadType }}</td>
          <td>{{ item.fileType }}</td>
          <td><a href="#" class="link" @click.prevent="downloadFile(item)">查看</a></td>
          <td>{{ item.parseStatus }}</td>
          <td>{{ item.uploadTime }}</td>
          <td>
            <a v-if="item.fileType !== 'PDF'" href="#" class="action-link" @click.prevent="viewUpload(item)">👁️</a>
            <a href="#" class="action-link" @click.prevent="deleteUpload(item.id)">🗑️</a>
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- 分页 -->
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
    
    <!-- Excel SOP上传弹窗 -->
    <div v-if="showExcelUploadForm" class="modal">
      <div class="modal-content">
        <h3>Excel SOP上传</h3>
        <form @submit.prevent="saveUpload">
          <div class="form-container">
            <div class="form-row">
              <div class="form-group">
                <label for="productName">* 产品名称：</label>
                <input type="text" id="productName" v-model="uploadForm.productName" placeholder="请输入产品名称" required />
              </div>
              <div class="form-group">
                <label for="processName">* 工艺名称：</label>
                <input type="text" id="processName" v-model="uploadForm.processName" placeholder="请输入工艺名称+版本" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="operationNameField">* 工序名称字段：</label>
                <input type="text" id="operationNameField" v-model="uploadForm.operationNameField" placeholder="请输入工序名称字段" required />
              </div>
              <div class="form-group">
                <label for="operationNameFieldPosition">* 工序名称字段方位：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.operationNameFieldPosition" value="right" checked />
                    右方
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.operationNameFieldPosition" value="bottom" />
                    下方
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="operationVersionField">* 工序版本字段：</label>
                <input type="text" id="operationVersionField" v-model="uploadForm.operationVersionField" placeholder="请输入工序版本字段" required />
              </div>
              <div class="form-group">
                <label for="operationVersionFieldPosition">* 工序版本字段方位：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.operationVersionFieldPosition" value="right" checked />
                    右方
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.operationVersionFieldPosition" value="bottom" />
                    下方
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="uploadType">* 上传类型：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.uploadType" value="SOP" checked />
                    SOP
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="uploadForm.uploadType" value="SIP" />
                    SIP
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label for="sourceFile">源文件：</label>
                <div class="file-upload-area">
                  <div class="file-upload">
                    <span class="upload-icon">+</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="materialCode">物料编号：</label>
                <select id="materialCode" v-model="uploadForm.materialCode">
                  <option value="">请选择物料编号</option>
                  <option value="M001">M001</option>
                  <option value="M002">M002</option>
                </select>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showExcelUploadForm = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- PDF SOP上传弹窗 -->
    <div v-if="showPDFUploadForm" class="modal">
      <div class="modal-content">
        <h3>PDF SOP上传</h3>
        <div class="tabs">
          <div class="tab active">单文件上传</div>
          <div class="tab">批量上传</div>
        </div>
        <form @submit.prevent="savePDFUpload">
          <div class="form-container">
            <div class="form-row">
              <div class="form-group">
                <label for="pdfFile">PDF文件：</label>
                <div class="file-upload-area">
                  <div class="file-upload" @click="triggerFileUpload('pdfFile')">
                    <span v-if="!pdfUploadForm.pdfFile" class="upload-icon">+</span>
                    <div v-else class="file-preview">
                      <span class="file-name">{{ pdfUploadForm.pdfFile.name }}</span>
                      <button type="button" class="preview-btn" @click.stop="previewFile(pdfUploadForm.pdfFile)">预览</button>
                      <button type="button" class="remove-btn" @click.stop="removeFile('pdfFile')">删除</button>
                    </div>
                  </div>
                  <input type="file" id="pdfFile" ref="pdfFileInput" style="display: none;" @change="handleFileChange($event, 'pdfFile')" accept=".pdf" />
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="pdfType">* 类型：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="pdfUploadForm.type" value="SOP" checked />
                    SOP
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="pdfUploadForm.type" value="SIP" />
                    SIP
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="pdfProductShortName">* 产品简称：</label>
                <input type="text" id="pdfProductShortName" v-model="pdfUploadForm.productShortName" placeholder="请输入产品简称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="pdfProcessName">* 工艺名称：</label>
                <input type="text" id="pdfProcessName" v-model="pdfUploadForm.processName" placeholder="请输入工艺名称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="pdfUploadMethod">上传方式：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="pdfUploadForm.uploadMethod" value="whole" checked />
                    整份PDF
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="pdfUploadForm.uploadMethod" value="split" />
                    拆分单页
                  </label>
                </div>
              </div>
            </div>
            <!-- 整份PDF上传时显示的字段 -->
            <div v-if="pdfUploadForm.uploadMethod === 'whole'">
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfOperationName">* 工序名称：</label>
                  <input type="text" id="pdfOperationName" v-model="pdfUploadForm.operationName" placeholder="请输入工序名称" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfOperationCode">* 工序编码：</label>
                  <input type="text" id="pdfOperationCode" v-model="pdfUploadForm.operationCode" placeholder="请输入工序编码" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfVersion">* 版本号：</label>
                  <input type="text" id="pdfVersion" v-model="pdfUploadForm.version" placeholder="请输入版本号" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfTaktTime">工序节拍：</label>
                  <div class="counter">
                    <button type="button" class="counter-btn" @click="decrementPDFTaktTime">-</button>
                    <input type="text" id="pdfTaktTime" v-model="pdfUploadForm.taktTime" placeholder="请输入工序节拍(ms)" />
                    <button type="button" class="counter-btn" @click="incrementPDFTaktTime">+</button>
                  </div>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfWorkstation">工位：</label>
                  <input type="text" id="pdfWorkstation" v-model="pdfUploadForm.workstation" placeholder="请输入工位" />
                </div>
              </div>
            </div>
            <!-- 拆分单页上传时显示的字段 -->
            <div v-else-if="pdfUploadForm.uploadMethod === 'split'">
              <div class="form-row">
                <div class="form-group">
                  <label for="pdfVersion">* 版本号：</label>
                  <input type="text" id="pdfVersion" v-model="pdfUploadForm.version" placeholder="请输入版本号" required />
                </div>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showPDFUploadForm = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 新增产品弹窗 -->
    <div v-if="showAddProductForm" class="modal">
      <div class="modal-content">
        <h3>新增产品</h3>
        <div class="tabs">
          <div class="tab active">单文件上传</div>
          <div class="tab">批量上传</div>
        </div>
        <form @submit.prevent="saveProduct">
          <div class="form-container">
            <div class="form-row">
              <div class="form-group">
                <label for="pdfFile">PDF文件：</label>
                <div class="file-upload-area">
                  <div class="file-upload" @click="triggerFileUpload('productPdfFile')">
                    <span v-if="!productForm.pdfFile" class="upload-icon">+</span>
                    <div v-else class="file-preview">
                      <span class="file-name">{{ productForm.pdfFile.name }}</span>
                      <button type="button" class="preview-btn" @click.stop="previewFile(productForm.pdfFile)">预览</button>
                      <button type="button" class="remove-btn" @click.stop="removeFile('productPdfFile')">删除</button>
                    </div>
                  </div>
                  <input type="file" id="productPdfFile" ref="productPdfFileInput" style="display: none;" @change="handleFileChange($event, 'productPdfFile')" accept=".pdf" />
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="productType">* 类型：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="productForm.type" value="SOP" checked />
                    SOP
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="productForm.type" value="SIP" />
                    SIP
                  </label>
                </div>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="productShortName">* 产品简称：</label>
                <input type="text" id="productShortName" v-model="productForm.productShortName" placeholder="请输入产品简称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="productProcessName">* 工艺名称：</label>
                <input type="text" id="productProcessName" v-model="productForm.processName" placeholder="请输入工艺名称" required />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="uploadMethod">上传方式：</label>
                <div class="radio-group">
                  <label class="radio-label">
                    <input type="radio" v-model="productForm.uploadMethod" value="whole" checked />
                    整份PDF
                  </label>
                  <label class="radio-label">
                    <input type="radio" v-model="productForm.uploadMethod" value="split" />
                    拆分单页
                  </label>
                </div>
              </div>
            </div>
            <!-- 整份PDF上传时显示的字段 -->
            <div v-if="productForm.uploadMethod === 'whole'">
              <div class="form-row">
                <div class="form-group">
                  <label for="operationName">* 工序名称：</label>
                  <input type="text" id="operationName" v-model="productForm.operationName" placeholder="请输入工序名称" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="operationCode">* 工序编码：</label>
                  <input type="text" id="operationCode" v-model="productForm.operationCode" placeholder="请输入工序编码" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="version">* 版本号：</label>
                  <input type="text" id="version" v-model="productForm.version" placeholder="请输入版本号" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="taktTime">工序节拍：</label>
                  <div class="counter">
                    <button type="button" class="counter-btn" @click="decrementTaktTime">-</button>
                    <input type="text" id="taktTime" v-model="productForm.taktTime" placeholder="请输入工序节拍(ms)" />
                    <button type="button" class="counter-btn" @click="incrementTaktTime">+</button>
                  </div>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="workstation">工位：</label>
                  <input type="text" id="workstation" v-model="productForm.workstation" placeholder="请输入工位" />
                </div>
              </div>
            </div>
            <!-- 拆分单页上传时显示的字段 -->
            <div v-else-if="productForm.uploadMethod === 'split'">
              <div class="form-row">
                <div class="form-group">
                  <label for="version">* 版本号：</label>
                  <input type="text" id="version" v-model="productForm.version" placeholder="请输入版本号" required />
                </div>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="showAddProductForm = false">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    
    <!-- 拆分结果确认弹窗 -->
    <div v-if="showSplitResultForm" class="modal">
      <div class="modal-content" style="width: 800px; max-height: 600px; overflow: auto;">
        <h3>拆分结果确认</h3>
        <div class="split-result-header">
          <button class="btn btn-primary">AI分析</button>
          <button class="btn btn-primary">编辑-批量则</button>
        </div>
        <table class="split-result-table">
          <thead>
            <tr>
              <th><input type="checkbox" v-model="allChecked" @change="handleAllCheck" /></th>
              <th>页序号</th>
              <th>工序名称</th>
              <th>工序编码</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in splitResults" :key="item.id">
              <td><input type="checkbox" v-model="item.checked" @change="handleItemCheck" /></td>
              <td>{{ item.page }}</td>
              <td>{{ item.operationName }}</td>
              <td>{{ item.operationCode }}</td>
              <td>
                <span v-if="item.status === 'success'" class="status-success">✓</span>
                <span v-else-if="item.status === 'error'" class="status-error">✗</span>
              </td>
              <td>
                <button class="btn btn-sm" @click="viewSplitItem(item)">查看</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="form-actions" style="margin-top: 20px;">
          <button type="button" class="btn" @click="showSplitResultForm = false">取消</button>
          <button type="button" class="btn btn-primary" @click="confirmSplitResult">确定</button>
        </div>
      </div>
    </div>

    <!-- 删除确认弹窗 -->
    <div v-if="showDeleteConfirm" class="modal">
      <div class="modal-content">
        <h3>确认删除</h3>
        <p>确定要删除这条记录吗？</p>
        <div class="form-actions">
          <button type="button" class="btn" @click="cancelDelete">取消</button>
          <button type="button" class="btn btn-danger" @click="confirmDelete">确定</button>
        </div>
      </div>
    </div>
    
    <!-- 详情查看弹窗 -->
    <div v-if="showViewForm" class="modal">
      <div class="modal-content">
        <h3>上传信息</h3>
        <div class="form-container">
          <div class="form-row">
            <div class="form-group">
              <label for="viewProductName">* 产品名称：</label>
              <input type="text" id="viewProductName" v-model="viewForm.productName" disabled />
            </div>
            <div class="form-group">
              <label for="viewProcessName">* 工艺名称：</label>
              <input type="text" id="viewProcessName" v-model="viewForm.processName" disabled />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="viewOperationNameField">* 工序名称字段：</label>
              <input type="text" id="viewOperationNameField" v-model="viewForm.operationNameField" disabled />
            </div>
            <div class="form-group">
              <label for="viewOperationNameFieldPosition">* 工序名称字段方位：</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.operationNameFieldPosition" value="right" disabled />
                  右方
                </label>
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.operationNameFieldPosition" value="bottom" disabled />
                  下方
                </label>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="viewOperationVersionField">* 工序版本字段：</label>
              <input type="text" id="viewOperationVersionField" v-model="viewForm.operationVersionField" disabled />
            </div>
            <div class="form-group">
              <label for="viewOperationVersionFieldPosition">* 工序版本字段方位：</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.operationVersionFieldPosition" value="right" disabled />
                  右方
                </label>
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.operationVersionFieldPosition" value="bottom" disabled />
                  下方
                </label>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="viewUploadType">* 上传类型：</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.uploadType" value="SOP" disabled />
                  SOP
                </label>
                <label class="radio-label">
                  <input type="radio" v-model="viewForm.uploadType" value="SIP" disabled />
                  SIP
                </label>
              </div>
            </div>
            <div class="form-group">
              <label for="viewSourceFile">源文件：</label>
              <div class="file-upload-area">
                <div class="file-upload">
                  <span class="upload-icon">+</span>
                </div>
                <div class="file-name">{{ viewForm.fileName || 'YFCS-ZZ-YF0209B_A1-1690CS-SOP0905(1) (1).xlsx' }}</div>
              </div>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="viewMaterialCode">物料编号：</label>
              <select id="viewMaterialCode" v-model="viewForm.materialCode" disabled>
                <option value="">请选择物料编号</option>
                <option value="IF20260408001">IF20260408001</option>
                <option value="M001">M001</option>
                <option value="M002">M002</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn" @click="showViewForm = false">取消</button>
          <button type="button" class="btn btn-primary">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showAddUploadForm: false,
      showAddProductForm: false,
      showExcelUploadForm: false,
      showPDFUploadForm: false,
      showDeleteConfirm: false,
      showViewForm: false,
      deleteId: null,
      viewForm: {
        productName: '',
        processName: '',
        operationNameField: '',
        operationVersionField: '',
        operationNameFieldPosition: 'right',
        operationVersionFieldPosition: 'right',
        uploadType: '',
        fileType: '',
        parseStatus: '',
        uploadTime: '',
        materialCode: '',
        fileName: ''
      },
      uploadForm: {
        productName: '',
        processName: '',
        operationNameField: '',
        operationVersionField: '',
        operationNameFieldPosition: 'right',
        operationVersionFieldPosition: 'right',
        uploadType: 'SOP',
        materialCode: '',
        sourceFile: null
      },
      productForm: {
        type: 'SOP',
        productShortName: '',
        processName: '',
        uploadMethod: 'whole',
        operationName: '',
        operationCode: '',
        version: '',
        taktTime: '',
        workstation: '',
        pdfFile: null
      },
      pdfUploadForm: {
        type: 'SOP',
        productShortName: '',
        processName: '',
        uploadMethod: 'whole',
        operationName: '',
        operationCode: '',
        version: '',
        taktTime: '',
        workstation: '',
        pdfFile: null
      },
      showSplitResultForm: false,
      splitResults: [
        { id: 1, page: 1, operationName: '1', operationCode: '1', status: 'success', checked: true },
        { id: 2, page: 2, operationName: '3', operationCode: '2', status: 'success', checked: true },
        { id: 3, page: 3, operationName: '请输入工序名称', operationCode: '请输入工序编码', status: 'success', checked: true },
        { id: 4, page: 4, operationName: '请输入工序名称', operationCode: '请输入工序编码', status: 'success', checked: true },
        { id: 5, page: 5, operationName: '请输入工序名称', operationCode: '请输入工序编码', status: 'success', checked: true },
        { id: 6, page: 6, operationName: '请输入工序名称', operationCode: '请输入工序编码', status: 'success', checked: true },
        { id: 7, page: 7, operationName: '请输入工序名称', operationCode: '请输入工序编码', status: 'success', checked: true }
      ],
      allChecked: true,
      uploads: [
        {
          id: 1,
          productName: '产品1',
          processName: '产品1',
          operationNameField: '产品1',
          operationVersionField: '产品1',
          uploadType: 'SOP',
          fileType: 'EXCEL',
          parseStatus: '解析成功',
          uploadTime: '2026-04-07 18:02:31'
        },
        {
          id: 2,
          productName: '产品1',
          processName: '工艺1-v0.1',
          operationNameField: '工艺1',
          operationVersionField: 'v0.1',
          uploadType: 'SOP',
          fileType: 'EXCEL',
          parseStatus: '解析成功',
          uploadTime: '2026-04-07 17:39:32'
        },
        {
          id: 3,
          productName: '产品2',
          processName: '工艺2-v1.0',
          operationNameField: '工序名称',
          operationVersionField: '版本',
          uploadType: 'SOP',
          fileType: 'PDF',
          parseStatus: '解析成功',
          uploadTime: '2026-04-08 10:15:23'
        }
      ]
    };
  },
  methods: {
    viewUpload(upload) {
      // 查看上传记录详情
      this.viewForm = {
        productName: upload.productName,
        processName: upload.processName,
        operationNameField: upload.operationNameField,
        operationNameFieldPosition: upload.operationNameFieldPosition || 'right',
        operationVersionField: upload.operationVersionField,
        operationVersionFieldPosition: upload.operationVersionFieldPosition || 'right',
        uploadType: upload.uploadType,
        fileType: upload.fileType,
        parseStatus: upload.parseStatus,
        uploadTime: upload.uploadTime,
        materialCode: upload.materialCode || '',
        fileName: upload.fileName || (upload.fileType === 'PDF' ? 'sample.pdf' : 'YFCS-ZZ-YF0209B_A1-1690CS-SOP0905(1) (1).xlsx')
      };
      this.showViewForm = true;
    },
    editUpload(upload) {
      // 编辑上传记录
      this.uploadForm = {
        productName: upload.productName,
        processName: upload.processName,
        operationNameField: upload.operationNameField,
        operationNameFieldPosition: upload.operationNameFieldPosition || 'right',
        operationVersionField: upload.operationVersionField,
        operationVersionFieldPosition: upload.operationVersionFieldPosition || 'right',
        uploadType: upload.uploadType,
        materialCode: upload.materialCode || ''
      };
      this.showAddUploadForm = true;
    },
    deleteUpload(id) {
      this.deleteId = id;
      this.showDeleteConfirm = true;
    },
    cancelDelete() {
      this.showDeleteConfirm = false;
      this.deleteId = null;
    },
    confirmDelete() {
      // 实现删除功能
      this.showDeleteConfirm = false;
      // 刷新列表
    },
    saveUpload() {
      // 实现保存上传功能
      this.showExcelUploadForm = false;
      // 刷新列表
    },
    saveProduct() {
      // 实现保存产品功能
      this.showAddProductForm = false;
      // 刷新列表
    },
    incrementTaktTime() {
      if (this.productForm.taktTime === '') {
        this.productForm.taktTime = 0;
      }
      this.productForm.taktTime = parseInt(this.productForm.taktTime) + 1;
    },
    decrementTaktTime() {
      if (this.productForm.taktTime === '') {
        this.productForm.taktTime = 0;
      }
      if (parseInt(this.productForm.taktTime) > 0) {
        this.productForm.taktTime = parseInt(this.productForm.taktTime) - 1;
      }
    },
    // 文件上传相关方法
    triggerFileUpload(field) {
      this.$refs[field + 'Input'].click();
    },
    handleFileChange(event, field) {
      const file = event.target.files[0];
      if (file) {
        if (field === 'pdfFile') {
          this.pdfUploadForm.pdfFile = file;
          // 当选择拆分单页上传方式且文件上传完成后，显示拆分结果确认弹窗
          if (this.pdfUploadForm.uploadMethod === 'split') {
            // 模拟文件上传完成后显示拆分结果
            setTimeout(() => {
              this.showSplitResultForm = true;
            }, 1000);
          }
        } else if (field === 'productPdfFile') {
          this.productForm.pdfFile = file;
          // 当选择拆分单页上传方式且文件上传完成后，显示拆分结果确认弹窗
          if (this.productForm.uploadMethod === 'split') {
            // 模拟文件上传完成后显示拆分结果
            setTimeout(() => {
              this.showSplitResultForm = true;
            }, 1000);
          }
        } else if (field === 'sourceFile') {
          this.uploadForm.sourceFile = file;
        }
      }
    },
    previewFile(file) {
      const url = URL.createObjectURL(file);
      window.open(url, '_blank');
    },
    removeFile(field) {
      if (field === 'pdfFile') {
        this.pdfUploadForm.pdfFile = null;
      } else if (field === 'productPdfFile') {
        this.productForm.pdfFile = null;
      } else if (field === 'sourceFile') {
        this.uploadForm.sourceFile = null;
      }
    },
    // PDF上传相关方法
    savePDFUpload() {
      // 实现保存PDF上传功能
      this.showPDFUploadForm = false;
      // 刷新列表
    },
    incrementPDFTaktTime() {
      if (this.pdfUploadForm.taktTime === '') {
        this.pdfUploadForm.taktTime = 0;
      }
      this.pdfUploadForm.taktTime = parseInt(this.pdfUploadForm.taktTime) + 1;
    },
    decrementPDFTaktTime() {
      if (this.pdfUploadForm.taktTime === '') {
        this.pdfUploadForm.taktTime = 0;
      }
      if (parseInt(this.pdfUploadForm.taktTime) > 0) {
        this.pdfUploadForm.taktTime = parseInt(this.pdfUploadForm.taktTime) - 1;
      }
    },
    // 拆分结果确认相关方法
    handleAllCheck() {
      this.splitResults.forEach(item => {
        item.checked = this.allChecked;
      });
    },
    handleItemCheck() {
      const allChecked = this.splitResults.every(item => item.checked);
      this.allChecked = allChecked;
    },
    viewSplitItem(item) {
      // 查看拆分项目
      console.log('查看拆分项目:', item);
    },
    confirmSplitResult() {
      // 确认拆分结果
      this.showSplitResultForm = false;
      // 处理确认逻辑
    },
    // 下载文件方法
    downloadFile(item) {
      // 模拟下载对应上送的PDF文件
      console.log('下载文件:', item);
      // 这里可以实现实际的文件下载逻辑
      // 例如：window.location.href = `/api/download/${item.id}`;
      // 或者创建一个虚拟的PDF文件进行下载
      const fileName = `${item.productName}_${item.processName}.pdf`;
      const content = 'This is a mock PDF file for download.';
      const blob = new Blob([content], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }
};
</script>

<style scoped>
.sop-upload {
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

.link {
  color: #1890ff;
  text-decoration: none;
}

.link:hover {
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
  width: 800px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-height: 90vh;
  overflow-y: auto;
}

.form-container {
  margin-bottom: 20px;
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
  align-items: flex-start;
  gap: 10px;
}

.form-group label {
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
  min-width: 120px;
  margin-top: 5px;
}

.form-group input,
.form-group select {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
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

.file-upload-area {
  flex: 1;
}

.file-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  width: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
}

.file-upload:hover {
  border-color: #1890ff;
  background-color: #f0f8ff;
}

.upload-icon {
  font-size: 24px;
  color: #d9d9d9;
  transition: all 0.3s;
}

.file-upload:hover .upload-icon {
  color: #1890ff;
}

.file-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.file-name {
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
  text-align: center;
  word-break: break-all;
}

.preview-btn,
.remove-btn {
  padding: 4px 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  font-size: 12px;
  margin: 2px;
  transition: all 0.3s;
}

.preview-btn:hover,
.remove-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.preview-btn {
  margin-right: 5px;
}

.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.modal-content h3 {
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: bold;
}

.tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #e8e8e8;
}

.tab {
  padding: 10px 20px;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
}

.tab:hover {
  color: #1890ff;
}

.tab.active {
  color: #1890ff;
  border-bottom-color: #1890ff;
}

.counter {
  display: flex;
  align-items: center;
  gap: 5px;
  flex: 1;
}

.counter-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #d9d9d9;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
}

.counter input {
  flex: 1;
  text-align: center;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 8px;
}

/* 拆分结果确认弹窗样式 */
.split-result-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
  gap: 10px;
}

.split-result-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.split-result-table th,
.split-result-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e8e8e8;
}

.split-result-table th {
  background-color: #fafafa;
  font-weight: bold;
  font-size: 14px;
}

.status-success {
  color: #52c41a;
  font-size: 16px;
}

.status-error {
  color: #ff4d4f;
  font-size: 16px;
}

.btn-sm {
  padding: 4px 12px;
  font-size: 12px;
}
</style>