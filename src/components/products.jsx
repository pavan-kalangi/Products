// it will return jsx
// component must starts with capital letter
// we need to export component to access in other files
// components must have single parent

import { useEffect, useState } from "react"

function Products() {
    const [data, setdata] = useState([])
    useEffect(() => {
        fetch('https://dummyjson.com/recipes')
            .then(res => res.json())
            .then((response) => {
                console.log(response.recipes)
                setdata(response.recipes)
            });
    }, [])
    return (
        <>
            {data.length > 0 ? (
        <>
          {data.map((e,index) => (
            <img key={index} style={{ width: "250px" }} src={e.image} />
          ))}
        </>
      ) : ("loading....")}
        </>)

}
export default Products