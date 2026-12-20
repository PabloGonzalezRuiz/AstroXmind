// Experimental connectivity smoke test. No network by default.
// node experiments/json05/openai-smoke.mjs [--live]
// The local one-shot reservation is NOT the shared laboratory budget.
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

const model = 'gpt-6-luna';
const body = { model, input: 'Responde exactamente: OK', max_output_tokens: 128, store: false };
const reservationUsd = 0.01;
const pricePerMillion = { input: 0.10, cached: 0.01, output: 0.50 };
function summarize(data) {
  const u = data.usage;
  const output = (data.output ?? []).flatMap(x => x.content ?? [])
    .filter(x => x.type === 'output_text').map(x => x.text).join('');
  const cached = u?.input_tokens_details?.cached_tokens ?? 0;
  const estimatedUsd = u && Number.isFinite(u.input_tokens) && Number.isFinite(u.output_tokens)
    ? ((u.input_tokens - cached) * pricePerMillion.input + cached * pricePerMillion.cached
      + u.output_tokens * pricePerMillion.output) / 1e6 : null;
  return { status: data.status, output, usage: u ?? null, estimatedUsd, reservationUsd,
    success: data.status === 'completed' && output.trim() === 'OK' };
}
if (process.argv.length === 2) {
  const fixture = { status: 'completed', output: [{ content: [{ type: 'output_text', text: 'OK' }] }],
    usage: { input_tokens: 20, output_tokens: 2 } };
  const result = summarize(fixture);
  if (!result.success || Math.abs(result.estimatedUsd - 0.000003) > 1e-12) throw Error('Mock failed');
  console.log(JSON.stringify({ mode: 'mock', realCalls: 0, ...result }, null, 2));
} else if (process.argv.length === 3 && process.argv[2] === '--live') {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw Error('OPENAI_API_KEY is unavailable; no request sent');
  const folder = join(homedir(), '.astroxmind');
  const ledger = join(folder, 'openai-smoke-once.json');
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const pending = { mode: 'live', model, reservationUsd, state: 'reserved', timestamp: new Date().toISOString() };
  // Atomic create prevents repeated attempts, including uncertain timeouts.
  await writeFile(ledger, JSON.stringify(pending), { flag: 'wx', mode: 0o600 });
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body), signal: AbortSignal.timeout(30000)
  });
  const data = await response.json();
  const result = response.ok ? summarize(data) : { success: false, httpStatus: response.status,
    errorCode: data.error?.code ?? null, reservationUsd };
  await writeFile(ledger, JSON.stringify({ ...pending, state: 'returned', ...result }), { mode: 0o600 });
  console.log(JSON.stringify(result, null, 2));
  if (!result.success) process.exitCode = 1;
} else {
  throw Error('Use no arguments for mock or --live for one real request');
}
