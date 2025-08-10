import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Products from '../views/Products.vue'
import Cart from '../views/Cart.vue'
import Home from '../views/Home.vue'

const routes = [
  { path: '/login', component: Login },
  { path: '/products', component: Products },
  { path: '/cart', component: Cart },
  { path: '/', name: 'Home', component: Home }

]

export default createRouter({
  history: createWebHistory(),
  routes
})
