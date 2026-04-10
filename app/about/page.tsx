//This is a Server Component
//SC are commonly user for api calls, fetching and data handling
//async function 
//Metadata cannot be added to client components. Only Server Components. 

import { Metadata } from "next";
import ButtonComponent from "./button";

export const metadata: Metadata = {
  title: "About Us | Name of Website",
  description: "A lot of keywords",
  keywords: "about, company, mission, tech, saas",
  twitter: {
    card: "summary_large_image",
    title: "About Us | Twitter",
  }
}

export default async function About() {
  
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return (

    <div>
      <h1>
        About Page
      </h1>

      <h4>
        {posts[0].title}
      </h4>

      <ButtonComponent/>
    </div>
  ) 
}