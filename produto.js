// Arrays para armazenar as avaliações (quantidade de votos de 1 a 5 estrelas)
const ratingsData1 = [0, 0, 0, 0, 0];
const ratingsData2 = [0, 0, 0, 0, 0];
const ratingsData3 = [0, 0, 0, 0, 0];

// Função para configurar o sistema de avaliação de estrelas
function setupRating(starContainerId, ratingsData, mediaId, totalVotosId, chartId) {
  const stars = document.querySelectorAll(`#${starContainerId} span`); // Seleciona as estrelas do container
  stars.forEach(star => {
    star.addEventListener("click", () => { // Quando o usuário clica em uma estrela
      const selectedRating = parseInt(star.getAttribute("data-value")); // Valor da estrela clicada (1 a 5)
      updateStars(stars, selectedRating); // Destaca as estrelas selecionadas
      ratingsData[selectedRating - 1] += 1; // Adiciona um voto à avaliação correspondente
      updateChart(chartId, ratingsData); // Atualiza o gráfico
      updateSummary(ratingsData, mediaId, totalVotosId); // Atualiza média e total de votos
      updateComparison(); // Verifica qual roupa está com maior média

      // Exibe o gráfico novamente
      const chartElement = document.getElementById(chartId)?.parentElement; // Obtém o contêiner do gráfico
      if (chartElement) chartElement.style.display = "block"; // Exibe o contêiner do gráfico
    });
  });
}

// Função que altera visualmente as estrelas selecionadas
function updateStars(stars, rating) {
  stars.forEach(star => {
    const starValue = parseInt(star.getAttribute("data-value"));
    star.classList.toggle("selected", starValue <= rating); // Adiciona a classe "selected" até a estrela clicada
  });
}

// Calcula a média ponderada das avaliações
function calcularMedia(ratingsData) {
  const totalVotos = ratingsData.reduce((a, b) => a + b, 0); // Soma total de votos
  const soma = ratingsData.reduce((acc, val, index) => acc + val * (index + 1), 0); // Soma ponderada
  return totalVotos === 0 ? 0 : (soma / totalVotos).toFixed(2); // Retorna média formatada
}

// Atualiza os elementos HTML com a média e o total de votos
function updateSummary(ratingsData, mediaId, totalVotosId) {
  const total = ratingsData.reduce((a, b) => a + b, 0);
  document.getElementById(mediaId).innerText = calcularMedia(ratingsData);
  document.getElementById(totalVotosId).innerText = total;
}

// Cria o gráfico de barras com o Chart.js
function createChart(chartId, ratingsData) {
  const ctx = document.getElementById(chartId).getContext('2d');
  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['★1', '★2', '★3', '★4', '★5'],
      datasets: [{
        label: 'Número de Avaliações',
        data: ratingsData,
        backgroundColor: 'rgba(255, 206, 86, 0.7)',
        borderColor: 'rgba(255, 206, 86, 1)',
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true, precision: 0 }
      }
    }
  });
}

// Atualiza os dados do gráfico quando uma nova avaliação é feita
function updateChart(chartId, ratingsData) {
  const chart = Chart.getChart(chartId); // Acessa o gráfico existente
  if (chart) {
    chart.data.datasets[0].data = ratingsData; // Atualiza os dados
    chart.update(); // Redesenha o gráfico
  }
}

// Compara as médias das roupas e exibe qual tem a maior nota
function updateComparison() {
  const media1 = parseFloat(document.getElementById("media1")?.innerText) || 0;
  const media2 = parseFloat(document.getElementById("media2")?.innerText) || 0;
  const media3 = parseFloat(document.getElementById("media3")?.innerText) || 0;

  let melhorRoupa = "Roupa 1";
  let maiorMedia = media1;

  if (media2 > maiorMedia) {
    melhorRoupa = "Roupa 2";
    maiorMedia = media2;
  }

  if (media3 > maiorMedia) {
    melhorRoupa = "Roupa 3";
    maiorMedia = media3;
  }

  document.getElementById("melhorRoupa").innerText = `${melhorRoupa} (Média: ${maiorMedia})`;
}

// Função para resetar as avaliações
function resetRatings(ratingsData, mediaId, totalVotosId, chartId) {
  // Redefine os dados de avaliação para zeros
  for (let i = 0; i < ratingsData.length; i++) {
    ratingsData[i] = 0;
  }

  // Atualiza os elementos HTML
  document.getElementById(mediaId).innerText = "0.00"; // Reseta a média
  document.getElementById(totalVotosId).innerText = "0"; // Reseta o total de votos

  // Atualiza o gráfico
  updateChart(chartId, ratingsData);
}

// Criação dos gráficos (um para cada roupa)
createChart("feedbackChart1", ratingsData1);
createChart("feedbackChart2", ratingsData2);
createChart("feedbackChart3", ratingsData3);

// Inicialização do sistema de avaliação para cada roupa
setupRating("starRating1", ratingsData1, "media1", "totalVotos1", "feedbackChart1");
setupRating("starRating2", ratingsData2, "media2", "totalVotos2", "feedbackChart2");
setupRating("starRating3", ratingsData3, "media3", "totalVotos3", "feedbackChart3");