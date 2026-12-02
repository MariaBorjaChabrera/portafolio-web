<script setup lang="ts">

import { RouterLink } from 'vue-router'

const bajarA = (seccion: 'proceso' | 'lugares' | 'cuadros') => {
  document.getElementById(seccion)?.scrollIntoView({ behavior: 'smooth' })
}

</script>

<template>
  <div class="fondo-home">
     <section class="flex min-h-[85svh] w-full flex-col text-center text-amber-950 font-bold  md:min-h-screen md:flex-row">
      <header class="titulo flex min-h-[35vh] flex-col items-center justify-center gap-4 px-5 py-10 sm:px-8 md:min-h-screen md:w-2/5 md:gap-6 lg:px-12">
        <h1 class="text-4xl leading-tight">Joaquin Sorolla y Batista</h1> 
        <p class="text-base sm:text-lg lg:text-xl">El pintor de la luz del Mediterráneo</p>
        <nav aria-label="Deslizar secciones" class="mt-2 flex flex-wrap justify-center gap-2">
          <a
            href="#proceso"
            @click.prevent="bajarA('proceso')"
            class="inline-flex items-center gap-2 rounded-full bg-amber-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-700 sm:text-base"
          >
            Proceso
          </a>
          <a
            href="#lugares"
            @click.prevent="bajarA('lugares')"
            class="inline-flex items-center gap-2 rounded-full bg-amber-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-700 sm:text-base"
          >
            Lugares
          </a>
          <a
            href="#cuadros"
            @click.prevent="bajarA('cuadros')"
            class="inline-flex items-center gap-2 rounded-full bg-amber-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-700 sm:text-base"
          >
            Cuadros
          </a>
        </nav>
      </header>
      <div id="titulo-sorolla" class=" titulo-img min-h-[40vh] md:min-h-screen md:flex-1"></div>
      </section>
<main class=" bg-amber-100 text-amber-950">
  <section class="px-5 py-2 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
  <div class="mx-auto w-full max-w-3xl rounded-2xl bg-white px-5 py-8 text-center shadow-md sm:px-8 sm:py-10">
    <h2 class="text-2xl font-bold sm:text-3xl">Una mirada a la luz</h2>
      <p class="mt-4 text-base leading-relaxed text-amber-950 sm:text-lg">
        Sorolla empieza su aprendizaje en la escuela de artesanos de Valencia en 1876, y tres años más tarde continuará su
        formación en la Academia de Bellas Artes, dependiente de la Real Academia de San Carlos, en 1879. Cecilio Plá
        (1860-1934), compañero de estudios de Joaquín Sorolla en aquel periodo, cuenta cómo cuando todos entraban en
        clase, Sorolla venía ya de pintar paisajes en las afueras de Valencia:7
        desde el principio la luz, el natural. Sorolla recorrerá un largo camino, no siempre recto, hasta lograr el dominio de la luz que conseguirá en la plenitud de su carrera, pero lo cierto es que era un camino trazado. La luz y el natural serán los fundamentos principales de su pintura. 

      </p>
    </div>
  </section>
  <div class="enlaces-inicio mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:px-8 lg:gap-10 lg:px-12 lg:py-12">
    <div id="proceso" class="fila-imagen fondo-pintando">
        <RouterLink to="/proceso" class="enlace-imagen">
          <img src="/imagenes/cuadros/sorollapintando.jpg" alt="Sorolla Pintando"/>
          <span>Proceso</span>
        </RouterLink>
    </div>
        
    <div id="lugares" class="fila-imagen fondo-lugares">
        <RouterLink to="/lugares" class="enlace-imagen">
          <img src="/imagenes/cuadros/casasorolla.jpg" alt="Casa de Sorolla "/>
          <span>Lugares</span>
        </RouterLink>
    </div>

    <div id="cuadros" class="fila-imagen fondo-personajes">
        <RouterLink to="/cuadros" class="enlace-imagen">
          <img src="/imagenes/cuadros/cuadros.jpg" alt="Cuadros de Sorolla"/>
          <span>Cuadros</span>
        </RouterLink>
    </div>
  </div>
</main>
  <footer class="w-full bg-cyan-800 text-amber-950 py-12">
    <div class="flex flex-col md:flex-row md:justify-around gap-6 max-w-2xl mx-auto">
      <div class="space-y-4 text-center md:text-left">
        <h3 class="text-xl text-white">Página de Sorolla no oficial</h3>
          <div class="space-y-2">
            
            <p class="flex items-center gap-2 justify-center md:justify-strat">
            <Phone class="w-4 h-4"/>
            Trabajo de la asignatura de Programación Web
            </p>

            <p class="flex items-center gap-2 justify-center md:justify-strat">
            <Mail class="w-4 h-4"/>
            correospolarexpres@gmail.com
            </p>
          
          </div>
      </div>
    </div>
    
  </footer>
  </div>


</template>


<style scoped>

:global(html){
  font-family: Arial, Helvetica, sans-serif;
}

.sorolla {
  font-family: Arial, Helvetica, sans-serif;
}

.fila-imagen {
  position: relative;
  isolation: isolate;
  display: flex;
}

.fila-iamgen::nth-child(even){
  justify-content: flex-end;
}

.fila-imagen::before{
  position: absolute;
  z-index: -1;
  inset: 0;
  background-position: center;
  background-size: cover;
  content:'';
  opacity: 0.12;
  transition: opacity 200ms ease, filter 200ms ease;
}

.fila-imagen:has(.enlace-imagen:hover)::before,
.fila-imagen:focus-within::before{
  opacity: 0.4;
  filter: brightness(1.15);
}

.fondo-pintando::before{
  background-image: url('/imagenes/cuadros/sorollapintando.jpg');
}

.fondo-lugares::before{
  background-image: url('/imagenes/cuadros/casasorolla.jpg');
}

.fondo-personajes::before{
  background-image: url('/imagenes/cuadros/cuadros.jpg');
}

.enlace-imagen{
  position: relative;
  display: block;
  width: min(100%, 32rem);
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #451a03;
  transform-origin: left center;
  transition: transform 200ms ease;
}

.fila-imagen:nth-child(even) .enlace-imagen{
  transform-origin: right center;
}

.enlace-imagen img{
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.8;
  transition: opacity 200ms ease, transform 200ms ease;
}

.fila-imagen:first-child .enlace-imagen img {
  filter: grayscale(0.7) sepia(0.35) saturate(0.65);
  transition: opacity 200ms ease, transform 200ms ease, filter 200ms ease;
}
.fila-imagen::first-child .enlace-imagen:hover img,
.fila-imagen::first-child .enlace-imagen:focus-visible img{
  filter: none;
}

.enlace-imagen::after{
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 35%, rgb(0 0 0 / 65%));
  content: '';
}

.enlace-imagen span {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  color: white;
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
  opacity: 0;
  transform: translate(-50%, -40%);
  transition: opacity 200ms ease, tranform 200ms ease;
}

.enlace-imagen:hover img,
.enlace-imagen:focus-visible img {
  opacity: 1;
  transform: scale(1.05); 
}

.enlace-imagen:hover,
.enlace-imagen:focus-visible {
  z-index: 2;
  transform: scale(1.03); 
}

.enlace-imagen:hover span,
.enlace-imagen:focus-visible span {
  opacity: 1;
  transform: translate(-50%, -50%);
}

.enlace-imagen:focus-visible {
  outline: 3px solid #92400e;
  outline-offset: 4px;
} 

.titulo-img {
  width: 100%;
  background-size: cover;
  background-position: center center;
  background-image: url("../imagenes/cuadros/autoretrato.jpg");
  min-height: 60vh;
}

@media (min-width: 640px) {
  .enlace-imagen{
    width: min(82%, 34rem);
    aspect-ratio:4 / 3;
  }
}

@media (min-width: 768px) {
  .enlace-imagen{
    width: min(68%, 36rem);
    aspect-ratio:3 / 2;
  }


.titulo-img {
  background-position: center;
}
}


</style>
