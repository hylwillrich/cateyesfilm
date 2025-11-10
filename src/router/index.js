import Vue from 'vue'
import VueRouter from 'vue-router'

import order from '../components/hyl/userinfo/order.vue'
import info from '../components/hyl/userinfo/info.vue'
import maMovie from '../components/hyl/userinfo/maMovie.vue'
import maCinema from '../components/hyl/userinfo/maCinema.vue'
import maList from '../components/hyl/userinfo/maList.vue'

Vue.use(VueRouter)

import HomePage from '../views/HomePage.vue'
import Search from '../views/Search.vue'
import HomeView from '../views/HomeView.vue'



Vue.use(VueRouter)

const routes = [


    //默认页面为首页
    {
        path: '/',
        component: HomePage
    },
    // 首页
    {
        path: '/HomePage',
        component: HomePage
    },
    //搜索
    {
        path: '/Search',
        component: Search,
        children: [{
            path: 'film',
            component: () =>
                import('../components/Search/film.vue')
        },
        {
            path: 'people',
            component: () =>
                import('../components/Search/people.vue')
        },
        {
            path: 'SearchCinema',
            component: () =>
                import('../components/Search/SearchCinema.vue')
        },
        ]
    },

    {
        path: '/login',
        name: 'login',
        component: () =>
            import('../views/LoginView.vue')
    },
    {
        path: '/register',
        name: 'register',
        component: () =>
            import('../views/RegisterView.vue')
    },

    {
        path: '/userinfo',
        name: 'userinfo',
        component: () =>
            import('../views/UserinfoView.vue'),
        children: [{
            path: 'order',
            component: order,
        },
        {
            path: 'info',
            component: info,
        },{
            path: 'maMovie',
            component: maMovie,
        },{
            path: 'maCinema',
            component: maCinema,
        },{
            path: 'maList',
            component: maList,
        },

        ]
    },

    {

        path: '/films',
        name: 'films',
        component: () => import('../views/Films.vue')
    },
    {
        path: '/userinfo',
        name: 'userinfo',
        component: () => import('../views/UserinfoView.vue'),
        children: [{
            path: 'order',
            component: order,
        }, {
            path: 'info',
            component: info,
        }]
    },
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/movieinfo',
        name: "movieinfo",
        component: () => import('../views/movieinfo.vue')

    },
    // 徐驰
    {
        path: '/cinema',
        name: 'cinema',
        component: () =>
            import("@/views/cinemad.vue"),
        children: [{
            path: 'Studios',
            component: () =>
                import("@/components/xc/cinemad/showcinema.vue")
        }]

    },
    {
        path: '/chooseSeat',
        name: "chooseSeat",
        component: () => import('../views/ChooseSeat.vue')

    },
    {
        path: '/pay',
        name: "pay",
        component: () => import('../views/pay.vue')

    }

]

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes
})
export default router

