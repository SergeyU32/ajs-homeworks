
import parseCoordinates from './coordinates';

test('разбирает координаты с пробелом', () => {
  expect(parseCoordinates('51.50851, -0.12572')).toEqual({
    latitude: 51.50851,
    longitude: -0.12572,
  });
});

test('разбирает координаты без пробела', () => {
  expect(parseCoordinates('51.50851,-0.12572')).toEqual({
    latitude: 51.50851,
    longitude: -0.12572,
  });
});

test('разбирает координаты в квадратных скобках', () => {
  expect(parseCoordinates('[51.50851, -0.12572]')).toEqual({
    latitude: 51.50851,
    longitude: -0.12572,
  });
});

test('выбрасывает ошибку при неверном формате', () => {
  expect(() => parseCoordinates('51.50851; -0.12572')).toThrow();
});
