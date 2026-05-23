import { createRouter, createWebHistory } from 'vue-router'
import TaskList from '../components/TaskList.vue'
import TaskAdd from '../components/TaskAdd.vue'
import TaskDetail from '../components/TaskDetail.vue'
import TaskDeleted from '../components/TaskDeleted.vue'
import TaskCompleted from '../components/TaskCompleted.vue'
import AboutView from '../components/AboutView.vue'

const routes = [
    ['/', TaskList],
    ['/add', TaskAdd],
    ['/task/:id', TaskDetail],
    ['/task/:id/delete', TaskDeleted],
    ['/task/:id/complete', TaskCompleted],
    ['/about', AboutView],
].map(([path, component]) => ({ path, component }))

export default createRouter({
    history: createWebHistory(),
    routes
})
