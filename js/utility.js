const BYTES_VALUE = 8;
const CONVERT_VALUE = 1024;

// Converts bits to bytes
export function getBytes(bits){
  return getBits(bits) / BYTES_VALUE;
}

// Converts bytes to kilobytes
export function getKilobytes(bits){
  return getBytes(bits) / CONVERT_VALUE;
}

// Converts kilobytes to megabytes
export function getMegabytes(bits){
  return getKilobytes(bits) / CONVERT_VALUE;
}

// Converts megabytes to gigabytes
export function getGigabytes(bits){
  return getMegabytes(bits) / CONVERT_VALUE;
}

