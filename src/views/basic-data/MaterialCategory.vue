<template>
  <div class="material-category">
    <div class="breadcrumb">
      基础数据 > 物料分类
    </div>
    <div class="filter-bar">
      <div class="filter-item">
        <select class="filter-select">
          <option value="name">名称</option>
        </select>
        <div class="search-input">
          <input type="text" placeholder="请输入" class="filter-input" />
          <span class="search-icon">🔍</span>
        </div>
        <button class="btn">重置</button>
      </div>
      <div class="action-buttons">
        <button class="btn btn-primary" @click="showAddForm = true">+ 添加</button>
        <button class="btn">展开全部</button>
        <button class="btn">折叠全部</button>
      </div>
    </div>
    <div class="category-tree">
      <div class="tree-header">
        <span class="tag material-tag">物料</span>
        <span class="tag product-tag">产品</span>
      </div>
      <div class="tree-content">
        <div v-for="category in categories" :key="category.id" class="tree-node">
          <div class="node-header" @click="toggleNode(category)">
            <span v-if="category.children && category.children.length > 0" class="expand-icon">{{ category.expanded ? '▼' : '▶' }}</span>
            <span v-else class="expand-icon-placeholder"></span>
            <span class="node-name">{{ category.name }}</span>
            <div class="node-actions">
              <button class="action-btn" @click.stop="openActionMenu($event, category)">
                <span class="icon">⋮</span>
              </button>
              <span :class="['category-tag', category.type === 'material' ? 'material-tag' : 'product-tag']">
                {{ category.type === 'material' ? '物料' : '产品' }}
              </span>
            </div>
          </div>
          <div v-if="category.children && category.children.length > 0 && category.expanded" class="tree-children">
            <div v-for="child in category.children" :key="child.id" class="tree-node">
              <div class="node-header" @click="toggleNode(child)">
                <span v-if="child.children && child.children.length > 0" class="expand-icon">{{ child.expanded ? '▼' : '▶' }}</span>
                <span v-else class="expand-icon-placeholder"></span>
                <span class="node-name">{{ child.name }}</span>
                <div class="node-actions">
                  <button class="action-btn" @click.stop="openActionMenu($event, child)">
                    <span class="icon">⋮</span>
                  </button>
                  <span :class="['category-tag', child.type === 'material' ? 'material-tag' : 'product-tag']">
                    {{ child.type === 'material' ? '物料' : '产品' }}
                  </span>
                </div>
              </div>
              <div v-if="child.children && child.children.length > 0 && child.expanded" class="tree-children">
                <div v-for="grandchild in child.children" :key="grandchild.id" class="tree-node">
                  <div class="node-header">
                    <span class="expand-icon-placeholder"></span>
                    <span class="node-name">{{ grandchild.name }}</span>
                    <div class="node-actions">
                      <button class="action-btn" @click.stop="openActionMenu($event, grandchild)">
                        <span class="icon">⋮</span>
                      </button>
                      <span :class="['category-tag', grandchild.type === 'material' ? 'material-tag' : 'product-tag']">
                        {{ grandchild.type === 'material' ? '物料' : '产品' }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 操作菜单 -->
    <div v-if="showActionMenu && actionMenuCategory" class="action-menu" :style="{ top: actionMenuTop + 'px', left: actionMenuLeft + 'px' }">
      <ul>
        <li @click="editCategory(actionMenuCategory)">
          <span class="menu-icon">✏️</span>
          <span>修改</span>
        </li>
        <li @click="addSubCategory(actionMenuCategory)">
          <span class="menu-icon">➕</span>
          <span>添加子节点</span>
        </li>
        <li @click="confirmDelete(actionMenuCategory.id)">
          <span class="menu-icon">🗑️</span>
          <span>删除</span>
        </li>
      </ul>
    </div>
    <!-- 添加弹窗 -->
    <div v-if="showAddForm" class="modal">
      <div class="modal-content">
        <h3>添加</h3>
        <form @submit.prevent="saveCategory">
          <div class="form-group">
            <label for="parentId">* 上级机构：</label>
            <select id="parentId" v-model="formData.parentId" class="form-control" required>
              <option value="">请选择</option>
              <option v-for="category in allCategories" :key="category.id" :value="category.id">{{ category.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label for="name">* 名称：</label>
            <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" class="form-control" required />
          </div>
          <div class="form-group">
            <label for="type">* 类型：</label>
            <select id="type" v-model="formData.type" class="form-control" required>
              <option value="">请选择</option>
              <option value="material">物料</option>
              <option value="product">产品</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
            <button type="submit" class="btn btn-primary">确定</button>
          </div>
        </form>
      </div>
    </div>
    <!-- 修改弹窗 -->
    <div v-if="showEditForm" class="modal">
      <div class="modal-content">
        <h3>修改</h3>
        <form @submit.prevent="saveCategory">
          <div class="form-group">
            <label for="parentId">* 上级机构：</label>
            <select id="parentId" v-model="formData.parentId" class="form-control" required>
              <option value="">请选择</option>
              <option v-for="category in allCategories" :key="category.id" :value="category.id" :disabled="category.id === formData.id">{{ category.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label for="name">* 名称：</label>
            <input type="text" id="name" v-model="formData.name" placeholder="请输入名称" class="form-control" required />
          </div>
          <div class="form-group">
            <label for="type">* 类型：</label>
            <select id="type" v-model="formData.type" class="form-control" required>
              <option value="">请选择</option>
              <option value="material">物料</option>
              <option value="product">产品</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" class="btn" @click="cancelForm">取消</button>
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
          <button type="button" class="btn btn-danger" @click="deleteCategory">确定</button>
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
      showActionMenu: false,
      actionMenuCategory: null,
      actionMenuTop: 0,
      actionMenuLeft: 0,
      formData: {
        id: '',
        parentId: '',
        name: '',
        type: ''
      },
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
      deleteId: null
    }
  },
  computed: {
    allCategories() {
      // 递归获取所有分类，用于下拉选择
      const getAllCategories = (categories) => {
        let result = [];
        categories.forEach(category => {
          result.push(category);
          if (category.children && category.children.length > 0) {
            result = result.concat(getAllCategories(category.children));
          }
        });
        return result;
      };
      return getAllCategories(this.categories);
    }
  },
  methods: {
    reset() {
      // 重置筛选条件
    },
    toggleNode(node) {
      if (node.children && node.children.length > 0) {
        node.expanded = !node.expanded;
      }
    },
    openActionMenu(event, category) {
      event.stopPropagation();
      this.actionMenuCategory = category;
      
      // 计算菜单位置，显示在点击元素的下方
      const rect = event.target.getBoundingClientRect();
      this.actionMenuTop = rect.bottom + window.scrollY;
      this.actionMenuLeft = rect.left + window.scrollX;
      this.showActionMenu = true;
      
      // 点击其他地方关闭菜单
      setTimeout(() => {
        document.addEventListener('click', this.closeActionMenu);
      }, 100);
    },
    closeActionMenu() {
      this.showActionMenu = false;
      this.actionMenuCategory = null;
      document.removeEventListener('click', this.closeActionMenu);
    },
    editCategory(category) {
      this.formData = {
        id: category.id,
        parentId: category.parentId || '',
        name: category.name,
        type: category.type
      };
      this.showEditForm = true;
      this.closeActionMenu();
    },
    addSubCategory(category) {
      this.formData = {
        id: '',
        parentId: category.id,
        name: '',
        type: category.type
      };
      this.showAddForm = true;
      this.closeActionMenu();
    },
    confirmDelete(id) {
      this.deleteId = id;
      this.showDeleteConfirm = true;
      this.closeActionMenu();
    },
    deleteCategory() {
      // 实现删除功能
      this.showDeleteConfirm = false;
      // 刷新列表
    },
    cancelDelete() {
      this.showDeleteConfirm = false;
      this.deleteId = null;
    },
    saveCategory() {
      // 实现保存功能
      this.showAddForm = false;
      this.showEditForm = false;
      // 刷新列表
    },
    cancelForm() {
      this.showAddForm = false;
      this.showEditForm = false;
      this.formData = {
        id: '',
        parentId: '',
        name: '',
        type: ''
      };
    }
  }
}
</script>

<style scoped>
.material-category {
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
.action-buttons {
  display: flex;
  gap: 10px;
}
.action-buttons button {
  padding: 8px 15px;
}
.category-tree {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}
.tree-header {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 20px;
}
.tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}
.material-tag {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}
.product-tag {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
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
.node-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  transition: background-color 0.3s;
}
.action-btn:hover {
  background-color: #f0f0f0;
}
.icon {
  font-size: 16px;
  color: #000;
}
.category-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}
.tree-children {
  margin-left: 20px;
  margin-top: 5px;
}
.action-menu {
  position: fixed;
  background-color: white;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}
.action-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.action-menu li {
  padding: 8px 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  min-width: 100px;
}
.action-menu li:hover {
  background-color: #f0f0f0;
}
.menu-icon {
  margin-right: 8px;
  font-size: 12px;
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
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
.modal-content h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: 600;
}
.form-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
