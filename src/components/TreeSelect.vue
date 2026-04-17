<template>
  <div class="tree-select">
    <div class="tree-select-trigger" @click="toggleDropdown">
      <span>{{ selectedLabel || '请选择' }}</span>
      <span class="tree-select-arrow">{{ isDropdownOpen ? '▼' : '▶' }}</span>
    </div>
    <div v-if="isDropdownOpen" class="tree-select-dropdown">
      <div class="tree-select-menu">
        <!-- 顶级部门选项 -->
        <div class="tree-node">
          <div class="tree-node-content">
            <span class="tree-node-placeholder"></span>
            <span class="tree-node-label" @click.stop="selectNode({ id: 0, name: '顶级部门', parentId: -1 })">顶级部门</span>
          </div>
        </div>
        <!-- 部门树 -->
        <div class="tree-node" v-for="node in treeData.filter(n => n.parentId === 0)" :key="node.id">
          <div class="tree-node-content" @click="toggleNode(node.id)">
            <span v-if="hasChildren(node.id)" class="tree-node-toggle">
              {{ expandedNodes.has(node.id) ? '▼' : '▶' }}
            </span>
            <span v-else class="tree-node-placeholder"></span>
            <span class="tree-node-label" @click.stop="selectNode(node)">{{ node.name }}</span>
          </div>
          <div v-if="expandedNodes.has(node.id) && hasChildren(node.id)" class="tree-node-children">
            <div 
              v-for="child in getChildren(node.id)" 
              :key="child.id" 
              class="tree-node"
              :style="{ marginLeft: '20px' }"
            >
              <div class="tree-node-content" @click="toggleNode(child.id)">
                <span v-if="hasChildren(child.id)" class="tree-node-toggle">
                  {{ expandedNodes.has(child.id) ? '▼' : '▶' }}
                </span>
                <span v-else class="tree-node-placeholder"></span>
                <span class="tree-node-label" @click.stop="selectNode(child)">{{ child.name }}</span>
              </div>
              <div v-if="expandedNodes.has(child.id) && hasChildren(child.id)" class="tree-node-children">
                <div 
                  v-for="grandchild in getChildren(child.id)" 
                  :key="grandchild.id" 
                  class="tree-node"
                  :style="{ marginLeft: '20px' }"
                >
                  <div class="tree-node-content">
                    <span class="tree-node-placeholder"></span>
                    <span class="tree-node-label" @click.stop="selectNode(grandchild)">{{ grandchild.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TreeSelect',
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    treeData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isDropdownOpen: false,
      expandedNodes: new Set(),
      selectedId: this.value,
      selectedLabel: ''
    }
  },
  watch: {
    value: {
      handler(newValue) {
        this.selectedId = newValue
        this.updateSelectedLabel()
      },
      immediate: true
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    toggleDropdown() {
      this.isDropdownOpen = !this.isDropdownOpen
    },
    toggleNode(id) {
      if (this.expandedNodes.has(id)) {
        this.expandedNodes.delete(id)
      } else {
        this.expandedNodes.add(id)
      }
    },
    selectNode(node) {
      this.selectedId = node.id
      this.selectedLabel = node.name
      this.$emit('input', node.id)
      this.$emit('change', node)
      this.isDropdownOpen = false
    },
    hasChildren(id) {
      return this.treeData.some(node => node.parentId === id)
    },
    getChildren(id) {
      return this.treeData.filter(node => node.parentId === id)
    },
    updateSelectedLabel() {
      const node = this.treeData.find(n => n.id === this.selectedId)
      this.selectedLabel = node ? node.name : ''
    },
    handleClickOutside(event) {
      if (!this.$el.contains(event.target)) {
        this.isDropdownOpen = false
      }
    }
  }
}
</script>

<style scoped>
.tree-select {
  position: relative;
  width: 100%;
}

.tree-select-trigger {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border: none;
  border-radius: 0;
  cursor: pointer;
  background-color: transparent;
  min-width: 200px;
  width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  color: #333;
  height: 32px;
}

.tree-select-arrow {
  font-size: 12px;
  color: #999;
}

.tree-select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  margin-top: 4px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  max-height: 250px;
  overflow-y: auto;
}

.tree-select-menu {
  padding: 8px 0;
}

.tree-node {
  padding: 4px 0;
}

.tree-node-content {
  display: flex;
  align-items: center;
  padding: 4px 16px;
  cursor: pointer;
}

.tree-node-content:hover {
  background-color: #f5f5f5;
}

.tree-node-toggle {
  display: inline-block;
  width: 16px;
  height: 16px;
  line-height: 16px;
  text-align: center;
  font-size: 12px;
  user-select: none;
  margin-right: 4px;
}

.tree-node-placeholder {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 4px;
}

.tree-node-label {
  flex: 1;
}

.tree-node-children {
  margin-left: 16px;
}
</style>