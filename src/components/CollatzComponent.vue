<template>
  <h1>Collatz Component</h1>
  <input type="number" v-model="numero">


  <button @click="GenerarNumero()">Generar Número</button>
  <ul>
    <li v-for="n in numeros" :key="n" v-html="$filters.evaluarNumero(n)">
    
    </li>
  </ul>

</template>

<script>
export default {
  name: "CollatzComponent",
  data() {
    return{
      numero: 0,
      numeros: []
    }
    
  },
  methods: {
    GenerarNumero(){
      this.numeros=[];
      let numero=this.numero;
      
      while(numero!=1){
       
        if(numero%2==0){
          numero=numero/2;
        }else{
          numero=numero*3+1;
        }
        this.numeros.push(numero);

      }

  }
  }
}
</script>

<style>
</style>