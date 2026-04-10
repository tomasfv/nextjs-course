//SC

import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Users | Name of Website",
  description: "A lot of keywords",
  keywords: "users, company, mission, tech, saas",
  twitter: {
    card: "summary_large_image",
    title: "Users | Twitter",
  }
}

export default async function Users(){
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();


  return (
    <div>
      <h1>Users List</h1>
      <ul>
        {users.map((user: {id: number; name: string}) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>
              <h3>{user.name}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <Link 
      href={'/users/friends'}
      style={{color: "green", border:"1px solid", borderRadius: "5px", padding:"5px"}}
      >
        Go to friends page
      </Link>
    </div>
  )
}