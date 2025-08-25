class err extends Error {
  constructor() {
    super();
  }

  createError(statusCode,statusText, message) {
    this.message=message;
    this.statusCode = statusCode;
    this.statusText = statusText;
    return this;
  }
}

module.exports = err;