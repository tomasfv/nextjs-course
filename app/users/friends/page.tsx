//CC
'use client';

import { useState } from "react";

async function makePostRequest(){
  const res = await fetch(`/api/hello`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({name: "Tomas"})
  });

  const data = await res.json();
  return { data };
}

export default function Friends(){
  const [message, setMessage] = useState("");
  
  const handleClick = async () => {
    const { data } = await makePostRequest();
    setMessage(data.message);

  }
  
  return(
    <div>
    <h1> Hey Friends, {message}</h1>
    <button onClick={handleClick}> Click Here</button>
    </div>
    ) 
}