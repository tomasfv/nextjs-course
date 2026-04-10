//SC
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Users | Name of Website",
  description: "A lot of keywords",
  keywords: "users, company, mission, tech, saas",
  twitter: {
    card: "summary_large_image",
    title: "Users | Twitter",
  }
}

async function fetchUser(id: string){
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if(!res.ok){
    return null;
  }
  const user = await res.json();
  return user;
}

export default async function UserPage({params} : {params: Promise<{ userId: string}>}) {
  const { userId } = await params;
  const user = await fetchUser(userId);

  if(!user){
    notFound(); //open the not-found.tsx page
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <p>
        <strong>Email: </strong>
        {user.email}
      </p>
      <p>
        <strong>Phone: </strong>
        {user.phone}
      </p>
      <p>
        <strong>Website: </strong>
        <a 
        href={`https://${user.website}`} 
        target="_blank"
        rel="noopener noreferrer"
        >
          {user.website}
        </a>
      </p>
      <p>
        <strong>Company: </strong>
        {user.company.name}
      </p>
      <p>
        <strong>Address: </strong>
        {user.address.street}, {user.address.city}
      </p>
    </div>
  )
}