const promessa = new Promise ((resolve, reject) =>{
    const sucesso = Math.random() > 0.5;

    setTimeout (() =>{
        if(sucesso){
            resolve("Download concluído!")
        }else {
            reject("Erro no download!")
        }
    }, 3000);
});

promessa
.then((resultadoPositivo) =>{
    console.log(resultadoPositivo);
})

.catch((resultadoNegativo) =>{
    console.error(resultadoNegativo);
})

.finally(() =>{
    console.log("Processo Finalizado!");
});
