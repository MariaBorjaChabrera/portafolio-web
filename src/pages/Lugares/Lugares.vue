<script setup lang="ts">
import { initCustomFormatter } from 'vue';
import {RouterLink} from 'vue-router'

const lugares = [
    {
        ciudad: 'Madrid',
        nombre: 'Museo Sorolla',
        descripcion: 
        'Descubre los lugares donde vivió y trabajó el pintor Joaquín Sorolla y Bastida',
        mapa: 
        'https://www.google.com/maps?q=Museo%20Sorolla%2C%20Paseo%20del%20General%20Mart%C3%ADnez%20Campos%2C%2037%2C%20Madrid&output=embed',
        titulomapa: 'Mapa Casa museo sorolla',
        imagen: '/imagenes/cuadros/casasorolla.jpg',
        tituloimagen: 'Imagen de la casa museo sorolla'
    },
    {
        ciudad: 'Nueva York',
        nombre: 'Hispanic Society Museum',
        descripcion: 
        'Este museo conserva obras de Sorolla entre ellas los paneles de su serie Visión de España. Se encuentra en Audubon Terrace, en el norte de Manhattan.',
        mapa: 
        'https://www.google.com/maps?q=Hispanic%20Society%20Museum%2C%20Audubon%20Terrace%2C%20New%20York&output=embed',
        titulomapa: 'Mapa Hispanic Society Museum',
        imagen: '/imagenes/proceso/nuevayork.jpg',
        tituloimagen: 'Imagen de la Hispanic Society Museum'
    }
]
</script>

<template>
    <main class ="min-h-screen bg-amber-100 px-6 py-10 text-amber-950">
        <div class="mx-auto max-w-3xl">
            <nav class="mx-auto max-w-6xl">
            <RouterLink
                to="/"
                class="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 transition-colors hover:bg-amber-700 "
                >
                <- Volver a Inicio
            </RouterLink>
            </nav>

        

            <header class="mx-auto mb-10 mt-12 max-w-2xl text-center sm:mb-14 sm:mt-16">
                <p class="text-xs font-bold uppercase tracking-[0.24rem] text-amber-800">
                Nueva York
                </p>
                <h1 class="mt-3 text-3xl font-bold leading-relaxed text-amber-950 sm:text-lg">
                Museos que conservan obras de Sorolla
                </h1>
                <p class="mx-auto mt-4  max-w-xl text-base leading-relaxed text-amber-900 sm:text-lg">
                    El primer museo seria la propia casa donde Sorolla vivió y trabajó. El segundo museo conserva obras de Sorolla entre ellas los paneles de su serie 
                    <em>Visión de España</em>. Se encuentra en Audubon Terrace, en el norte de Manhattan.
                </p>
            </header>

            <section aria-label="Museos con colecciones de Sorollla" class="grid gap-8">
                <div 
                 v-for="(lugar, index) in lugares"
                 :key="lugar.ciudad"
                 class="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.65fr)]"
                 >
                 
                 <article 
                    class="overflow-hidden rounded-2xl border border-amber-900 bg-white shadow-mdshadow-amber-950 trasnsition-shadow hover:shadow-lg"
                    >
                        <div class="p-5 sm:p-7">
                            <p class="text-xs font-bold uppercase tracking-[0.2rem] text-amber-800">
                            <span class="mr-2 text-amber-900">0{{ index + 1 }}</span>
                            {{ lugar.ciudad }}
                            </p>
                            <h2 class="mt-2 text-2xl font-bold leading-snung sm:text-3xl">
                            {{ lugar.nombre }}
                            </h2>
                            <p class="mt-3 text-base leading-relaxed text-amber-900 sm:text-lg">
                            {{ lugar.descripcion }}
                            </p>
                        </div>

                        <div class="px-3 pb-3 sm:px-5 sm:pb-5">
                            <div class="overflow-hidden rounded-xl bg-amber-100">
                                <iframe
                                   :title="lugar.titulomapa"
                                   :src="lugar.mapa"
                                   class="w-full h-64 border-0 sm:h-72"
                                   loading="lazy"
                                   referrerpolicy="no-referrer-when-downgrade"
                                   allowfullscreen
                                ></iframe>
                            </div>
                        </div>
                    </article>

                    <figure class="h-64 overflow-hidden rounded-2xl bg-amber-200 shadow-md shadow-amber-950 sm:h-72 lg:h-full lg:min-h-96">
                        <img
                            :src="lugar.imagen"
                            :alt="lugar.tituloimagen"
                            class="h-full w-full object-cover"
                        />
                    </figure>
                 </div>
            </section>
        </div>
    </main>
</template>



<style scoped>

</style>