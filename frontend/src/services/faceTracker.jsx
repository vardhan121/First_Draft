import {
    FaceLandmarker,
    FilesetResolver
} from "@mediapipe/tasks-vision";

let faceLandmarker;

export async function createFaceLandmarker() {

    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    faceLandmarker = await FaceLandmarker.createFromOptions(vision, {

        baseOptions: {
            modelAssetPath: "/models/face_landmarker.task"
        },

        runningMode: "VIDEO",

        numFaces: 1

    });

    return faceLandmarker;
}