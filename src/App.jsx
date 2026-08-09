import { useRef, useEffect, useState } from "react";
const App = () => {
  const AccessCamera = useRef();
  const Canvas = useRef();
  const [Brightness, setBrightness] = useState(100);
  const [Saturation, setSaturation] = useState(100);
  const [Contrast, setContrast] = useState(100);
  const [Photo, setPhoto] = useState(null);

  useEffect(() => {
    const StartCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      AccessCamera.current.srcObject = stream;
    };

    StartCamera();
  }, []);

  const CameraPhotos = () => {
    const video = AccessCamera.current;
    const CanvasRe = Canvas.current;

    const ctx = CanvasRe.getContext("2d");

    ctx.drawImage(video, 0, 0, CanvasRe.width, CanvasRe.height);


    const image = CanvasRe.toDataURL("image/png");
    
    setPhoto(image)

    console.log(video.width)
    console.log(video.height)
  };

  return (
    <>
      <div className="h-screen w-full flex flex-col sm:flex-row justify-around items-center p-10">
        <div className="flex justify-center items-center flex-col h-screen w-[50%]">
          <h1 className=" text-4xl sm:text-8xl font-bold">CAMERA</h1>
          <video
            ref={AccessCamera}
            // className=" h-70 sm:h-[70%]"
            autoPlay
            playsInline

            width={650}

            style={{
              filter: `brightness(${Brightness}%) saturate(${Saturation}%) contrast(${Contrast}%)`,
            }}
          ></video>
          <div className="mt-5">
            <button
              className="p-3 bg-violet-400  rounded-2xl"
              onClick={CameraPhotos}
            >
              CLICK PHOTO
            </button>
          </div>
          <div className=" sm:flex gap-[4vw] p-15">
            <div className="">
              <h1>Brightness</h1>
              <div className="flex">
                <input
                  type="range"
                  name=""
                  id=""
                  className=" accent-amber-500"
                  min={0}
                  max={200}
                  onChange={(e) => setBrightness(e.target.value)}
                />
                <h3>{Brightness}%</h3>
              </div>
            </div>
            <div>
              <h1>Saturation</h1>
              <div className="flex">
                <input
                  type="range"
                  name=""
                  id=""
                  min={0}
                  max={200}
                  onChange={(e) => setSaturation(e.target.value)}
                />
                <h3>{Saturation}%</h3>
              </div>
            </div>
            <div>
              <h1>Contrast</h1>
              <div className="flex">
                <input
                  type="range"
                  name=""
                  id=""
                  min={0}
                  max={200}
                  onChange={(e) => setContrast(e.target.value)}
                />
                <h3>{Contrast}%</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center flex-col h-screen w-[50%]">
          <canvas id="Canvas" ref={Canvas} width={400} height={250}></canvas>
        </div>
      </div>
    </>
  );
};

export default App;
