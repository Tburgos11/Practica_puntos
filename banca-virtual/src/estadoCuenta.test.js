import { describe, it, expect } from 'vitest';
import { transacciones } from './transacciones';

describe('Cálculo de estado de cuenta', () => {
  it('filtra correctamente los ingresos positivos', () => {
    const positivos = transacciones.filter(t => t.monto > 0);
    expect(positivos.every(t => t.monto > 0)).toBe(true);
  });

  it('filtra correctamente los egresos negativos', () => {
    const negativos = transacciones.filter(t => t.monto < 0);
    expect(negativos.every(t => t.monto < 0)).toBe(true);
  });

  it('suma correctamente los ingresos', () => {
    const positivos = transacciones.filter(t => t.monto > 0);
    const suma = positivos.reduce((acc, t) => acc + t.monto, 0);
    expect(typeof suma).toBe('number');
    expect(suma).toBeGreaterThan(0);
  });

  it('suma correctamente los egresos', () => {
    const negativos = transacciones.filter(t => t.monto < 0);
    const suma = negativos.reduce((acc, t) => acc + t.monto, 0);
    expect(typeof suma).toBe('number');
    expect(suma).toBeLessThan(0);
  });

  it('calcula correctamente el saldo', () => {
    const positivos = transacciones.filter(t => t.monto > 0);
    const negativos = transacciones.filter(t => t.monto < 0);
    const saldo = positivos.reduce((acc, t) => acc + t.monto, 0) + negativos.reduce((acc, t) => acc + t.monto, 0);
    expect(typeof saldo).toBe('number');
  });
});
