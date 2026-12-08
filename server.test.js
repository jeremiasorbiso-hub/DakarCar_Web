const request = require('supertest');
const app = require('./server');
const { diasDesde, fechaLocal, sumarDiasHabiles, limpiarBusqueda } = app;

describe('diasDesde', () => {
  test('returns 0 for delivered vehicles', () => {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() - 3);
    expect(diasDesde(fecha.toISOString(), 'entregado')).toBe(0);
  });

  test('counts days for active vehicles', () => {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() - 5);
    expect(diasDesde(fecha.toISOString(), 'en_proceso')).toBe(5);
  });

  test('accepts plain YYYY-MM-DD dates', () => {
    expect(diasDesde(fechaLocal(), 'en_proceso')).toBe(0);
  });

  test('returns 0 for invalid dates', () => {
    expect(diasDesde('no-es-fecha', 'en_proceso')).toBe(0);
  });
});

describe('fechaLocal', () => {
  test('uses Argentina time, not UTC', () => {
    // 8/12 a las 23:30 en Argentina = 9/12 02:30 UTC
    expect(fechaLocal(new Date('2026-12-09T02:30:00Z'))).toBe('2026-12-08');
  });
});

describe('sumarDiasHabiles', () => {
  test('skips the weekend', () => {
    // Jueves 10/12/2026 + 2 hábiles = lunes 14/12
    expect(sumarDiasHabiles('2026-12-10', 2)).toBe('2026-12-14');
  });

  test('weekday without weekend in between', () => {
    // Lunes 7/12 + 2 hábiles = miércoles 9/12
    expect(sumarDiasHabiles('2026-12-07', 2)).toBe('2026-12-09');
  });
});

describe('limpiarBusqueda', () => {
  test('keeps patentes and siniestro numbers', () => {
    expect(limpiarBusqueda('AB123CD')).toBe('AB123CD');
    expect(limpiarBusqueda('SIN-2024/00123')).toBe('SIN-2024/00123');
  });

  test('removes characters that alter the PostgREST filter', () => {
    expect(limpiarBusqueda('a,b)"%*(c')).toBe('abc');
  });
});

describe('API errors', () => {
  test('POST /api/vehiculos without patente does not hang', async () => {
    const res = await request(app).post('/api/vehiculos').send({ modelo: 'Gol' });
    // 400 si Supabase está configurado, 500 si no: en ambos casos responde
    expect([400, 500]).toContain(res.status);
    expect(res.body.error).toBeTruthy();
  });
});
