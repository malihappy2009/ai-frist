import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DataManager from '../views/DataManager.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/data-manager',
    name: 'DataManager',
    component: DataManager
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router