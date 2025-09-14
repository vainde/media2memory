const image = require('../js/image')

test('10 x 10 image equals 100 pixels', () => {
  expect(image.getPixels(10, 10)).toBe(100);
});

test('0 x 1 image results in an error', () => {
  expect(() => {
    image.getPixels(0, 1);
}).toThrow("width must be greater than 0")
});

test('1 x 0 image results in an error', () => {
  expect(() => {
    image.getPixels(1, 0)
  }).toThrow("height must be greater than 0");
});

test('0 x 0 image results in an error', () => {
  expect(() => {
    image.getPixels(0, 0)
  }).toThrow("width must be greater than 0")
});

test('10 x 10 image results in 2400 bits', () => {
  pixels = image.getPixels(10, 10);
  expect(image.getTotalBits(pixels)).toBe(2400)
})

