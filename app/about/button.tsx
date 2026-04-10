//CC
'use client'

export default function ButtonComponent(){
  return(
    <button 
    onClick={() => alert("Button Clicked!")}
    style={{border: "1px solid", padding: "5px", borderRadius: "5px"}}  
    >
        Button Component
    </button>
  )
}