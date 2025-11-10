<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/yf/logo.png">
    <HelloWorld msg="Welcome to Your Vue.js App"/>
    <button type="button" @click="SubmitEvent"></button>
  </div>
</template>

<script>
// @ is an alias to /src
import HelloWorld from '@/components/hyl/HelloWorld.vue'

export default {
  name: 'HomeView',
  components: {
    HelloWorld
  },
  methods:{
      SubmitEvent(){
         this.$http.post('/getmovieinfo',{
           movieID:1
         }).then((e)=>{
           console.log(e);
         })
      }
  }
}
</script>

