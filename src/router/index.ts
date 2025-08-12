import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import StoryOne from '@/components/StoryOne.vue'

const routes: RouteRecordRaw[] = [
    { path: '/', redirect: { name: 'one' } },
    { path: '/one', name: 'one', component: StoryOne, meta: { title: 'Story One' } },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    }
})

router.afterEach((to) => {
    document.title = (to.meta.title as string) ?? 'NYTimes Story'
})

export default router
