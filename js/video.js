COMMON_FPS = 24;

// Gets the number of bits per second
function getBitsPerSecond(bits){
  return bits * COMMON_FPS;
}

// Gets the total number of bits the video has
function getTotalBits(bitsPerSecond, minutes){
  return bitsPerSecond * (minutes * 60);
}

module.exports = {
  getBitsPerSecond,
  getTotalBits
}
