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
            component: ()=> import ("../views/Products/ProductView.vue")
        },
        {
            path: '/products/:id',
            name: 'getproductbyid',
            component: ()=> import("../views/Products/GetProductByID.vue")
        }
        ,
          {
            path: "/carts",
            name: "carts",
            component: ()=> import ("../views/Carts/CartView.vue")
        },
        {
            path: "/carts/:id",
            name: "getcartbyid",
            component: ()=> import ("../views/Carts/GetCartByID.vue")
        },

        {
            path: "/users",
            name: "users",
            component: () => import("../views/Users/User.vue")
        }
        
    ]
})

export default router