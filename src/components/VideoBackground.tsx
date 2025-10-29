export default function VideoBackground() {
  return (
    <>
      <div className="video-bg">
        <video autoPlay loop muted playsInline preload="auto">
          <source src="/bg.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="video-scrim" />
    </>
  )
}


