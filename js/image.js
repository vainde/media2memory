const COLOR_BITS = 24;
const MIN_COMPRESSION_SIZE = 10;
const MAX_COMPRESSION_SIZE = 20;

// Gets the number of pixels from an image
function getPixels(width, height){
  return width * height;
}

// Gets the total number of bits from an image
function getTotalBits(pixels){
  return pixels * COLOR_BITS;
}
