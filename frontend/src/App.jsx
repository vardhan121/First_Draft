import { useState } from "react";
import Camera from "./components/Camera/Camera";
import PromptInput from "./components/PromptInput/PromptInput";
import ARScene from "./components/ARScene/ARScene";


function App(){

const [filterConfig, setFilterConfig] = useState({
	effect: "default",
	message: "No filter generated yet"
});

const [faceBox, setFaceBox] = useState(null);


return(

<div>


<h1>
PromptLens
</h1>


<div style={{ position: "relative", display: "inline-block", width: "700px", maxWidth: "100%" }}>

<Camera onFaceDetected={setFaceBox}/>

<ARScene filterConfig={filterConfig} faceBox={faceBox}/>

</div>


<PromptInput onFilterGenerated={setFilterConfig}/>


</div>

)

}


export default App;