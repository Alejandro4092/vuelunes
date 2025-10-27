import { createApp } from 'vue'
import App from './App.vue'
import router from './Router.js'




var app=createApp(App)
app.config.globalProperties.$filters={
    evaluarNumero(num){
       if(num%2==0){
           return "<span style='color:green'>"+num+" es Par</span>"
       }else{
           return "<span style='color:red'>"+num+" es Impar</span>"
       }
    }
}

app.use(router)
.mount('#app')
