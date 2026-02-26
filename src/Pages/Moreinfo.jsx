import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";

const Moreinfo = () => {
    let [product,setProduct ] = useState({})
    let {id} = useParams()
    useEffect(() => {
        fetch(`https://6918856721a96359487053c4.mockapi.io/products/${id}`)
        .then((res) => res.json())
        .then((res) => setProduct((res))
        );
    }, [id])
  return (
    <div className='flex justify-center'>
       <Card className="mt-6 w-50">
      <CardHeader color="blue-gray" className="relative h-56">
        <img
         className='w-auto, h-auto'
          src={product.img}
          alt="card-image"
        />
      </CardHeader>
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          <h1>{product.title}</h1>
        </Typography>
        <Typography>
          <h1>{product.price}</h1>
        </Typography>
      </CardBody>
      <CardFooter className="pt-0">
        <h1>{product.desc}</h1>
      </CardFooter>
    </Card>
    </div>
  )
}

export default Moreinfo
