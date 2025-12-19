<template>
  <div>
    <table border="1">
      <thead>
        <tr>
          <th>Titulo</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Atributo5</th>
          <th>Atributo6</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(items, index) in arreglo" :key="index">
          <td>{{ items.titulo }}</td>
          <td>{{ items.nombre }}</td>
          <td>{{ items.apellido }}</td>
          <td>{{ items.atributo5 }}</td>
          <td>{{ items.atributo6 }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: {
    arreglo: Array,
  },
};
</script>

<style>
table,
th,
td,
tr {
  border: 1px solid black;
  border-collapse: collapse;
  align-content: center;
  align-items: center;
  padding: 20px;
}


</style>