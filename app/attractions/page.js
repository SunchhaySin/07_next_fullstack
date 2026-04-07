"use client"
import React, {useEffect, useState} from 'react'
import Link from 'next/link'

export default function page() {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchAttractions() {
      const res = await fetch (`/api/attractions`);
      const data = await res.json();
      console.log(data)
      setAttractions(data);
      setLoading(false);
    }
    fetchAttractions();
  }, [])

  if (loading) return <div><h1>Loading up attractions</h1></div>

  return (
    <div>
      <h1>Attractions</h1>
      <div>
        <Link href='/attractions/new'> Create new Attraction</Link>
      </div>
      <ul>
        {attractions.map((item) =>(
          <li key={item.id}>
              <h2>{item.name}</h2>
              <img src={item.coverimage} height={100}></img>
              <p>{item.detail}</p>
              <a href={`/attractions/${item.id}`}>Read More</a>
              <br/>
              <Link href={`/attractions/${item.id}/edit`}>Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
