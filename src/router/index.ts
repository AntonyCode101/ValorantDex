import { createRouter, createWebHistory } from 'vue-router'
import ListAgents from '@/views/ListAgents.vue'
import InfoAgent from '@/views/InfoAgent.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'list-agents',
      component: ListAgents,
    },
    {
      path: '/agent/:id',
      name: 'info-agent',
      component: InfoAgent,
    },
  ],
})

export default router