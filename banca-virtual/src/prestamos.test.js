import { describe, it, expect } from 'vitest';
import { transacciones } from './transacciones';
const prestamos = transacciones.filter(t => t.tipo === 'prestamo');
const prestamosConInteres = prestamos.map(t => ({
  ...t,
  montoFinal: t.monto * 1.05
}));
console.log('Préstamos con interés:');


prestamosConInteres.forEach(t => {
  console.log(`ID: ${t.id}, Monto original: ${t.monto}, Monto final: ${t.montoFinal.toFixed(2)}`);
});
describe('Préstamos con interés', () => {
  it('filtra correctamente las transacciones de préstamo', () => {
    const prestamos = transacciones.filter(t => t.tipo === 'prestamo');
    expect(prestamos.length).toBeGreaterThan(0);
    expect(prestamos.every(t => t.tipo === 'prestamo')).toBe(true);
  });

  it('calcula correctamente el monto final con 5% de interés', () => {
    const prestamos = transacciones.filter(t => t.tipo === 'prestamo');
    const prestamosConInteres = prestamos.map(t => ({
      ...t,
      montoFinal: t.monto * 1.05
    }));
    prestamosConInteres.forEach((t, i) => {
      expect(t.montoFinal).toBeCloseTo(prestamos[i].monto * 1.05);
    });
  });
});
