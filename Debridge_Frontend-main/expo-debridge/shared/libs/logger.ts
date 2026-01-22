export function safeStringify(value: unknown): string {
  try {
    const seen = new WeakSet();
    return JSON.stringify(
      value,
      (key, val) => {
        if (val instanceof Error) {
          return {
            name: val.name,
            message: val.message,
            stack: val.stack,
          };
        }
        if (typeof val === 'object' && val !== null) {
          if (seen.has(val as object)) return '[Circular]';
          seen.add(val as object);
        }
        return val;
      },
      2
    );
  } catch (e) {
    try {
      return String(value);
    } catch {
      return '[Unserializable]';
    }
  }
}

export function logMessage(title: string, logText: string, data?: unknown): void {
  return;
  try {
    const payload = data === undefined ? '' : ` ${safeStringify(data)}`;
    // eslint-disable-next-line no-console
    console.log(`[${title}]: ${logText}`, data);
  } catch {
    // eslint-disable-next-line no-console
    console.log(`[${title}]: ${logText}`, data);
  }
}

export function log(prefix: string, ...args: any[]) {
  return;
  try {
    const safeArgs = args.map(arg => {
      try {
        //if (typeof arg === 'object') return safeStringify(arg);
        return arg;
      } catch {
        return arg;
      }
    });
    console.info(prefix, ...safeArgs);
  } catch (e) {
    console.log(prefix, ...args);
  }
}

