<template>
  <h1>Tabla multiplicar</h1>
  <label>Introduzca un numero</label>
  <input type="number" v-model="numero" />
  <button @click="GenerarTabla">Generar Tabla</button>
  <ul>
    <li v-for="num in tabla" :key="num">
      {{ num }}
    </li>
  </ul>
  

  <hr>
    <ul v-for="n in 10" :key="n">
        <li>{{numero}} x {{n}} ={{numero*n}}</li>
         

    </ul>
    <hr>
  <!-- <ul>
  
    <li v-for="num in $filters.tablaMultiplicar(numero)" :key="num" v-html="num"></li>
  </ul> -->
  <table border="1">
    <thead>
        <tr>
            <th>Operacion</th>
            <th>Resultado</th>
        </tr>
    </thead>
    <tbody v-if="numero !=0">
        <tr v-for="contador in 10" :key="contador">
            <td>{{$filters.getOperacion(numero,contador)}}</td>
            <td>{{$filters.getResultado(numero,contador)}}</td>
        </tr>
    </tbody>

  </table>
  
</template>

<script>
export default {
  name: "TablaMultiplicar",
  data() {
    return {
      numero: 0,
      tabla: [],
      
    };
  },
  methods: {
    GenerarTabla() {
      this.tabla = [];
      for (let i = 1; i <= 10; i++) {
        var resultado = this.numero * i;
        this.tabla.push(this.numero + " x " + i + " = " + resultado);
      }
    },
  },
};
</script>

<style>
</style>

