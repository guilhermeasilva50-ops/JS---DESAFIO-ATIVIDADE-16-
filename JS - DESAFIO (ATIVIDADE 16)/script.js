function calcularVelocidade() {
    let s = parseFloat(document.getElementById("deslocamento").value);
    let t = parseFloat(document.getElementById("tempo").value);
  
    if (s > 0 && t > 0) {
      let v = s / t;
      document.getElementById("resultadoVelocidade").innerText = `Velocidade média: ${v.toFixed(2)} km/h`;
    } else {
      document.getElementById("resultadoVelocidade").innerText = "Preencha os valores corretamente.";
    }
  }
  

  function calcularForca() {
    let m = parseFloat(document.getElementById("massa").value);
    let a = parseFloat(document.getElementById("aceleracao").value);
  
    if (m > 0 && a > 0) {
      let F = m * a;
      document.getElementById("resultadoForca").innerText = `Força resultante: ${F.toFixed(2)} N`;
    } else {
      document.getElementById("resultadoForca").innerText = "Preencha os valores corretamente.";
    }
  }

  function calcularEnergia() {
    let m = parseFloat(document.getElementById("massaEc").value);
    let v = parseFloat(document.getElementById("velocidadeEc").value);
  
    if (m > 0 && v > 0) {
      let Ec = 0.5 * m * (v ** 2);
      document.getElementById("resultadoEnergia").innerText = `Energia cinética: ${Ec.toFixed(2)} J`;
    } else {
      document.getElementById("resultadoEnergia").innerText = "Preencha os valores corretamente.";
    }
  }
  
  
  function calcularPotencia() {
    let E = parseFloat(document.getElementById("energia").value);
    let t = parseFloat(document.getElementById("tempoPotencia").value);
  
    if (E > 0 && t > 0) {
      let P = E / t;
      document.getElementById("resultadoPotencia").innerText = `Potência: ${P.toFixed(2)} W`;
    } else {
      document.getElementById("resultadoPotencia").innerText = "Preencha os valores corretamente.";
    }
  }
  

  function calcularPressao() {
    let F = parseFloat(document.getElementById("forca").value);
    let A = parseFloat(document.getElementById("area").value);
  
    if (F > 0 && A > 0) {
      let P = F / A;
      document.getElementById("resultadoPressao").innerText = `Pressão: ${P.toFixed(2)} Pa`;
    } else {
      document.getElementById("resultadoPressao").innerText = "Preencha os valores corretamente.";
    }
  }