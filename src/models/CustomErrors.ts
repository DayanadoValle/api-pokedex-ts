export class APIError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "APIError";
    // Corrige o protótipo para o 'instanceof' funcionar no TypeScript/ES6
    Object.setPrototypeOf(this, APIError.prototype);

  }
}

export class LocalBoxError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LocalBoxError";
    // Corrige o protótipo para o 'instanceof' funcionar no TypeScript/ES6
    Object.setPrototypeOf(this, LocalBoxError.prototype);
  }
}
