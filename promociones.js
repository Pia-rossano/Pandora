document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('promoForm');
  const totalSin = document.getElementById('totalSin');
  const descuentoEl = document.getElementById('descuento');
  const totalFinalEl = document.getElementById('totalFinal');
  const detalleEl = document.getElementById('detalleSeleccion');
  const productoSelect = document.getElementById('producto');
  const promoSelect = document.getElementById('promo');

  const promoTextos = {
    '50segundo': 'Llevá 2 y obtené 50% en el segundo',
    '3x2': '3x2 en productos seleccionados',
    '10descuento': '10% de descuento por compras mayores a $300.000'
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const selectedOption = productoSelect.options[productoSelect.selectedIndex];
    const nombreProducto = selectedOption?.dataset.nombre || '';
    const precio = Number(selectedOption?.dataset.precio || 0);
    const cantidad = Number(document.getElementById('cantidad').value);
    const promo = promoSelect.value;

    if (!nombreProducto || !precio || !cantidad || !promo) {
      alert('Por favor completá todos los campos con un producto válido.');
      return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      alert('La cantidad debe ser un número entero mayor a cero.');
      return;
    }

    let totalSinDescuento = precio * cantidad;
    let descuento = 0;

    if (promo === '50segundo' && cantidad >= 2) {
      descuento = precio * 0.5;
    } else if (promo === '3x2' && cantidad >= 3) {
      descuento = precio;
    } else if (promo === '10descuento' && totalSinDescuento > 300000) {
      descuento = totalSinDescuento * 0.10;
    }

    const totalFinal = totalSinDescuento - descuento;

    const formato = new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });

    totalSin.textContent = formato.format(totalSinDescuento);
    descuentoEl.textContent = formato.format(descuento);
    totalFinalEl.textContent = formato.format(totalFinal);

    const promoTexto = promoTextos[promo] || 'Sin promoción';
    detalleEl.textContent = `${cantidad} x ${nombreProducto} (${promoTexto})`;
  });
});
