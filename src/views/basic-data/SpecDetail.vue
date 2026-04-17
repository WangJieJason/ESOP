<template>
  <div class="spec-detail">
    <div class="breadcrumb">
      <span>物料管理</span> > <span>规格书详情</span>
    </div>
    <div class="spec-content">
      <h2 class="spec-title">{{ specName }}</h2>
      <div class="spec-info">
        <span class="upload-time">上传时间: 2026-04-03 09:55:46</span>
        <span class="file-type">文件类型: PDF</span>
      </div>
      <div class="spec-body">
        <h3>1. 规格说明</h3>
        <p>这里是 {{ specName }} 的规格书内容示例。</p>
        <p>本说明书包含了产品的详细规格、技术参数、使用方法等信息。</p>
        
        <h3>2. 技术参数</h3>
        <ul class="parameter-list">
          <li>参数1: 示例值</li>
          <li>参数2: 示例值</li>
          <li>参数3: 示例值</li>
        </ul>
        
        <h3>3. 使用方法</h3>
        <ol class="usage-list">
          <li>步骤一</li>
          <li>步骤二</li>
          <li>步骤三</li>
        </ol>
        
        <h3>4. 注意事项</h3>
        <ol class="notice-list">
          <li>注意事项一</li>
          <li>注意事项二</li>
          <li>注意事项三</li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SpecDetail',
  data() {
    return {
      specName: ''
    }
  },
  mounted() {
    // 从路由参数中获取specName
    this.specName = this.$route.query.specName || '规格书'
  }
}
</script>

<style scoped>
.spec-detail {
  height: 100%;
  padding: 20px;
  background-color: white;
}

.breadcrumb {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}

.spec-content {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
}

.spec-title {
  text-align: center;
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}

.spec-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e8e8e8;
  font-size: 14px;
  color: #666;
}

.spec-body {
  line-height: 1.6;
  color: #333;
}

.spec-body h3 {
  margin-top: 30px;
  margin-bottom: 15px;
  font-size: 18px;
  color: #333;
}

.spec-body p {
  margin-bottom: 15px;
}

.parameter-list,
.usage-list,
.notice-list {
  margin-left: 20px;
  margin-bottom: 20px;
}

.parameter-list li,
.usage-list li,
.notice-list li {
  margin-bottom: 10px;
}
</style>