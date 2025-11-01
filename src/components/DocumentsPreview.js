import React, { useRef,useState, useEffect } from "react";

import document_data from "./../assets/invoice-0-4.json";
function DocumentsPreview() {
  const [dom, setDom] = useState(document_data["dom"]);
  const [pageWidth,setPageWidth] = useState(0)
  const [zoom,setZoom] = useState(80)
  const elementRef = useRef(null)
  const [onlyText,setOnlyText] = useState(false)
  const showValue = (value)=>{

    console.log(value)
  }

  const adjustZoom = (event)=>{
    setZoom(event.target.value)
    var originalPageWidth = dom[0].Width
    var newPageWidth =  originalPageWidth*zoom/100
    
  }
  useEffect(() => {

    var pageWidth = dom[0].Width



    if (elementRef.current) {
      // setWidth(elementRef.current.offsetWidth);
      var parentWidth = elementRef.current.offsetWidth
      var zoom_rate = pageWidth/parentWidth
      var newPageWidth = pageWidth/zoom_rate
      console.log(newPageWidth)
      setZoom(zoom_rate)
      setPageWidth(newPageWidth)
    }


  }, []);
  return (

    <div className="container-fluid">






<div className="container-fluid row">

   


<div className="col">
<h1>Hello</h1>
</div>

<div className="col-8 page-container " id='pdf-preview'  ref={elementRef}>

    <div class="border rounded">

    <input type="range" class="form-range  w-100 max-h" id="numberSlider" min="50" max="150" step="1" value={zoom} on onChange={adjustZoom}></input>


    </div>


{dom.map((page, pageIndex) => (
    <div
      key={pageIndex}
      className=""
      style={{
        position: "relative",
        marginBottom: "20px",
        border: "1px solid #ddd",
        display: "block",
        width: pageWidth*zoom/100,
        height:page.Height
      }}
      

      
    >
      <img
        src={`data:image/png;base64,${page.Image}`}
        style={{
          display: "block",
          width: "100%",
        }}
      />

      {page.Boxes.map((box,boxIndex)=>(
        <div 
        key={boxIndex}
        className="hover-label rounded position-absolute  b "
        style={{
          
          boxSizing:'border-box',
          top:box['Top']*zoom/100,
          left:box['Left']*zoom/100,
          width:box['Width']*zoom/100,
          height:box['Height']*zoom/100,
          fontSize:box['Height']*0.9*zoom/100
          
        }}
        
        >
          {onlyText && box.text}
            
          </div>
      ))}
    </div>
  ))}
</div>
 
</div>

    </div>
   
  );
}

export default DocumentsPreview;
