<template>
  <div class="container">
    <div class="sidebar">
      <h2>ESOP系统</h2>
      <ul class="menu">
        <li>
          <a href="#">账户管理</a>
          <ul class="submenu">
            <li><router-link to="/system/tenant/index">租户管理</router-link></li>
            <li><router-link to="/system/role/index">角色管理</router-link></li>
            <li><router-link to="/user">用户管理</router-link></li>
            <li><router-link to="/department">部门管理</router-link></li>
            <li><router-link to="/position">岗位管理</router-link></li>
          </ul>
        </li>
        <li>
          <a href="#">平板管理</a>
          <ul class="submenu">
            <li><router-link to="/tablet/tenant-device/index">租户设备</router-link></li>
          </ul>
        </li>
        <li>
          <a href="#">基础数据</a>
          <ul class="submenu">
            <li><router-link to="/basic-data/unit/index">计量单位</router-link></li>
            <li><router-link to="/basic-data/spec/index">规格书管理</router-link></li>
            <li><router-link to="/basic-data/material-category/index">物料分类</router-link></li>
            <li><router-link to="/basic-data/material/index">物料管理</router-link></li>
            <!-- 暂时隐藏 -->
            <!-- <li><a href="#">自定义数据</a></li> -->
            <!-- 暂时隐藏 -->
            <li><router-link to="/basic-data/customer/index">客户管理</router-link></li>
            <li><router-link to="/basic-data/supplier/index">供应商管理</router-link></li>
          </ul>
        </li>
        <li>
          <a href="#">工艺管理</a>
          <ul class="submenu">
            <li><router-link to="/process-management/sop/index">SOP上传</router-link></li>
            <li><router-link to="/process-management/official/index">正式工艺</router-link></li>
            <!-- 暂时隐藏 -->
            <!-- <li><a href="#">EOL工艺</a></li> -->
            <!-- <li><a href="#">工艺发行</a></li> -->
            <!-- <li><a href="#">工艺变更申请</a></li> -->
            <!-- 暂时隐藏 -->
          </ul>
        </li>
        <li>
          <a href="#">生产管理</a>
          <ul class="submenu">
            <li><router-link to="/production-management/work-order/index">生产工单</router-link></li>
            <!-- 暂时隐藏 -->
            <!-- <li><a href="#">工单SN</a></li> -->
            <!-- <li><a href="#">工段管理</a></li> -->
            <!-- <li><a href="#">班别管理</a></li> -->
            <!-- 暂时隐藏 -->
            <li><router-link to="/production-management/entity-production-line/index">实体产线</router-link></li>
            <li><router-link to="/production-management/production-scheduling/index">产线排产</router-link></li>
            <!-- 暂时隐藏 -->
            <!-- <li><a href="#">实时工序</a></li> -->
            <!-- <li><a href="#">临时工艺审批</a></li> -->
            <!-- <li><a href="#">SN查重</a></li> -->
            <!-- <li><a href="#">产品附件模板</a></li> -->
            <!-- <li><a href="#">产品附件绑定</a></li> -->
            <!-- <li><a href="#">产品附件记录</a></li> -->
            <!-- 暂时隐藏 -->
          </ul>
        </li>
        <!-- 暂时隐藏 -->
        <!-- <li>
          <a href="#">大屏看板</a>
          <ul class="submenu">
            <li><a href="#">看板列表</a></li>
          </ul>
        </li>
        <li>
          <a href="#">报工管理</a>
          <ul class="submenu">
            <li><a href="#">员工出勤</a></li>
            <li><a href="#">报工记录</a></li>
            <li><a href="#">报工统计</a></li>
          </ul>
        </li>
        <li>
          <a href="#">过站管理</a>
          <ul class="submenu">
            <li><a href="#">过站工序</a></li>
            <li><a href="#">过站工艺</a></li>
            <li><a href="#">工作时段</a></li>
            <li><a href="#">过站记录</a></li>
            <li><a href="#">不良类型</a></li>
            <li><a href="#">不良管理</a></li>
            <li><a href="#">维修记录</a></li>
            <li><a href="#">工单数据</a></li>
            <li><a href="#">工单统计</a></li>
          </ul>
        </li>
        <li>
          <a href="#">安灯系统</a>
          <ul class="submenu">
            <li><a href="#">安灯类型</a></li>
            <li><a href="#">安灯线体</a></li>
            <li><a href="#">语音通知</a></li>
            <li><a href="#">异常原因及方案</a></li>
            <li><a href="#">安灯记录</a></li>
            <li><a href="#">综合良率管理</a></li>
            <li><a href="#">生产良率管理</a></li>
            <li><a href="#">异常良率记录</a></li>
            <li><a href="#">通知任务下发</a></li>
            <li><a href="#">通知首页提醒</a></li>
          </ul>
        </li>
        <li>
          <a href="#">工具管理</a>
          <ul class="submenu">
            <li><a href="#">工具类型</a></li>
            <li><a href="#">工具台账</a></li>
            <li><a href="#">校准记录</a></li>
            <li><a href="#">保养记录</a></li>
            <li><a href="#">工位设备</a></li>
            <li><a href="#">安全指导书</a></li>
            <li><a href="#">点检班次</a></li>
            <li><a href="#">点检策略</a></li>
            <li><a href="#">点检记录</a></li>
            <li><a href="#">点检状态</a></li>
            <li><a href="#">首件报告</a></li>
            <li><a href="#">首件记录</a></li>
            <li><a href="#">维修转件本</a></li>
            <li><a href="#">转件记录</a></li>
            <li><a href="#">验收单管理</a></li>
            <li><a href="#">验收单记录</a></li>
          </ul>
        </li>
        <li>
          <a href="#">全员精益</a>
          <ul class="submenu">
            <li><a href="#">会话列表</a></li>
          </ul>
        </li>
        <li>
          <a href="#">电子印章</a>
          <ul class="submenu">
            <li><a href="#">模板配置</a></li>
          </ul>
        </li>
        <li>
          <a href="#">流程配置</a>
          <ul class="submenu">
            <li><a href="#">流程表单</a></li>
            <li><a href="#">用户分组</a></li>
            <li><a href="#">项目人员</a></li>
            <li><a href="#">流程模型</a></li>
          </ul>
        </li>
        <li>
          <a href="#">任务管理</a>
          <ul class="submenu">
            <li><a href="#">我的流程</a></li>
            <li><a href="#">待办任务</a></li>
            <li><a href="#">已办任务</a></li>
          </ul>
        </li>
        <li>
          <a href="#">上岗证管理</a>
          <ul class="submenu">
            <li><a href="#">上岗证总览</a></li>
            <li><a href="#">上岗证明细</a></li>
          </ul>
        </li> -->
        <!-- 暂时隐藏 -->
      </ul>
    </div>
    <div class="main-container">
      <div class="header">
        <div class="header-left">
          <h1>ESOP系统</h1>
        </div>
        <div class="header-right">
          <select v-model="selectedTenant" readonly>
            <option value="中移物联网有限公司">中移物联网有限公司</option>
          </select>
          <div class="notification">🔔</div>
          <div class="user">👤</div>
        </div>
      </div>
      <div class="main-content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      title: 'ESOP系统',
      selectedTenant: '中移物联网有限公司'
    }
  }
}
</script>