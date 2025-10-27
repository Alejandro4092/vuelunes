import { createApp } from 'vue'
import App from './App.vue'
import router from './Router.js'




var app = createApp(App)
app.config.globalProperties.$filters = {
    evaluarNumero(num) {
        if (num % 2 == 0) {
            return "<span style='color:green'>" + num + " es Par</span>"
        } else {
            return "<span style='color:red'>" + num + " es Impar</span>"
        }
    },
    // tablaMultiplicar(num){
    //     var tabla=[];
    //     for(let i=1;i<=10;i++){
    //         var resultado=num*i;
    //         tabla.push(num+" x "+i+" = "+resultado);
    //     }
    //     return tabla;
    // }
    getResultado(numero, multi) {
        return numero * multi;
    },
    getOperacion(numero, multi) {
        return numero + " * " + multi;
    }
}
app.use(router)
    .mount('#app')
