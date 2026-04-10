//This is a Client Component
//CC are commonly used for interactive UI, hooks, events, etc.
//Metadata cannot be added to client components. Only Server Components. 
'use client'

export default function Contact(){
  return (
    <>
    <div>
      Contact Page
    </div>
    <div>
      <button 
      onClick={() => alert("hello")}
      style={{border: "solid 1px", padding: "5px", borderRadius: "5px"}}
      > 
      Click Me
      </button>
    </div>    
    </>

  ) 
}