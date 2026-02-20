import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../pages/Landing.vue'
import Creator from '../pages/Creator.vue'
import Rules from '../pages/Rules.vue'
import Combat from '../pages/Combat.vue'
import About from '../pages/About.vue'
import Wiki from '../pages/Wiki.vue'

const routes = [
  { path: '/', name: 'Landing', component: Landing },
  { path: '/create', name: 'Creator', component: Creator },
  { path: '/rules', name: 'Rules', component: Rules },
  { path: '/combat', name: 'Combat', component: Combat },
  { path: '/about', name: 'About', component: About },
  { path: '/wiki', name: 'Wiki', component: Wiki }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
