
export default function parseCoordinates(value) {
  const normalized = value
    .trim()
    .replace(/[−–]/g, '-')
    .replace(/^\[|\]$/g, '')
    .trim();

  const match = normalized.match(
    /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/,
  );

  if (!match) {
    throw new Error('Введите координаты в формате: широта, долгота');
  }

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);

  if (
    !Number.isFinite(latitude)
    || !Number.isFinite(longitude)
    || latitude < -90
    || latitude > 90
    || longitude < -180
    || longitude > 180
  ) {
    throw new Error('Координаты находятся вне допустимого диапазона');
  }

  return { latitude, longitude };
}
