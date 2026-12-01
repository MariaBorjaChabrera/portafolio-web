<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';


</script>

<template>
    <div class="grid grid-rows-[auto_1fr_auto] min-h-screen ">

        <heather class="bg-cyan-500 px-4 py-4">
            <nav
                aria-label="Navegación de personajes"
                class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3"
                >
            <RouterLink 
                to="/personajes/about"
                active-class= "bg-sky-200 text-cyan-800"
                class="rounded-full px-4 py-2 font-medium text-white transition-colors hover:bg-sky/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
                >
                Movimiento
            </RouterLink>
            <RouterLink 
            to="/personajes/gallery"
            active-class= "bg-sky-200 text-cyan-800"
            class="rounded-full px-4 py-2 font-medium text-white transition-colors hover:bg-sky/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
            >
                Cuadros
            </RouterLink>
            <Button
                as-child
                class="h-auto rounded-full bg-sky-300 px4 py-2 font-medium text-sky-950 transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <RouterLink to="/">
                Volver
                </RouterLink>
            </Button>
        </nav>
        </heather>
        <main>
            <RouterView />
        </main>
        <footer class="bg-sky-800 text-center text-white py-6">
        <h1>Esta página no es oficial (pero esta hecha con mucho cariño)
        <p>Toda la información que aparece en esta página es de carácter informativo</p>
        <p>Información Recopilada por: El Ministerio de Cultura, fundación Bancaja y museos</p>
        </h1>
        </footer>
        
    </div>
       
    
</template>



<style scoped>

</style>
