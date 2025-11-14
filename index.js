function isPrime(num) {
  if (!Number.isInteger(num)) return false;
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

module.exports = { isPrime };

function evenOdd(num) {
  return num % 2 === 0;
}

module.exports = { isPrime, evenOdd };
