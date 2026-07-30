import { SensorData } from '../types';

export function calculateHealthScore(sensor: SensorData): number {
  let score = 100;

  // PM2.5 Impact (Max deduction 40)
  if (sensor.pm25 > 15) {
    const pmDeduction = (sensor.pm25 - 15) * 1.5;
    score -= Math.min(40, pmDeduction);
  }

  // CO2 Impact (Max deduction 30)
  if (sensor.co2 > 800) {
    const co2Deduction = ((sensor.co2 - 800) / 50) * 2.5;
    score -= Math.min(30, co2Deduction);
  }

  // Temperature Impact (Max deduction 15)
  if (sensor.temp < 22) {
    score -= Math.min(15, (22 - sensor.temp) * 3);
  } else if (sensor.temp > 26) {
    score -= Math.min(15, (sensor.temp - 26) * 3);
  }

  // Humidity Impact (Max deduction 15)
  if (sensor.humidity < 40) {
    score -= Math.min(15, (40 - sensor.humidity) * 0.5);
  } else if (sensor.humidity > 60) {
    score -= Math.min(15, (sensor.humidity - 60) * 0.5);
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getStatusLevel(score: number): 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' {
  if (score >= 85) return 'EXCELLENT';
  if (score >= 70) return 'GOOD';
  if (score >= 50) return 'FAIR';
  return 'POOR';
}

export function exportToCSV(data: Array<Record<string, any>>, filename: string) {
  if (!data || !data.length) return;
  const headers = Object.keys(data[0]);
  const csvRows = [];
  csvRows.push(headers.join(','));

  for (const row of data) {
    const values = headers.map(header => {
      const escaped = ('' + (row[header] ?? '')).replace(/"/g, '\\"');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + csvRows.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
