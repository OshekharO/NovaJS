export interface NovaJSErrorOptions {
  code?: string;
  cause?: Error;
}

/**
 * Base error for all NovaJS errors. Every error carries a stable `code`
 * so callers can handle specific failure modes programmatically.
 */
export class NovaJSError extends Error {
  readonly code: string;
  readonly cause?: Error;

  constructor(message: string, options: NovaJSErrorOptions = {}) {
    super(message);
    this.name = "NovaJSError";
    this.code = options.code ?? "nova_js_error";
    this.cause = options.cause;
    // Restore prototype chain (broken by transpilation in some targets)
    Object.setPrototypeOf(this, NovaJSError.prototype);
  }
}

/**
 * Thrown when the engine is used incorrectly (bad arguments, missing
 * dependencies, invalid state transitions).
 */
export class NovaJSEngineError extends NovaJSError {
  constructor(message: string, options: NovaJSErrorOptions = {}) {
    super(message, { code: "nova_engine_error", ...options });
    this.name = "NovaJSEngineError";
    Object.setPrototypeOf(this, NovaJSEngineError.prototype);
  }
}

/**
 * Thrown when a resource is not found (scene, entity, asset, etc.).
 */
export class NovaJSNotFoundError extends NovaJSError {
  constructor(resource: string, options: NovaJSErrorOptions = {}) {
    super(`${resource} not found`, {
      code: "nova_not_found",
      ...options,
    });
    this.name = "NovaJSNotFoundError";
    Object.setPrototypeOf(this, NovaJSNotFoundError.prototype);
  }
}

/**
 * Thrown when an operation is invalid in the current state (e.g.
 * starting a game that is already running).
 */
export class NovaJSInvalidStateError extends NovaJSError {
  constructor(message: string, options: NovaJSErrorOptions = {}) {
    super(message, { code: "nova_invalid_state", ...options });
    this.name = "NovaJSInvalidStateError";
    Object.setPrototypeOf(this, NovaJSInvalidStateError.prototype);
  }
}
