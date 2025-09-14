COMMON_FPS = 24;
MIN_COMPRESSION_RATE = 100;
MAX_COMPRESSION_RATE = 200;

// uses the image getTotalBits function

// Gets the number of bits per second
function getBitsPerSecond(bits){
  return bits * COMMON_FPS;
}

// Gets the total number of bits the video has
function getTotalBits(bitsPerSecond, minutes){
  return bitsPerSecond * minutes;
}


