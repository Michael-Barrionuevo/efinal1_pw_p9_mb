<template>
  <div>
    <div class="componente1">
      <Componente1
        :fotografia="fotografia"
        :titulo="titulo"
        :nombre="nombre"
        :apellido="apellido"
        :atributo5="atributo5"
        :atributo6="atributo6"
      />
      
    </div>
  </div>

  <div class="componente2">
    <Componente2 :arreglo="datos" />
  </div>

  <div class="botones">

        <button  @:click="Buscar()">Buscar</button>
        <button  @:click="Agregar()">Agregar</button>
      </div>
</template>

<script>
import Componente1 from "./Componente1.vue";
import Componente2 from "./Componente2.vue";
import { consumirApiFacade } from "@/client/RandomuserClient";

export default {
  
  components: {
    Componente1,
    Componente2,
  },

  data() {
    return {
      fotografia: null,
      titulo: null,
      nombre: null,
      apellido: null,
      atributo5: null,
      atributo6: null,
      datos: [],
    };
  },

  methods: {

    async Buscar() {
      const respuesta = await consumirApiFacade();
      const p = respuesta.results[0];

      console.log(respuesta);
      this.fotografia = p.picture.large;
      this.titulo = p.name.title;
      this.nombre = p.name.first;
      this.apellido = p.name.last;
      this.atributo5 = p.location.city;
      this.atributo6 = p.login.username;
    },

    Agregar() {
      const usuario = {
        fotografia: this.fotografia,
        titulo: this.titulo,
        nombre: this.nombre,
        apellido: this.apellido,
        atributo5: this.atributo5,
        atributo6: this.atributo6,
      };
      this.datos.push(usuario);
    },
  },
};
</script>

<style>
.componente1 {
  
  
  display: flex;
  flex-direction: column;
  align-items: center;
  align-content: center;
  padding: 30px 45px;

}

.componente2 {
  margin-top: 50px;
  align-items: center;
  align-content: center;

}

.botones{
    align-items: center;
    display: flex;
    
}
</style>