const cities = [
  {
    nombre: 'Bogotá',
    habitantes: 8000000,
    altitud: 2640,
    temperaturaPromedio: 14,
    coordenadas: [4.7110, -74.0721],
    sitiosInteres: {
      '01': 'Parque Simón Bolívar',
      '02': 'Museo del Oro'
    }
  },
  {
    nombre: 'Medellín',
    habitantes: 2600000,
    altitud: 1495,
    temperaturaPromedio: 22,
    coordenadas: [6.2442, -75.5812],
    sitiosInteres: {
      '01': 'Jardín Botánico',
      '02': 'Parque Explora'
    }
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const cityTable = document.getElementById('cityTable');
  buildCityTable(cityTable, cities);
});

function buildCityTable(container, data) {
  container.innerHTML = '';

  data.forEach(city => {
    const row = document.createElement('tr');

    const coordinates = city.coordenadas.join(', ');
    const sites = Object.entries(city.sitiosInteres)
      .map(([key, value]) => `<span class="badge bg-primary badge-site">${key} ${value}</span>`)
      .join(' ');

    row.innerHTML = `
      <td>${city.nombre}</td>
      <td>${city.habitantes.toLocaleString('es-CO')}</td>
      <td>${city.altitud}</td>
      <td>${city.temperaturaPromedio}</td>
      <td>${coordinates}</td>
      <td>${sites}</td>
    `;

    container.appendChild(row);
  });
}
