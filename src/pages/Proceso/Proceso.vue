<script setup lang="ts">
const imagenesProceso = [
    {src: 'sorollamayor.jpg', alt: 'Sorolla Pintando'},
    {src: 'retrato.jpg', alt: 'Retrato de Sorolla'},
    {src: 'libre.jpg', alt: 'Sorolla Pintando al aire libre'},
    {src: 'boceto 1.jpg', alt: 'Boceto Sorolla, primera imagen'},
    {src: 'boceto 2.jpg', alt: 'Boceto Sorolla, segunda imagen'},
]

</script>

<template>
    <main class="min-h-screen bg-amber-100 px-5 py-10 text-amber-950 sm:px-8">
      <div class="mx-auto max-w-5xl">
        <h1 class="mb-6 text-center text-3xl font-bold sm:text-4xl">El Proceso de Joaquin Sorolla y Batista</h1>
        
        <img src="/imagenes/proceso/sorollamayor.jpg" 
        alt="Sorolla Pintando"
        class="mx-auto max-h-[65vh] w-full rounded-lg object-cover shadow-md"
        />

        <section class="mx-auto my-10 max-w-3xl text-center">
          <h2 class="text-2xl font-semibold">Del boceto a la pintura</h2>
          <p class=" mt-4 text-lg leading-relaxed text-amber-950">
            Sorolla se centra en la observación directa de las escenas, analizadas y pintadas in situ, y transforma las bases
            de su color, las imprimaciones de los fondos (en Cordeleros utiliza una imprimación blanca) y las gamas y armonías que en sus comienzos, todavía dentro del siglo XIX, habían estado ligadas a los ocres, los pardos, los
            grises y el negro, dando a su producción anterior ese característico color cálido dominante. 
          </p>
        </section>

        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <img
            v-for="imagen in imagenesProceso"
            :key="imagen.src"
            :src="`/imagenes/proceso/${imagen.src}`"
            :alt="imagen.alt" 
            class="h-64 w-full rounded-lg object-cover shadow-sm"
            />
        </div>
      </div>
    </main>
</template>



<style scoped>

</style>