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
  },
  {
    nombre: 'Cali',
    habitantes: 2400000,
    altitud: 1018,
    temperaturaPromedio: 24,
    coordenadas: [3.4516, -76.5320],
    sitiosInteres: {
      '01': 'Parque de los Gatos',
      '02': 'Zoológico de Cali'
    }
  },
  {
    nombre: 'Barranquilla',
    habitantes: 1200000,
    altitud: 18,
    temperaturaPromedio: 28,
    coordenadas: [10.9685, -74.7813],
    sitiosInteres: {
      '01': 'Malecón',
      '02': 'Museo del Caribe'
    }
  },
  {
    nombre: 'Cartagena',
    habitantes: 980000,
    altitud: 2,
    temperaturaPromedio: 30,
    coordenadas: [10.3910, -75.4794],
    sitiosInteres: {
      '01': 'Ciudad Amurallada',
      '02': 'Castillo San Felipe'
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
