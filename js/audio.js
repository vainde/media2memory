SAMPLE_RATE = 44100;
COMPRESSION_RATE = 10;

// Gets the total number of samples
function getSampleAmount(channels){
  return SAMPLE_RATE * channels;
}

// Gets the total number of bits from an audio
function getTotalBits(samples, minutes){
  return samples * minutes;
}
