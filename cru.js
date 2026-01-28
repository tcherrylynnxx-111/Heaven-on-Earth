

// const UPDATE = ({ x, y }) => {
// 	const xNorm = (x / window.innerWidth - 0.5) * 2;
// 	const yNorm = (y / window.innerHeight - 0.5) * 2;

// 	document.documentElement.style.setProperty("--x", xNorm);
// 	document.documentElement.style.setProperty("--y", yNorm);
// };

// window.addEventListener("mousemove", UPDATE);

// const handleOrientation = ({ beta, gamma }) => {
// 	const isLandscape = window.matchMedia("(orientation: landscape)").matches;
// 	const xVal = Math.max(
// 		-1,
// 		Math.min(1, isLandscape ? (beta || 0) / 45 : (gamma || 0) / 45)
// 	);
// 	const yVal = Math.max(
// 		-1,
// 		Math.min(1, isLandscape ? Math.abs(gamma || 0) / 45 : (beta || 0) / 45)
// 	);

// 	document.documentElement.style.setProperty("--x", xVal);
// 	document.documentElement.style.setProperty("--y", yVal);
// };

// const START = () => {
// 	if (DeviceOrientationEvent?.requestPermission) {
// 		DeviceOrientationEvent.requestPermission().then((result) => {
// 			if (result === "granted") {
// 				window.addEventListener("deviceorientation", handleOrientation);
// 			}
// 		});
// 	} else {
// 		window.addEventListener("deviceorientation", handleOrientation);
// 	}
// };

// document.body.addEventListener("click", START, { once: true });


















window.addEventListener("mousemove", e => {
    setXY(
      (e.x / innerWidth - 0.5) * 2,
      (e.y / innerHeight - 0.5) * 2
    );
  });
  
  // Device tilt → parallax
  function handleTilt(e) {
    const landscape = matchMedia("(orientation: landscape)").matches;
    const x = landscape ? (e.beta || 0) / 45 : (e.gamma || 0) / 45;
    const y = landscape ? Math.abs(e.gamma || 0) / 45 : (e.beta || 0) / 45;
  
    setXY(
      Math.max(-1, Math.min(1, x)),
      Math.max(-1, Math.min(1, y))
    );
  }
  
  // Start orientation permissions (iOS)
  function start() {
    if (DeviceOrientationEvent?.requestPermission) {
      DeviceOrientationEvent.requestPermission().then(r => {
        if (r === "granted") window.addEventListener("deviceorientation", handleTilt);
      });
    } else {
      window.addEventListener("deviceorientation", handleTilt);
    }
  }
  
  document.body.addEventListener("click", start, { once: true });





































