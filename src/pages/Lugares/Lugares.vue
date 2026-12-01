<script setup lang="ts">
import { initCustomFormatter } from 'vue';
import {RouterLink} from 'vue-router'
</script>

<template>
    <main class ="min-h-screen bg-amber-100 px-6 py-10 text-amber-950">
        <div class="mx-auto max-w-3xl">
            <RouterLink
                to="/"
                class="text-sm font-semibold underline underline-offset-4  hover:bg-amber-700 "
                >
            
                <- Volver a Inicio
            </RouterLink>

            <section class="mt-16">
                <p class="text-sm font-semibold uppercase tracking-[0.2rem] text-amber-800">Madrid</p>
                <h1 class="mt-3 text-4xl font-bold">Museo Sorolla</h1>
                <p class="mt-4 text-lg text-amber-900">
                Descubre los lugares donde vivió y trabajó el pintor Joaquín Sorolla y Bastida
                </p>

                <div class="mt-8 overflow-hidden rounded-xl shadow-md">
                    <iframe
                        title="Mapa Google Museo Sorolla"
                        src="https://www.google.com/maps?q=Museo%20Sorolla%2C%20Paseo%20del%20General%20Mart%C3%ADnez%20Campos%2C%2037%2C%20Madrid&output=embed"
                        class="h-[24rem] w-full border-0"
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        allowfullscreen
                    ></iframe>
                    </div>
            </section>

            <section class="mt-16">
                <p class="text-sm font-semibold uppercase tracking-[0.2rem] text-amber-800">Madrid</p>
                <h2 class="mt-3 text-4xl font-bold">Hispanic Society Museum</h2>
                <p class="mt-4 text-lg text-amber-900">
                    Este museo conserva obras de Sorolla entre ellas los paneles de su serie 
                    <em>Visión de España</em>. Se encuentra en Audubon Terrace, en el norte de Manhattan.
                </p>

                <div class="mt-8 overflow-hidden rounded-xl shadow-md">
                    <iframe
                        title="Mapa Google Hispanic Society Museum"
                        src="https://www.google.com/maps?q=Hispanic%20Society%20Museum%2C%20Audubon%20Terrace%2C%20New%20York&output=embed"
                        class="h-[24rem] w-full border-0"
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        allowfullscreen
                    ></iframe>
                </div>
            </section>
                
        </div>
    </main>
</template>



<style scoped>

</style>