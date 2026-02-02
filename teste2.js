const promessa = new Promise ((resolve, reject) =>{
    const sucesso = Math.random() > 0.5;

    if(sucesso){
        resolve("Login bem-sucedido!");
    }else{
        reject("Credenciais inválidas!")
    }

});

promessa
.then((resultadoPositivo) =>{
    console.log(resultadoPositivo);
})
.catch((resultadoNegativo) =>{
    console.error(resultadoNegativo);
})
.finally(() =>{
    console.log("Processo finalizado!");
});