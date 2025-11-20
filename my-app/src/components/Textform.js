import React , {useState ,useRef} from 'react'



export default function Textform(props) {
const handleUpclick=()=>{
    //console.log("Uppercase was cliked"+text)
    let newText=text.toUpperCase();
    setText(newText)
    props.showalert("Converted into uppercase ","success");
   
} 
const handleLowclick=()=>{
    let lowtext=text.toLowerCase();
    setText(lowtext)
    props.showalert("Convertd into lower case ","success");
}
const removetext=()=>{
  setText("");
  props.showalert("Text has been removed","success");
}

const handleOnchange=(event)=>{
   
    setText(event.target.value);
    
}
const textRef= useRef();
const copytext=()=>{
   textRef.current.select();
    navigator.clipboard.writeText(textRef.current.value);
    props.showalert("Copied to Clipboard","success");
}

    const [text , setText ]=useState('Enter your text here');
    
  return (
    <div>
    <div className="container"style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>{props.heading}</h1>
        <div className="mb-3">
  <label for="mybox" class="form-label">{props.title}</label>
  <textarea ref={textRef}  className="form-control" value={text} onChange={handleOnchange} style={{backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'#042743'}}id="mybox" rows="10"></textarea>
</div>
  <button className="btn btn-primary mx-3" onClick={handleUpclick}>Convert to upper case</button>
   <button className="btn btn-primary mx-3" onClick={handleLowclick}>Convert to lower case</button>
    <button className="btn btn-primary mx-3" onClick={removetext}>Clear Text</button>
    <button className="btn btn-primary mx-3" onClick={copytext}>Copy Text</button>
    </div>
    <div className="container my-5"style={{color:props.mode==='dark'?'white':'#042743'}}>
      
       <h2>Your Text Summary</h2>
      <p><b>{text.split(" ").length} words and {text.length} characters</b></p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h3>Preview</h3>
      <p>{text.length>0?text:"Enter Something in above text box for preview"}</p>
      </div>
      </div>
  )
}
