import { useState } from "react";

export default function PromptInput() {

    const [prompt,setPrompt]=useState("");

    return(

        <div>

            <input

            value={prompt}
            onChange={(e)=>setPrompt(e.target.value)}
            placeholder="Describe your filter..."

            />

            <button>

                Generate

            </button>

        </div>

    )

}