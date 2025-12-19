<template>

    <div>
        <Componente/>
    </div>
  
</template>

<script>
    import Componente from '@/components/Componente.vue';   

export default {
    components:{
        Componente
    }

}
</script>

<style>

     .container {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-content: center;
  
     }

</style>