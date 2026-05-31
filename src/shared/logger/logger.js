class Logger {

  info(message, data = {}) {
    console.log(
      JSON.stringify({
        level: "INFO",
        timestamp: new Date().toISOString(),
        message,
        ...data
      })
    );
  }

  error(message, data = {}) {
    console.error(
      JSON.stringify({
        level: "ERROR",
        timestamp: new Date().toISOString(),
        message,
        ...data
      })
    );
  }

}

module.exports = new Logger();