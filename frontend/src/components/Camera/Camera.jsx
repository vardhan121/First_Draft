import { useEffect, useRef } from "react";
import { createFaceLandmarker } from "../../services/faceTracker";

export default function Camera() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {

        let faceLandmarker;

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

                    ctx.fillStyle="red";

                    landmarks.forEach(point=>{

                        ctx.beginPath();

                        ctx.arc(
                            point.x*canvas.width,
                            point.y*canvas.height,
                            2,
                            0,
                            Math.PI*2
                        );

                        ctx.fill();

                    });

                }

                requestAnimationFrame(predict);

            }

            predict();

        }

        start();

    },[]);

    return(

        <div 
style={{
    position:"relative",
    width:"700px"
}}>

            <video

            ref={videoRef}

            autoPlay

            muted

            playsInline

            style={{
    width:"700px",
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