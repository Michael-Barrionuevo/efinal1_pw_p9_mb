<template>
    <div>
        <form action="formulario">
            <img id="id_foto" :src="fotografia" alt="">

            <p type="Titulo">
                <input :value="titulo" type="text">
            </p>

            <p type="Nombre">
                <input :value="nombre" type="text">
            </p>

            <p type="Apellido">
                <input :value="apellido" type="text">
            </p>

            <p type="Atributo 5">
                <input :value="atributo5" type="text">
            </p>

            <p type="Atributo 6">
                <input :value="atributo6" type="text">
            </p>
        </form>
    </div>
  
</template>

<script>
export default {

    props:{
        fotografia:String,
        titulo:String,
        nombre:String,
        apellido:String,
        atributo5:String,
        atributo6:String

    }

}
</script>

<style>
    p::before {
  content: attr(type);
  display: block;
}
p {
    color: black;
}

input{
    border: 1px solid black;
    width: 150px;
    border-radius: 5px;
    color: black;
    
}

#id_imagen{
    margin-left: 100px;
    border: 2px solid black;
    border-radius: 5px;
    width: 70px;
    height: 60px;
}

</style>