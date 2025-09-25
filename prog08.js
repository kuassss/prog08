// um sistema de controle de temperatura está sendo monitorado pelo arduino.
// a escala do sensor de temperatura vai de 0°C até 100°C
// a escala no arduino vai de 0 V até 5V.
// Qual o valor que o programa deve mostrar se o sensor medir 37°C ?

let resposta = document.getElementById('resposta')

function principal(){


        let tempMax = Number(document.getElementById('tempMax').value)
        let tenAr = Number(document.getElementById('tenAr').value)
        let temSen = Number(document.getElementById('temSen').value)
    
        let resulArduino = (tenAr * temSen) / tempMax
    
        console.log(`O valor da Tensão do Arduíno é: ${resulArduino.toFixed(2)}V`)
        console.log(`Para uma Temperatura de ${temSen}ºC`)
    
        resposta.innerHTML = ``
        resposta.innerHTML += `O valor da Tensão do Arduíno é: ${resulArduino.toFixed(2)}V <br>`
        resposta.innerHTML += `Para uma Temperatura de ${temSen}ºC`
    
    

}

principal()