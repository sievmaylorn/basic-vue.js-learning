import { createRouter, createWebHistory} from 'vue-router'

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: "/",
            redirect: "/products"
        },
        {
            path: "/products",
            name: "Products",
            component: ()=> import ("../views/ProductView.vue")
        }
        ,
          {
            path: "/cart",
            name: "carts",
            component: ()=> import ("../views/CartView.vue")
        }
    ]
})

export default router