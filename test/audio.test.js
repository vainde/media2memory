const audio = require('../js/audio')

const MONO_CHANNELS = 1;
const STEREO_CHANNELS = 2;

test('mono channel has 44100 samples', () => {
monoChannelAmount = MONO_CHANNELS;
expect(audio.getSampleAmount(monoChannelAmount)).toBe(44100)
})

test('stereo channel has 88200 samples', () => {
  stereoChannelAmount = STEREO_CHANNELS;
  expect(audio.getSampleAmount(stereoChannelAmount)).toBe(88200)
})

test('bits per second for mono audio equals 705600', () => {
  samples = audio.getSampleAmount(1);
  expect(audio.getBitsPerSecond(samples)).toBe(705600)
})

test('bits per second for stereo audio equals 1411200', () => {
  samples = audio.getSampleAmount(2);
  expect(audio.getBitsPerSecond(samples)).toBe(1411200)
})

test('2 minute MP3 audio equals 169344000 bits', () => {
  samples = audio.getSampleAmount(2);
  bitsPerSecond = audio.getBitsPerSecond(samples);
  expect(audio.getTotalBits(bitsPerSecond, 2)).toBe(169344000)
})