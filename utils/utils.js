export const rand = (mi = 0, ma = Number.MAX_SAFE_INTEGER) => {
  return Math.floor(Math.random() * (ma - mi + 1) + mi);
};

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const randomStringAlphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-";
export const randomString = (t = 21) =>
  randomStringAlphabet.repeat(t).split("").sort(() => Math.random() - 0.5).splice(0, t).join("");

export const noop = () => {
};

export const retryWithBackOff = async function(fn, {
  retries = 5,
  initialDelay = 500,
  factor = 2,
  maxDelay = 10000
} = {}) {
  let attempt = 0;
  let delay = initialDelay;

  while (true) {
    try {
      return await fn();
    } catch (error) {
      attempt++;

      if (attempt > retries) {
        throw error;
      }

      await sleep(delay);
      delay = Math.min(delay * factor, maxDelay);
    }
  }
}
