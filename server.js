require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');
const cors = require('cors');
const { execFile } = require('child_process');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_KEY || '';
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

function requireSupabase(req, res, next) {
  if (!supabase) {
    return res.status(500).json({ error: 'Supabase no configurado. Configure SUPABASE_URL y SUPABASE_KEY.' });
  }
  next();
}

// Envuelve handlers async: si fallan, el error va al middleware de errores
// en vez de dejar la request colgada (Express 4 no captura promesas rechazadas).
const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Zona horaria del taller. Las fechas "de calendario" (hoy, recordatorios)
// se calculan acá y no en UTC, para que después de las 21 hs no sea "mañana".
const TZ = process.env.TZ_TALLER || 'America/Argentina/Buenos_Aires';

// Devuelve 'YYYY-MM-DD' de la fecha dada, en la zona horaria del taller.
function fechaLocal(d = new Date()) {
  const date = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

// Suma n días hábiles (lun-vie) a una fecha 'YYYY-MM-DD'.
function sumarDiasHabiles(desde, n) {
  const d = new Date(desde + 'T00:00:00Z');
  let sumados = 0;
  while (sumados < n) {
    d.setUTCDate(d.getUTCDate() + 1);
    const dia = d.getUTCDay();
    if (dia !== 0 && dia !== 6) sumados++;
  }
  return d.toISOString().slice(0, 10);
}

function diasDesde(fecha, estado = null) {
  if (!fecha) return 0;
  if (estado === 'entregado') return 0;
  const inicio = /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? fecha : fechaLocal(fecha);
  if (!inicio) return 0;
  const dias = Math.round((Date.parse(fechaLocal()) - Date.parse(inicio)) / 86400000);
  return Number.isNaN(dias) ? 0 : dias;
}

// Limpia el texto de búsqueda para que no pueda alterar el filtro de PostgREST
// (comas, paréntesis, comillas y comodines tienen significado especial).
function limpiarBusqueda(q) {
  return String(q || '')
    .replace(/[^\p{L}\p{N}\s\-_./]/gu, '')
    .trim()
    .slice(0, 50);
}

// Campos calculados que devuelve la API pero no son columnas de la tabla.
const CAMPOS_CALCULADOS_VEHICULO = ['clientes', 'cliente_nombre', 'cliente_telefono', 'cliente_email', 'dias', 'novedades'];
function sinCamposCalculados(body) {
  const limpio = { ...body };
  CAMPOS_CALCULADOS_VEHICULO.forEach((k) => delete limpio[k]);
  return limpio;
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', requireSupabase);

// --- API CLIENTES ---
app.get('/api/clientes', ah(async (req, res) => {
  const { data, error } = await supabase
    .from('clientes')
    .select('*, vehiculos(id)')
    .order('nombre');
  if (error) return res.status(500).json({ error: error.message });
  const result = data.map(c => ({ ...c, total_vehiculos: c.vehiculos ? c.vehiculos.length : 0 }));
  res.json(result);
}));

app.get('/api/clientes/:id', ah(async (req, res) => {
  const { data: cliente, error: errCli } = await supabase.from('clientes').select('*').eq('id', req.params.id).single();
  if (errCli) return res.status(404).json({ error: 'Cliente no encontrado' });
  const { data: vehiculos } = await supabase.from('vehiculos').select('*').eq('cliente_id', req.params.id).order('creado_en', { ascending: false });
  res.json({ ...cliente, vehiculos: vehiculos || [] });
}));

app.post('/api/clientes', ah(async (req, res) => {
  const { data, error } = await supabase.from('clientes').insert([req.body]).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
}));

app.put('/api/clientes/:id', ah(async (req, res) => {
  const { data, error } = await supabase.from('clientes').update(req.body).eq('id', req.params.id).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
}));

// --- API VEHÍCULOS ---
app.get('/api/vehiculos', ah(async (req, res) => {
  const { estado, q } = req.query;
  let query = supabase
    .from('vehiculos')
    .select('*, clientes(nombre, telefono)')
    .order('creado_en', { ascending: false });
  if (estado) query = query.eq('estado', estado);
  const busqueda = limpiarBusqueda(q);
  if (busqueda) {
    // Busca por patente, número de siniestro o modelo
    query = query.or(
      ['patente', 'nro_siniestro', 'modelo'].map((c) => `${c}.ilike."%${busqueda}%"`).join(',')
    );
  }
  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });
  const result = data.map(v => ({
    ...v,
    cliente_nombre: v.clientes?.nombre,
    cliente_telefono: v.clientes?.telefono,
    dias: diasDesde(v.fecha_ingreso, v.estado)
  }));
  res.json(result);
}));

app.get('/api/vehiculos/:id', ah(async (req, res) => {
  const { data: vehiculo, error } = await supabase
    .from('vehiculos')
    .select('*, clientes(nombre, telefono, email)')
    .eq('id', req.params.id)
    .single();
  if (error) return res.status(404).json({ error: 'Vehículo no encontrado' });
  const { data: novedades } = await supabase
    .from('novedades')
    .select('*')
    .eq('vehiculo_id', req.params.id)
    .order('creado_en', { ascending: false });
  res.json({
    ...vehiculo,
    cliente_nombre: vehiculo.clientes?.nombre,
    cliente_telefono: vehiculo.clientes?.telefono,
    cliente_email: vehiculo.clientes?.email,
    dias: diasDesde(vehiculo.fecha_ingreso, vehiculo.estado),
    novedades: novedades || []
  });
}));

app.post('/api/vehiculos', ah(async (req, res) => {
  const patente = typeof req.body?.patente === 'string' ? req.body.patente.trim().toUpperCase() : '';
  if (!patente) return res.status(400).json({ error: 'La patente es obligatoria' });
  const body = { ...sinCamposCalculados(req.body), patente };
  const { data, error } = await supabase.from('vehiculos').insert([body]).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ ...data, dias: 0 });
}));

app.put('/api/vehiculos/:id', ah(async (req, res) => {
  const body = { ...sinCamposCalculados(req.body), actualizado_en: new Date() };
  if (typeof req.body?.patente === 'string') body.patente = req.body.patente.trim().toUpperCase();
  const { data, error } = await supabase.from('vehiculos').update(body).eq('id', req.params.id).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
}));

// ✅ DELETE vehículo — endpoint que faltaba
app.delete('/api/vehiculos/:id', ah(async (req, res) => {
  const { error } = await supabase.from('vehiculos').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
}));

// Endpoint local para abrir la carpeta de documentación del siniestro
app.post('/api/abrir-documentacion', ah(async (req, res) => {
  // Seguridad: sólo habilitar en entornos locales explicitando la variable
  if (!process.env.ENABLE_LOCAL_OPEN || process.env.ENABLE_LOCAL_OPEN !== 'true') {
    return res.status(403).json({ error: 'Local open disabled. Set ENABLE_LOCAL_OPEN=true.' });
  }
  const { id } = req.body || {};
  if (!id) return res.status(400).json({ error: 'Falta id del vehículo' });
  const { data: veh, error } = await supabase.from('vehiculos').select('ruta_documentacion').eq('id', id).single();
  if (error || !veh) return res.status(404).json({ error: 'Vehículo no encontrado' });
  const ruta = veh.ruta_documentacion;
  if (!ruta) return res.status(400).json({ error: 'No hay ruta de documentación para este vehículo' });
  if (!fs.existsSync(ruta)) return res.status(404).json({ error: 'Ruta no encontrada en el servidor' });
  // Sólo carpetas: evita que una ruta a un .exe/.bat termine ejecutando un programa
  if (!fs.statSync(ruta).isDirectory()) return res.status(400).json({ error: 'La ruta no es una carpeta' });
  // execFile pasa la ruta como argumento, sin pasar por una shell: no hay inyección de comandos
  if (process.platform === 'win32') {
    // explorer.exe devuelve código 1 aun cuando abre bien, así que no miramos el error
    execFile('explorer.exe', [ruta], () => {});
    return res.json({ ok: true });
  }
  const cmd = process.platform === 'darwin' ? 'open' : 'xdg-open';
  execFile(cmd, [ruta], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true });
  });
}));

// --- API NOVEDADES ---
app.post('/api/novedades', ah(async (req, res) => {
  const { vehiculo_id, tipo } = req.body;

  const { data: nov, error } = await supabase.from('novedades').insert([req.body]).select().single();
  if (error) return res.status(400).json({ error: error.message });

  // Seguimiento: crear recordatorio automático en 2 días hábiles si no pusieron fecha
  if (tipo === 'seguimiento' && !req.body.recordatorio_fecha) {
    const fechaRecordatorio = sumarDiasHabiles(fechaLocal(), 2);
    const { data: veh } = await supabase.from('vehiculos').select('patente, aseguradora').eq('id', vehiculo_id).single();
    await supabase.from('novedades').insert([{
      vehiculo_id,
      tipo: 'alerta',
      titulo: `${veh?.patente || 'Vehículo'} — Reintentar con aseguradora`,
      descripcion: `Recordatorio: reintentar contacto con ${veh?.aseguradora || 'la aseguradora'}.`,
      recordatorio_fecha: fechaRecordatorio
    }]);
  }

  res.status(201).json(nov);
}));

app.get('/api/novedades', ah(async (req, res) => {
  const { tipo, leida } = req.query;
  let query = supabase
    .from('novedades')
    .select('*, vehiculos(patente, modelo, aseguradora)')
    .order('creado_en', { ascending: false });
  if (tipo) query = query.eq('tipo', tipo);
  if (leida === 'true' || leida === 'false') query = query.eq('leida', leida === 'true');
  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });
  res.json(data || []);
}));

app.put('/api/novedades/:id/leer', ah(async (req, res) => {
  await supabase.from('novedades').update({ leida: true }).eq('id', req.params.id);
  res.json({ ok: true });
}));

app.put('/api/novedades/leer-todas', ah(async (req, res) => {
  const { error } = await supabase.from('novedades').update({ leida: true }).neq('leida', true);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ ok: true });
}));

// ✅ DELETE novedad — endpoint que faltaba
app.delete('/api/novedades/:id', ah(async (req, res) => {
  const { error } = await supabase.from('novedades').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
}));

// --- API STOCK ---
app.get('/api/stock', ah(async (req, res) => {
  const { data, error } = await supabase
    .from('taller_state')
    .select('*')
    .eq('id', 1)
    .single();
    
  if (error) return res.status(500).json({ error: error.message });
  res.json(data || { stock_json: [], log_json: [] });
}));

app.put('/api/stock', ah(async (req, res) => {
  const { stock_json, log_json } = req.body;
  const { data, error } = await supabase
    .from('taller_state')
    .upsert({ id: 1, stock_json, log_json })
    .select()
    .single();
    
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
}));

// --- DASHBOARD ---
app.get('/api/dashboard', ah(async (req, res) => {
  const hoy = fechaLocal();

  const [enTaller, esperando, listos, alertas, noLeidas, recientes] = await Promise.all([
    supabase.from('vehiculos').select('*', { count: 'exact', head: true }).neq('estado', 'entregado').eq('en_taller', 'si'),
    supabase.from('vehiculos').select('*', { count: 'exact', head: true }).eq('estado', 'esperando_seguro'),
    supabase.from('vehiculos').select('*', { count: 'exact', head: true }).eq('estado', 'listo'),
    supabase.from('novedades').select('*', { count: 'exact', head: true }).eq('leida', false).eq('tipo', 'alerta'),
    supabase.from('novedades').select('*', { count: 'exact', head: true }).eq('leida', false),
    supabase.from('vehiculos').select('*, clientes(nombre)').order('creado_en', { ascending: false }).limit(8)
  ]);

  // Novedades que deben aparecer en el dashboard:
  // 1. Alertas no leídas (siempre, sin importar fecha)
  // 2. Cualquier novedad con recordatorio_fecha <= hoy (vencida o de hoy) y no leída
  // 3. Cualquier novedad con recordatorio_fecha en el futuro que no esté leída (aparece hasta esa fecha)
  const { data: alertasDirectas } = await supabase
    .from('novedades')
    .select('*, vehiculos(patente, modelo)')
    .eq('tipo', 'alerta')
    .eq('leida', false)
    .order('creado_en', { ascending: false });

  const { data: conRecordatorio } = await supabase
    .from('novedades')
    .select('*, vehiculos(patente, modelo)')
    .neq('tipo', 'alerta')          // alertas ya las tenemos arriba
    .not('recordatorio_fecha', 'is', null)
    .lte('recordatorio_fecha', hoy) // recordatorio que ya llegó (hoy o antes)
    .eq('leida', false)
    .order('recordatorio_fecha', { ascending: true });

  const { data: conRecordatorioFuturo } = await supabase
    .from('novedades')
    .select('*, vehiculos(patente, modelo)')
    .not('recordatorio_fecha', 'is', null)
    .gt('recordatorio_fecha', hoy)  // recordatorio futuro — mostrar hasta esa fecha
    .eq('leida', false)
    .order('recordatorio_fecha', { ascending: true });

  // Combinar y deduplicar por id
  const todos = [...(alertasDirectas || []), ...(conRecordatorio || []), ...(conRecordatorioFuturo || [])];
  const seen = new Set();
  const dashAlertas = todos.filter(n => { if (seen.has(n.id)) return false; seen.add(n.id); return true; });

  res.json({
    stats: {
      en_taller: enTaller.count || 0,
      esperando_seguro: esperando.count || 0,
      listos: listos.count || 0,
      alertas: alertas.count || 0,
      no_leidas: noLeidas.count || 0
    },
    alertas: dashAlertas,
    recientes: (recientes.data || []).map(v => ({
      ...v,
      cliente_nombre: v.clientes?.nombre,
      dias: diasDesde(v.fecha_ingreso, v.estado)
    }))
  });
}));

// Middleware de errores: cualquier excepción en una ruta responde JSON en vez de colgarse
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return;
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ error: status === 500 ? 'Error interno del servidor' : err.message });
});

module.exports = app;
module.exports.diasDesde = diasDesde;
module.exports.fechaLocal = fechaLocal;
module.exports.sumarDiasHabiles = sumarDiasHabiles;
module.exports.limpiarBusqueda = limpiarBusqueda;

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n✅ Servidor DAKAR CAR corriendo en puerto ${PORT}\n`);
  });
}
