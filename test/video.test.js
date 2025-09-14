const image = require('../js/image')
const video = require('../js/video')

test('1920 x 1080 2 minute video equals 1194393600 bits per second', () => {
  pixels = image.getPixels(1920, 1080);
  bits = image.getTotalBits(pixels);
  expect(video.getBitsPerSecond(bits)).toBe(1194393600);
})

test('1920 x 1080 2 minute video equals 143327232000 bits', () => {
  pixels = image.getPixels(1920, 1080);
  bits = image.getTotalBits(pixels);
  bitsPerSecond = video.getBitsPerSecond(bits);
  expect(video.getTotalBits(bitsPerSecond, 2)).toBe(143327232000);
})