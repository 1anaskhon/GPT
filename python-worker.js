/* Python runs in an isolated Web Worker; the runtime is fetched only when Preview is requested. */
const PYODIDE_VERSION = '0.27.7';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
let pyodidePromise = null;

async function getRuntime() {
  if (!pyodidePromise) {
    importScripts(`${PYODIDE_BASE}pyodide.js`);
    pyodidePromise = self.loadPyodide({ indexURL: PYODIDE_BASE });
  }
  return pyodidePromise;
}

self.onmessage = async (event) => {
  const message = event.data || {};
  if (message.type === 'init') {
    try {
      await getRuntime();
      self.postMessage({ type: 'ready' });
    } catch (error) {
      self.postMessage({ type: 'runtime-error', error: String(error).slice(0, 500) });
    }
    return;
  }

  const { id, code } = message;
  if (typeof code !== 'string') {
    self.postMessage({ id, ok: false, error: 'Python kodi matn ko‘rinishida bo‘lishi kerak.' });
    return;
  }

  try {
    const pyodide = await getRuntime();
    let stdout = '';
    let stderr = '';
    pyodide.setStdout({ batched: (line) => { stdout += `${line}\n`; } });
    pyodide.setStderr({ batched: (line) => { stderr += `${line}\n`; } });
    await pyodide.runPythonAsync(code);
    self.postMessage({ id, ok: true, output: (stdout || stderr).trim() || '(Natija chiqarilmadi)' });
  } catch (error) {
    self.postMessage({ id, ok: false, error: String(error).replace(/^PythonError:\\s*/, '').slice(0, 700) });
  }
};
