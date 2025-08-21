import { transacciones } from './transacciones.js';

//Ejercicio 1:
/*const gastosNegativos = transacciones.filter(t => t.monto < 0)

  const gastosPositivos = transacciones.filter(t => t.monto > 0)

  const totalNegativos = gastosNegativos.reduce((acc, t) => acc + t.monto, 0)
  const totalPositivos = gastosPositivos.reduce((acc, t) => acc + t.monto, 0)


  const estadoCuenta = totalPositivos + totalNegativos;

//Ejercicio 2:
const prestamos = transacciones.filter(t => t.tipo === 'prestamo');
const prestamosConInteres = prestamos.map(t => ({
  ...t,
  montoFinal: t.monto * 1.05
}));
console.log('Préstamos con interés:');
prestamosConInteres.forEach(t => {
  console.log(`ID: ${t.id}, Monto original: ${t.monto}, Monto final: ${t.montoFinal.toFixed(2)}`);
});

//Ejercicio 3:

const transaccionesConComision = transacciones.map(t => {
    if (t.categoria === 'bono') {
        return {
            ...t,
            montoConComision: t.monto * 1.01
        };
    }
    return t;
});

console.log('Transacciones con comisión en bonos:');
transaccionesConComision.forEach(t => {
	if (t.categoria === 'bono') {
		console.log(`ID: ${t.id}, Monto original: ${t.monto}, Monto con comisión: ${t.montoConComision.toFixed(2)}`);
	}
console.log(transaccionesConComision);
});
*/

// Ejercicio extra
const montosPorCategoria = transacciones.reduce((acc, t) => {
  acc.set(t.categoria, (acc.get(t.categoria) || 0) + t.monto);
  return acc;
}, new Map());

console.log('Montos totales por categoría:');
for (const [categoria, monto] of montosPorCategoria.entries()) {
  console.log(`${categoria}: ${monto}`);
}
