import Home from "@/pages/home/Home.vue";
import Lugares from "@/pages/Lugares/Lugares.vue";
import Proceso from "@/pages/Proceso/Proceso.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import PersonajesLayout from "@/pages/Personajes/Layout.vue";
import PersonajesAbout from "@/pages/Personajes/Marco.vue";
import PersonajesGallery from "@/pages/Personajes/Cuadros.vue";
import PersonajesDetail from "@/pages/Personajes/Circa.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/lugares',
      name: 'lugares',
      component: Lugares
    },
    {
      path: '/proceso',
      name: 'proceso',
      component: Proceso
    },
    {
      path: '/personajes',
      name: 'personajes',
      component: PersonajesLayout,
      children: [
        {
          path: '',
          redirect: '/personajes/about'
        },
        {
            path: 'about',
            component: PersonajesAbout 
        },
        {
          path: 'gallery',
          component: PersonajesGallery
        },
            {
              path: 'gallery/:id',
              component: PersonajesDetail
            }
          ]
        },
            
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})