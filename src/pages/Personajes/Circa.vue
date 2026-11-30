<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { characters, type Character } from './data';



const route = useRoute()

const character = ref<Character | undefined>(
	characters.find(char => char.id === Number(route.params.id))
)

const actualizarZoom = (event: MouseEvent) => {
	const contenedor = event.currentTarget as HTMLDivElement
	const limites = contenedor.getBoundingClientRect()
	const x =((event.clientX - limites.left) / limites.width) * 100
	const y =((event.clientY - limites.top) / limites.height) * 100
	
	contenedor.style.setProperty('--zoom-x', `${x}%`)
	contenedor.style.setProperty('--zoom-y', `${y}%`)
}

const restablecerZoom = (event: MouseEvent) => {
	const contenedor = event.currentTarget as HTMLDivElement
	contenedor.style.removeProperty('--zoom-x')
	contenedor.style.removeProperty('--zoom-y')
}
</script>


<template>
 <div
	v-if="character" class="detalle-cuadro"
 > 
 <h1 class="titulus-quote">
	{{ character.nombre }}
 </h1>
 <div class="arca-quote">
		<p class="quote"> « {{ character.ficha }}</p>
</div>

 <div class="detalle-contenido">
	<figure 
		class="figure-quote cuadro-detalle-imagen"
		@mousemove="actualizarZoom"
		@mouseleave="restablecerZoom"
	>
    	<img :src="`/imagenes/cuadros/${ character.imagen }`" alt="character.nombre" />
    </figure>
	
	<div class="detalle-texto">
	<div class="info-quote">
		<p class="descriptione">
			{{ character.descripcion }}
		</p>
	</div>
    </div>
</div>
    
 </div>
</template>
   




<style scoped>

	.titulus-quote{
		font-family: "Original Surfer", sans-serif;
		font-size: clamp(2rem, 4vw, 3.5rem);
		font-weight:700;
		text-align: center;
		margin: 2rem 1rem 0.25rem;
	}

	.arca-quote {
		margin: 0 1rem 1.5rem;
		text-align: center;
		font-size: 0.875rem;
	}

	.detalle-cuadro {
		width: min(100% - 2rem, 80rem);
		margin: 0 auto 2rem;
	}

	.detalle-contenido {
		display: flex;
		align-items: flex-start;
		gap: 2rem;
	}

	.detalle-texto {
		flex: 1;
		padding-top: 0.5rem;
	}

	.cuadro-detalle-imagen {
		flex: 1 1 60%;
		width: min(100%, 40rem);
		aspect-ratio: 4 / 3;
		overflow: hidden;
		margin: 0;
		background: #f5f5f4;
	}

	.cuadro-detalle-imagen img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		transition: transform 200ms ease;
	}

	.cuadro-detalle-imagen:hover img {
		transform: scale(1.6);
		transform-origin: var(--zoom-x, 50%) var(--zoom-y, 50%);
	}

	@media (max-width: 700px) {
		.detalle-contenido {
			flex-direction: column;
			align-items: center;
		}

		.detalle-texto {
			width: 100%;
		}
	}
</style>