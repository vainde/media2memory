const assert = require('assert')

const COLOR_BITS = 24;

// Gets the number of pixels from an image
function getPixels(width, height){
  assert(width > 0, "width must be greater than 0");
  assert(height > 0, "height must be greater than 0");
  return width * height;
}

// Gets the total number of bits from an image
function getTotalBits(pixels){
  assert(pixels > 0, "pixels must be greater than 0")
  return pixels * COLOR_BITS;
}

module.exports = {
  getPixels, 
  getTotalBits
}
