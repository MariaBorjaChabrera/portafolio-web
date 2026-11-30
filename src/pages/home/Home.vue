<script setup lang="ts">
import { RouterLink } from 'vue-router'

</script>

<template>
  <div class="fondo-home">
     <section class="bg-amber-100 min-h-screen w-full text-amber-950 font-bold text-center flex flex-col md:flex-row">
    <header class="titulo flex min-h-[40vh] flex-col items-center justify-center gap-6 py-10 md:min-h-screen md:w-2/5">
      <h1 class="text-4xl original-surfer-regular">Joaquin Sorolla y Batista</h1> 
      <p>El pintor de la luz del Mediterráneo</p>
    </header>
      <div id="titulo-sorolla" class=" titulo-img md:flex-1"></div>
      </section>
 <main class=" bg-amber-100 text-amber-950">
 <div class="enlaces-inicio flex w-full flex-col gap-6 px-[5vw] py-8">
    <div class="fila-imagen fondo-pintando">
        <RouterLink to="/proceso" class="enlace-imagen">
          <img src="/imagenes/cuadros/sorollapintando.jpg" alt="Sorolla Pintando"/>
          <span>Proceso</span>
        </RouterLink>
    </div>
        
       

      <div class="fila-imagen fondo-lugares">
        <RouterLink to="/lugares" class="enlace-imagen">
          <img src="/imagenes/cuadros/casasorolla.jpg" alt="Casa de Sorolla "/>
          <span>Lugares</span>
        </RouterLink>
    </div>

      <div class="fila-imagen fondo-personajes">
        <RouterLink to="/personajes" class="enlace-imagen">
          <img src="/imagenes/cuadros/cuadros.jpg" alt="Cuadros de Sorolla"/>
          <span>Cuadros</span>
        </RouterLink>
    </div>
    </div>
  </main>
  <footer class="w-full bg-cyan-800 text-amber-950 py-12">
    <div class="flex flex-col md:flex-row md:justify-around gap-6 max-w-2xl mx-auto">
      <div class="space-y-4 text-center md:text-left">
        <h3 class="text-xl text-white">Información de Contacto</h3>
          <div class="space-y-2">
            
            <p class="flex items-center gap-2 justify-center md:justify-strat">
            <Phone class="w-4 h-4"/>
            +34 123-456-789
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
  width: min(85%, 32rem);
  aspect-ratio: 1 / 1;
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

@media (min-width: 768px) {
  .titulo-img{
    min-height: 100vh;
  }
}


</style>
