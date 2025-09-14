SAMPLE_RATE = 44100;
SAMPLE_BITS = 16; //16 bits

// Gets the total number of samples
function getSampleAmount(channels){
  return SAMPLE_RATE * channels;
}

// Gets the sample per second
function getBitsPerSecond(samples){
  return samples * SAMPLE_BITS;
}

// Get the total bits
function getTotalBits(bitsPerSecond, minutes){
  return bitsPerSecond * (minutes * 60);
}

module.exports = {
  getSampleAmount,
  getBitsPerSecond,
  getTotalBits
}