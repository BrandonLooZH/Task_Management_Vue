import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: () => import('@/views/TaskListView.vue') },
    { path: '/tasks/:id', component: () => import('@/views/TaskEditView.vue') },
  ],
})

export default router