<script setup lang="ts">
import {Card,CardContent} from '@/components/ui/card'
import { computed, ref } from 'vue';
import { characters } from './data';
import { useRouter } from 'vue-router';

const router = useRouter()

const inPagina = 6

const nuncPagina = ref(1)

const totalPaginas = Math.ceil(characters.length/ inPagina)

const listaCuadros = computed(() => {
    const inicio = (nuncPagina.value - 1) * inPagina
    const fin = inicio + inPagina
    return characters.slice(inicio, fin)
})

const ireAdPagina = (pagina: number) => {
    if (pagina >= 1 && pagina <= totalPaginas){
        nuncPagina.value = pagina
    }
}

const paginaAnterior = () => ireAdPagina(nuncPagina.value - 1)
const paginaSiguiente = () => ireAdPagina(nuncPagina.value + 1)

const paginaNumero: number[] = [...Array(totalPaginas)].map((_, i) => i + 1)
</script>

<template>
    <div class="flex flex-col items-center gap-8 w-full max-w-page my-8 mx-auto bg-amber-100">
        <div class="text-center">
            <h1 class="font-bold text-xl lg:text-5xl mb-5">
            Información sobre los cuadros de Sorolla
            </h1> 
            <p class="mb-5">Haz Click en tu cuadro favorito para descubrirlo</p>
        </div>
    
    <div class="grid grid-cols-2 md:grid-cols-3 gap-8 mx-auto">
        <Card 
            class="cursor-pointer w-55 h-60 hover:bg-white hover:text-sky-900 transition-colors border-white"
            v-for="character in listaCuadros"
            :key="character.id">
            <CardContent
             @click="router.push(`/personajes/gallery/${ character.id }`)"
             class="flex flex-col items-center gap-1 w-full px-0">
                <img 
                    :src="`/imagenes/cuadros/${character.imagen}`"
                    :alt="character.nombre"
                    class="w-48 h-42 object-cover object-top mt-2 rounded-t-xs"
                    />
                <h2 class="original-surfer-regular text-lg text-center px-2">{{ character.nombre }}</h2>
            </CardContent>
        </Card>
    </div>
         <div class="flex items-center justify-center gap-2 mt-4">
            <button
                @click="paginaAnterior"
                :disabled="nuncPagina === 1"
                class="px-4 py-2 rounded-md font-medium transition-colors bg-simpsons-yellow hover:bg-simpsons-red hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Anterior
            </button>

            <button
                v-for="pagina in paginaNumero"
                @click="ireAdPagina(pagina)"
                :class="nuncPagina === pagina ? 'bg-simpsons-red text-white' : 'bg-simpsons-yellow'"
                class="w-10 h-10 rounded-md font-medium transition-colors hover:bg-simpsons-red hover:text-white"
            >
                {{ pagina }}
            </button>

            <button
                @click="paginaSiguiente"
                :disabled="nuncPagina === totalPaginas"
                class="px-4 py-2 rounded-md font-medium transition-colors bg-simpsons-yellow hover:bg-simpsons-red hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Siguiente
            </button>
        </div>

    </div>
</template>



<style scoped>

</style>