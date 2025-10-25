import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue"
import Bedroom from "@/pages/Bedroom.vue"
import Bag from "@/pages/Bag"
import SingleProduct from "@/components/SingleProduct.vue";

const roter = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/bedroom', component: Bedroom },
        { path: '/bag', component: Bag },
        { path: '/bedroom/:id', name: 'Current', component: SingleProduct, props: true },


    ]
})
export default roter;