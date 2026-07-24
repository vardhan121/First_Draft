import { useEffect, useRef } from "react";
import { createFaceLandmarker } from "../../services/faceTracker";

export default function Camera({ onFaceDetected }) {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {

        let faceLandmarker;
        let animationFrameId;

        async function start() {

            const stream = await navigator.mediaDevices.getUserMedia({

                video: true

            });

            videoRef.current.srcObject = stream;

            await videoRef.current.play();

            faceLandmarker = await createFaceLandmarker();

            detect(faceLandmarker);
        }

        async function detect(faceLandmarker) {

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");

            function predict() {

                canvas.width = videoRef.current.clientWidth;
                canvas.height = videoRef.current.clientHeight;

                ctx.clearRect(0,0,canvas.width,canvas.height);

                const results = faceLandmarker.detectForVideo(
                    videoRef.current,
                    performance.now()
                );

                if(results.faceLandmarks.length>0){

                    const landmarks = results.faceLandmarks[0];
                    const xs = landmarks.map(point => point.x);
                    const ys = landmarks.map(point => point.y);
                    const minX = Math.min(...xs);
                    const maxX = Math.max(...xs);
                    const minY = Math.min(...ys);
                    const maxY = Math.max(...ys);

                    const x = minX * canvas.width;
                    const y = minY * canvas.height;
                    const width = (maxX - minX) * canvas.width;
                    const height = (maxY - minY) * canvas.height;

                    if(onFaceDetected){
                        onFaceDetected({
                            x,
                            y,
                            width,
                            height,
                            centerX: x + width / 2,
                            centerY: y + height / 2,
                            landmarks
                        });
                    }

                } else if(onFaceDetected){
                    onFaceDetected(null);
                }

                animationFrameId = requestAnimationFrame(predict);

            }

            predict();

        }

        start();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };

    },[onFaceDetected]);

    return(

        <div 
style={{
    position:"relative",
    width:"700px",
    maxWidth:"100%"
}}>

            <video

            ref={videoRef}

            autoPlay

            muted

            playsInline

            style={{
    width:"700px",
    maxWidth:"100%",
    display:"block"
}}

            />

            <canvas
ref={canvasRef}
style={{
    position:"absolute",
    top:0,
    left:0,
    width:"100%",
    height:"100%"
}}
/>

        </div>

    )

}