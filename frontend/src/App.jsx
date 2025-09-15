import './App.css'
import image from './assets/Image.mp4'
import video from './assets/Video.mp4'
import audio from './assets/Audio.mp4'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Header/>
    <div class="page">
        <h1>Raw unprocessed memory</h1>
        <h2>Convert images, videos and audio. Get it in bits to gigabytes.</h2>
        <h1>Simple and effective</h1>
        <p id="instructions">
          First select the media you would like to convert.<br></br>
          Next input your data.<br></br> Lastly, get your result.
        </p>
        <div id="media">
          <div id="media-image">
            <p>Image</p>
            <video autoPlay loop muted disablePictureInPicturewidth="100" height="100">
              <source src={image} type="video/mp4"></source>
            </video>
          </div>
          <div id="media-video">
             <p>Video</p>
            <video autoPlay loop muted disablePictureInPicture width="100" height="100">
              <source src={video} type="video/mp4"></source>
            </video>
          </div>
          <div id="media-audio">
            <p>Audio</p>
            <video autoPlay loop muted disablePictureInPicture width="100" height="100">
              <source src={audio} type="video/mp4"></source>
            </video>
          </div>
        </div>
      <h1>Open Source</h1>
      <h2 id="open-source">Modify. Redistribute. Improve.</h2>
      <Footer/>
    </div>
    </>
  )
}

export default App
