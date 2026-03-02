const { nodeEnv } = require('../config/env');

const COLORS = {
  Reset: '\x1b[0m',
  Bright: '\x1b[1m',
  FgGreen: '\x1b[32m',
  FgYellow: '\x1b[33m',
  FgRed: '\x1b[31m'
};

function colorize(msg, color) {
  if (nodeEnv === 'development') {
    return `${COLORS.Bright}${COLORS[color] || ''}${msg}${COLORS.Reset}`;
  }
  return msg;
}

const logger = {
  info: (...args) => {
    console.log(colorize('[INFO]', 'FgGreen'), ...args);
  },
  warn: (...args) => {
    console.warn(colorize('[WARN]', 'FgYellow'), ...args);
  },
  error: (...args) => {
    console.error(colorize('[ERROR]', 'FgRed'), ...args);
  }
};

module.exports = logger;
