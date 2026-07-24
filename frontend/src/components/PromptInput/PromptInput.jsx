import {useState} from "react";
import axios from "axios";


export default function PromptInput({ onFilterGenerated }){


const [prompt,setPrompt]=useState("");

const [result,setResult]=useState(null);



async function generate(){

if(!prompt.trim()) return;

const response =
await axios.post(
"http://127.0.0.1:8000/generate",
{
prompt:prompt
}
);

const data = response.data;

setResult(data);

if(onFilterGenerated){
	onFilterGenerated(data);
}


}




return(

<div>


<input

value={prompt}

onChange={
(e)=>setPrompt(e.target.value)
}

placeholder="Describe your filter"

/>


<button onClick={generate}>

Generate

</button>



{
result &&

<pre>

{JSON.stringify(
result,
null,
2
)}

</pre>

}



</div>

)

}