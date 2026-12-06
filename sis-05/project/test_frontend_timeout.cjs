const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture(filename, response) {
  const source = fs.readFileSync(`${__dirname}/static/${filename}`, 'utf8');
  const first = source.indexOf('async function api(');
  const apiSource = source.slice(first, source.indexOf('\n}', first) + 2);
  const calls = [], timers = [], messages = [];
  const controls = Object.fromEntries(['#timer-action', '#person-select', '#task-description'].map(key => [key, { disabled: false, value: 'Fictional task', setAttribute() {}, removeAttribute() {} }]));
  let submit;
  controls['#timer-form'] = { addEventListener: (event, listener) => { submit = listener; } };
  const context = vm.createContext({
    AbortController, JSON,
    setTimeout: (callback, delay) => { const timer = { callback, delay, cleared: false }; timers.push(timer); return timer; },
    clearTimeout: timer => { if (timer) timer.cleared = true; },
    fetch: (path, options = {}) => {
      calls.push({ path, options });
      if (response) return Promise.resolve(response);
      return new Promise((resolve, reject) => {
        if (options.signal) options.signal.addEventListener('abort', () => reject(new DOMException('Request aborted', 'AbortError')), { once: true });
      });
    },
    $: selector => controls[selector],
    showMessage: value => messages.push(value),
    message: value => messages.push(value),
    refresh: async () => {},
  });
  vm.runInContext(apiSource, context);
  return {
    source, context, calls, timers, messages, controls,
    expire() { assert.ok(timers.length > 0, 'No application timeout scheduled'); assert.ok(timers[0].delay > 0); timers[0].callback(); },
    submit: event => submit(event),
  };
}

for (const filename of ['app.js', 'employee.js']) {
  test(`R4 ${filename}: cancels stalled request with understandable feedback`, async () => {
    const f = fixture(filename);
    const pending = f.context.api('/api/state');
    f.expire();
    await assert.rejects(pending, /вовремя/);
    assert.equal(f.calls[0].options.signal.aborted, true);
  });

  test(`R4 ${filename}: timed-out POST is never retried automatically`, async () => {
    const f = fixture(filename);
    const pending = f.context.api('/api/start', { employee_id: 1, description: 'Fictional task' });
    f.expire();
    await assert.rejects(pending, /могло выполниться/);
    assert.equal(f.calls.length, 1);
    assert.equal(f.calls[0].options.method, 'POST');
    assert.equal(JSON.parse(f.calls[0].options.body).employee_id, 1);
  });

  test(`R4 ${filename}: successful request clears its timeout`, async () => {
    const f = fixture(filename, { ok: true, json: async () => ({ employees: [] }) });
    assert.deepEqual(await f.context.api('/api/state'), { employees: [] });
    assert.equal(f.timers.length, 1);
    assert.equal(f.timers[0].cleared, true);
    assert.equal(f.calls[0].options.signal.aborted, false);
  });

  test(`R4 ${filename}: malformed JSON keeps existing error feedback`, async () => {
    const f = fixture(filename, { ok: true, json: async () => { throw new SyntaxError('invalid JSON'); } });
    await assert.rejects(f.context.api('/api/state'), /неожиданный ответ/);
  });

  test(`R4 ${filename}: HTTP error keeps the server message`, async () => {
    const f = fixture(filename, { ok: false, json: async () => ({ error: 'Storage unavailable' }) });
    await assert.rejects(f.context.api('/api/state'), /Storage unavailable/);
  });

  test(`R4 ${filename}: UI controls recover after a timed-out action`, async () => {
    const f = fixture(filename);
    let pending;
    if (filename === 'app.js') {
      const start = f.source.indexOf('async function withButton(');
      vm.runInContext(f.source.slice(start, f.source.indexOf('\n}', start) + 2), f.context);
      pending = f.context.withButton(f.controls['#timer-action'], () => f.context.api('/api/start', { employee_id: 1 }));
    } else {
      vm.runInContext('let busy = false; let currentPerson = { id: 1, timer_id: null }; const drafts = new Map();', f.context);
      const start = f.source.indexOf("$('#timer-form').addEventListener('submit', async event => {");
      vm.runInContext(f.source.slice(start, f.source.indexOf('\n});', start) + 4), f.context);
      pending = f.submit({ preventDefault() {} });
    }
    assert.equal(f.controls['#timer-action'].disabled, true);
    f.expire();
    await pending;
    assert.equal(f.controls['#timer-action'].disabled, false);
    if (filename === 'employee.js') assert.equal(f.controls['#person-select'].disabled, false);
    assert.ok(f.messages.some(value => /вовремя/.test(value)));
  });
}
