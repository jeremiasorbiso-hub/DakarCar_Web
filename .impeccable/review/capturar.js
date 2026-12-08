async (page) => {
  // Datos de ejemplo inventados (ningún dato real) para revisar el diseño sin tocar Supabase.
  const hoy = new Date();
  const d = (n) => { const x = new Date(hoy); x.setDate(x.getDate() - n); return x.toISOString().slice(0, 10); };
  const veh = [
    { id: 1, patente: 'AE123FG', modelo: 'Toyota Corolla 2021', nro_siniestro: 'SIN-2026-0412', aseguradora: 'Federación Patronal', aseguradora_tercero: 'La Segunda', estado: 'esperando_seguro', dias: 16, fecha_pago: null, cliente_nombre: 'Cliente de ejemplo 1', cliente_telefono: '341 555-0101', en_taller: 'si', ruta_documentacion: 'C:\\Siniestros\\AE123FG' },
    { id: 2, patente: 'AC908KL', modelo: 'Volkswagen Gol Trend', nro_siniestro: 'SIN-2026-0388', aseguradora: 'Sancor Seguros', aseguradora_tercero: null, estado: 'aprobado', dias: 9, fecha_pago: d(2), cliente_nombre: 'Cliente de ejemplo 2', cliente_telefono: '341 555-0102', en_taller: 'si' },
    { id: 3, patente: 'AD455RT', modelo: 'Ford Ranger XLT', nro_siniestro: null, aseguradora: null, aseguradora_tercero: null, estado: 'en_proceso', dias: 3, fecha_pago: null, cliente_nombre: 'Cliente de ejemplo 3', en_taller: 'si' },
    { id: 4, patente: 'AB771MN', modelo: 'Peugeot 208 Allure', nro_siniestro: 'SIN-2026-0401', aseguradora: 'La Caja', aseguradora_tercero: 'Rivadavia Seguros', estado: 'listo', dias: 1, fecha_pago: d(5), cliente_nombre: 'Cliente de ejemplo 4', cliente_telefono: '341 555-0104', en_taller: 'no' },
    { id: 5, patente: 'AF302QW', modelo: 'Fiat Cronos Drive', nro_siniestro: 'SIN-2026-0420', aseguradora: 'Mapfre', aseguradora_tercero: 'Federación Patronal', estado: 'reclamar_franquicia', dias: 22, fecha_pago: null, cliente_nombre: 'Cliente de ejemplo 5', en_taller: 'si' },
    { id: 6, patente: 'AA119ZX', modelo: 'Renault Kangoo', nro_siniestro: 'SIN-2026-0355', aseguradora: 'Allianz', aseguradora_tercero: null, estado: 'entregado', dias: 0, fecha_pago: d(12), cliente_nombre: 'Cliente de ejemplo 6', en_taller: 'no' },
  ];
  const nov = [
    { id: 11, vehiculo_id: 5, tipo: 'alerta', titulo: 'AF302QW — Reclamar franquicia a Mapfre', descripcion: 'La compañía no respondió el segundo reclamo.', leida: false, creado_en: d(1) + 'T14:20:00', recordatorio_fecha: null, vehiculos: { patente: 'AF302QW', modelo: 'Fiat Cronos Drive' } },
    { id: 12, vehiculo_id: 1, tipo: 'seguimiento', titulo: 'AE123FG SEGUIMIENTO', descripcion: 'Se llamó a la compañía del tercero; piden fotos nuevas.', leida: false, creado_en: d(2) + 'T10:05:00', recordatorio_fecha: d(0), vehiculos: { patente: 'AE123FG', modelo: 'Toyota Corolla 2021' } },
    { id: 13, vehiculo_id: 2, tipo: 'info', titulo: 'AC908KL NOVEDAD', descripcion: 'Llegaron los repuestos.', leida: true, creado_en: d(3) + 'T09:00:00', recordatorio_fecha: null, vehiculos: { patente: 'AC908KL', modelo: 'Volkswagen Gol Trend' } },
    { id: 14, vehiculo_id: 4, tipo: 'ok', titulo: 'AB771MN RESUELTO', descripcion: 'Orden de trabajo aprobada.', leida: true, creado_en: d(5) + 'T16:30:00', recordatorio_fecha: null, vehiculos: { patente: 'AB771MN', modelo: 'Peugeot 208 Allure' } },
  ];
  const stock = { stock_json: [
    { id: 101, nombre: 'Lijas', items: [ { id: 201, nombre: 'Lija al agua 400', cantidad: 34, stockMinimo: 10, color: 'accent', notas: '3M' }, { id: 202, nombre: 'Lija 120', cantidad: 4, stockMinimo: 10, color: 'orange' } ] },
    { id: 102, nombre: 'Pinturas', items: [ { id: 203, nombre: 'Base bicapa blanco', cantidad: 2, stockMinimo: 1, color: 'blue' } ] },
  ], log_json: [
    { id: 3, tipo: 'Retiro', fecha: '08-12-2026', hora: '09:12', item: 'LIJA 120', cantidad: 6, empleado: 'Empleado de ejemplo A' },
    { id: 2, tipo: 'Ingreso', fecha: '07-12-2026', hora: '16:40', item: 'LIJA AL AGUA 400', cantidad: 20, empleado: '' },
    { id: 1, tipo: 'Retiro', fecha: '02/12/2026', hora: '11:05', item: 'BASE BICAPA BLANCO', cantidad: 1, empleado: 'Empleado de ejemplo B' },
  ] };
  await page.unroute('**/api/**').catch(() => {});
  await page.route('**/api/**', async (route) => {
    const u = new URL(route.request().url()); const p = u.pathname;
    let body = [];
    if (p === '/api/dashboard') body = { stats: { en_taller: 5, esperando_seguro: 1, listos: 1, alertas: 1, no_leidas: 2 }, alertas: nov.filter((n) => !n.leida), recientes: veh };
    else if (p === '/api/vehiculos') { const e = u.searchParams.get('estado'); body = e ? veh.filter((v) => v.estado === e) : veh; }
    else if (/^\/api\/vehiculos\/\d+$/.test(p)) body = { ...veh[0], anio: 2021, color: 'Gris plata', km_ingreso: 48200, nro_motor: '2ZR-0000001', nro_chasis: '9BR000EJEMPLO0001', trabajo: 'Paragolpes trasero, pintura de baúl y óptica derecha.', novedades: nov.slice(0, 3) };
    else if (p === '/api/clientes') body = [1, 2, 3, 4].map((i) => ({ id: i, nombre: 'Cliente de ejemplo ' + i, telefono: '341 555-010' + i, total_vehiculos: (i % 3) + 1 }));
    else if (p === '/api/novedades') body = nov;
    else if (p === '/api/stock') body = stock;
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });

  const dir = 'C:/Users/jorbiso/Desktop/DakarCar_Web/.impeccable/review/';
  const esperar = (ms) => page.waitForTimeout(ms);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3456/');
  await page.evaluate(() => {
    localStorage.setItem('tema', 'claro');
    const f = (n) => fechaLocalStr(new Date(Date.now() + n * 864e5));
    localStorage.setItem('taller_eventos_v1', JSON.stringify([
      { id: 1, titulo: 'Traer Peugeot 208', fecha: f(0), hora: '09:30', color: 'accent' },
      { id: 2, titulo: 'Peritaje compañía tercero', fecha: f(2), color: 'orange' },
    ]));
  });
  await page.reload(); await esperar(1300); await page.mouse.move(700, 890);
  await page.screenshot({ path: dir + 'desktop.png' });
  await page.evaluate(() => goPage('vehiculos')); await esperar(1000);
  await page.screenshot({ path: dir + 'desktop-vehiculos.png' });
  await page.evaluate(() => goPage('novedades')); await esperar(1000);
  await page.screenshot({ path: dir + 'desktop-novedades.png' });
  await page.evaluate(() => goPage('stock')); await esperar(1000);
  await page.evaluate(() => toggleStockCat(101)); await esperar(600);
  await page.screenshot({ path: dir + 'desktop-stock.png' });
  await page.evaluate(() => openStockLog()); await esperar(700);
  await page.screenshot({ path: dir + 'stock-historial.png' });
  await page.keyboard.press('Escape'); await esperar(500);
  await page.evaluate(() => goPage('calendario')); await esperar(1000);
  await page.screenshot({ path: dir + 'desktop-calendario.png' });
  await page.evaluate(() => goPage('vehiculos')); await esperar(900);
  await page.evaluate(() => openModalVeh()); await esperar(600);
  await page.evaluate(() => saveVehiculo()); await esperar(700);
  const foco = await page.evaluate(() => document.activeElement && document.activeElement.id);
  await page.screenshot({ path: dir + 'form-error.png' });
  await page.keyboard.type('AB123CD'); await esperar(200);
  const errorSeFue = await page.evaluate(() => !document.getElementById('vf-patente').closest('.fg').classList.contains('con-error'));
  await page.keyboard.press('Escape'); await esperar(500);
  const limpioAlCerrar = await page.evaluate(() => document.querySelectorAll('.con-error').length === 0);
  page.evaluate(() => eliminarVehiculo(2)); await esperar(700);
  await page.screenshot({ path: dir + 'confirmar.png' });
  await page.click('#confirmar-cancelar'); await esperar(500);
  await page.click('#tema-btn'); await esperar(800);
  await page.screenshot({ path: dir + 'desktop-oscuro.png' });
  await page.evaluate(() => openDetalle(1)); await esperar(800);
  await page.screenshot({ path: dir + 'detalle-oscuro.png' });
  await page.keyboard.press('Escape'); await esperar(500);
  await page.click('#tema-btn'); await esperar(800);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => goPage('dashboard')); await esperar(1000);
  await page.screenshot({ path: dir + 'mobile.png' });
  await page.evaluate(() => goPage('vehiculos')); await esperar(1000);
  await page.screenshot({ path: dir + 'mobile-vehiculos.png' });
  await page.evaluate(() => goPage('calendario')); await esperar(1000);
  await page.screenshot({ path: dir + 'mobile-calendario.png' });
  await page.evaluate(() => goPage('vehiculos')); await esperar(900);
  await page.click('.menu-btn'); await esperar(600);
  await page.screenshot({ path: dir + 'mobile-menu.png' });
  await page.click('.menu-btn'); await esperar(400);
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await page.setViewportSize({ width: 1440, height: 900 });
  return { foco, errorSeFue, limpioAlCerrar, overflowX };
}
