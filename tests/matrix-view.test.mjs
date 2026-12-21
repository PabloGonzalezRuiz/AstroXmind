import assert from 'node:assert/strict';
import test from 'node:test';
import { matrixView, matrixTopicStyle, matrixMarkers } from '../src/lib/matrix-view.mjs';
import { rulesMatrix, catalogMatrix, diagnosticMatrix, formats } from '../src/examples/matrix-format-rules.mjs';

test('rules preserve declared visual column order and all sixteen selectors', () => {
  const { columns, rows } = matrixView(rulesMatrix);
  assert.deepEqual(columns.map(c => c.key), ['selector', 'class', 'priority']);
  assert.equal(rows.length, 16);
  for (const row of rows) {
    assert.deepEqual(row.slots.map(s => s.column.key), ['selector', 'class', 'priority']);
    assert.ok(row.slots.every(s => s.status === 'resolved'));
    assert.equal(row.slots[0].topics[0].id, row.topic.id);
  }
  assert.deepEqual(matrixMarkers(rows.find(r => r.topic.title === 'AP + RAW').topic), ['AP', 'RAW']);
});

test('all nine format samples retain explicit fill and text colors', () => {
  const { rows } = matrixView(catalogMatrix);
  assert.equal(rows.length, 9);
  for (const [code, fill, text, size, weight] of formats) {
    const sample = rows.find(row => row.topic.title === code).slots[1].topics[0];
    const style = matrixTopicStyle(sample).split(';');
    assert.ok(style.includes(`background-color:${fill}`));
    assert.ok(style.includes(`color:${text}`));
    assert.ok(style.includes(`font-size:${size}pt`));
    assert.ok(style.includes(`font-weight:${weight}`));
  }
});

test('zero, false and empty values remain distinct from missing and ambiguous cells', () => {
  const { rows } = matrixView(diagnosticMatrix);
  assert.equal(rows[0].slots[1].topics[0].title, '0');
  assert.equal(rows[0].slots[2].topics[0].title, 'false');
  assert.equal(rows[1].slots[1].status, 'resolved');
  assert.equal(rows[1].slots[1].topics[0].title, '');
  assert.equal(rows[1].slots[2].status, 'missing');
  assert.equal(rows[2].slots[1].status, 'ambiguous');
  assert.deepEqual(rows[2].slots[1].topics.map(t => t.title), ['A', 'B']);
});

test('invalid column declarations are rejected', () => {
  assert.throws(() => matrixView({ ...rulesMatrix, columns: [...rulesMatrix.columns, rulesMatrix.columns[0]] }), /duplicadas/);
  assert.throws(() => matrixView({ ...rulesMatrix, visualColumns: rulesMatrix.columns }), /orden visual/);
  assert.throws(() => matrixView({ ...rulesMatrix, columns: rulesMatrix.columns.map(c => ({ ...c, kind: 'column' })) }), /principal/);
});

test('duplicate slots preserve candidates and do not silently select one', () => {
  const row = rulesMatrix.rows[0];
  const result = matrixView({ ...rulesMatrix, rows: [{ ...row, slots: [...row.slots, row.slots[1]] }] });
  assert.equal(result.rows[0].slots[0].status, 'ambiguous');
  assert.equal(result.rows[0].slots[0].topics.length, 2);
});

test('presentation does not mutate the source projection', () => {
  const before = JSON.stringify(rulesMatrix);
  matrixView(rulesMatrix);
  assert.equal(JSON.stringify(rulesMatrix), before);
});
