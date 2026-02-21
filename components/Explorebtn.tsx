'use client'

import Image from "next/image"

const Explorebtn = () => {
  return (
   <button onClick={()=>console.log("onclick")}
   className="mt-7 mx-auto "
   type="button"
   id="explore-btn"
   ><a href="#events">Explore events
   <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24}  height={24}></Image>
   </a></button>
  )
}

export default Explorebtn
