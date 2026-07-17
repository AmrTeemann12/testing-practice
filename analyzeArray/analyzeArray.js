export function analyzeArray(arr) {
  if(arr.length === 0 || !arr) return {
    average: null,
    min: null,
    max: null,
    length: arr.length
  };

  const length = arr.length;
  const sorted = [...arr].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[length - 1];
  const average = arr.reduce((sum, num) => sum + num, 0) / length

  return {
    average,
    min,
    max,
    length,
  }
}