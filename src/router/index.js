import { createRouter, createWebHashHistory } from 'vue-router'
import TenantManagement from '../views/account-management/TenantManagement.vue'
import RoleManagement from '../views/account-management/RoleManagement.vue'
import UserManagement from '../views/account-management/UserManagement.vue'
import DepartmentManagement from '../views/account-management/DepartmentManagement.vue'
import PositionManagement from '../views/account-management/PositionManagement.vue'
import TenantDeviceManagement from '../views/tablet-management/TenantDeviceManagement.vue'
import UnitManagement from '../views/basic-data/UnitManagement.vue';
import SpecManagement from '../views/basic-data/SpecManagement.vue';
import MaterialCategory from '../views/basic-data/MaterialCategory.vue';
import CustomerManagement from '../views/basic-data/CustomerManagement.vue';
import SupplierManagement from '../views/basic-data/SupplierManagement.vue';
import MaterialManagement from '../views/basic-data/MaterialManagement.vue';
import SpecDetail from '../views/basic-data/SpecDetail.vue';
import SOPUpload from '../views/process-management/SOPUpload.vue';
import OfficialProcess from '../views/process-management/OfficialProcess.vue';
import WorkOrder from '../views/production-management/WorkOrder.vue';
import EntityProductionLine from '../views/production-management/EntityProductionLine.vue';
import ProductionScheduling from '../views/production-management/ProductionScheduling.vue';

const routes = [
  {
    path: '/',
    redirect: '/system/tenant/index'
  },
  {
    path: '/system/tenant/index',
    name: 'TenantManagement',
    component: TenantManagement
  },
  {
    path: '/system/role/index',
    name: 'RoleManagement',
    component: RoleManagement
  },
  {
    path: '/user',
    name: 'UserManagement',
    component: UserManagement
  },
  {
    path: '/department',
    name: 'DepartmentManagement',
    component: DepartmentManagement
  },
  {
    path: '/position',
    name: 'PositionManagement',
    component: PositionManagement
  },
  {
    path: '/tablet/tenant-device/index',
    name: 'TenantDeviceManagement',
    component: TenantDeviceManagement
  },
  {
    path: '/basic-data/unit/index',
    name: 'UnitManagement',
    component: UnitManagement
  },
  {
    path: '/basic-data/spec/index',
    name: 'SpecManagement',
    component: SpecManagement
  },
  {
    path: '/basic-data/material-category/index',
    name: 'MaterialCategory',
    component: MaterialCategory
  },
  {
    path: '/basic-data/customer/index',
    name: 'CustomerManagement',
    component: CustomerManagement
  },
  {
    path: '/basic-data/supplier/index',
    name: 'SupplierManagement',
    component: SupplierManagement
  },
  {
    path: '/basic-data/material/index',
    name: 'MaterialManagement',
    component: MaterialManagement
  },
  {
    path: '/basic-data/spec/detail',
    name: 'SpecDetail',
    component: SpecDetail
  },
  {
    path: '/process-management/sop/index',
    name: 'SOPUpload',
    component: SOPUpload
  },
  {
    path: '/process-management/official/index',
    name: 'OfficialProcess',
    component: OfficialProcess
  },
  {
    path: '/production-management/work-order/index',
    name: 'WorkOrder',
    component: WorkOrder
  },
  {
    path: '/production-management/entity-production-line/index',
    name: 'EntityProductionLine',
    component: EntityProductionLine
  },
  {
    path: '/production-management/production-scheduling/index',
    name: 'ProductionScheduling',
    component: ProductionScheduling
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router