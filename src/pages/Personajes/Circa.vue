<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { characters, type Character } from './data';



const route = useRoute()

const character = ref<Character | undefined>(
	characters.find(char => char.id === Number(route.params.id))
)
</script>


<template>
 <div
	v-if="character"
 > 
 <div>
	
	<figure class="figure-quote">
    <img :src="`/imagenes/cuadros/${ character.imagen }`" alt="" />
    </figure>
	
	<h1 class="titulus-quote " > 
		{{character.nombre}}
	</h1>

	<div class="arca-quote">
			<p class="quote"> « {{ character.ficha }}</p>
		</div>

	<div class="info-quote">
		<p class="descriptione">
			{{ character.descripcion }}
		</p>
	</div>
    </div>

    
 </div>
</template>
   




<style scoped>

	.titulus-quote{
		font-family: "Original Surfer", sans-serif;
	}
</style>