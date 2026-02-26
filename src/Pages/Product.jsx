import React from 'react'
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Tooltip,
  IconButton,
} from "@material-tailwind/react";
export function BookingCard() {
  function handleDelete(id) {
    fetch(`https://6918856721a96359487053c4.mockapi.io/products/${id}`, {
      method: "Delete",
    })
    alert("product deleted")

  }
  let [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://6918856721a96359487053c4.mockapi.io/products")
      .then((res) => res.json())
      .then((res) => {
        setProducts(res);
      });
  }, []);
  return (
    <div className="grid grid-cols-2 gap-10 p-10 dark:bg-brown-900 dark:text-white ">
      {products.map((product) => (
        <Card
          key={product.id}
          className="w-100">
          <CardHeader className="h-60">
            <img src={product.img} />
          </CardHeader>
          <CardBody className="text-center">
            <Typography variant="h4" color="blue-gray" className="mb-2">

            </Typography>
            <Typography color="blue-gray" className="font-medium" textGradient>
              <h1>{product.title}</h1>
            </Typography>
          </CardBody>
          <CardFooter className="flex justify-center gap-7 pt-2">
            <Tooltip content="Like">
              <Typography>
                <h1>{product.price}</h1>
              </Typography>
            </Tooltip>
            <Tooltip content="Follow">
              <Typography>
                <h1>{product.desc}</h1>
                <i className="fab fa-twitter" />
              </Typography>
            </Tooltip>
            <Tooltip content="Follow">
              <Typography
                as="a"
                href="#instagram"
                variant="lead"
                color="purple"
                textGradient
              >
                <i className="fab fa-instagram" />
              </Typography>
            </Tooltip>
            <div className='flex flex-col-2 gap-2'>
              <Link to={`more/${product.id}`}>
                <Button
                  ripple={false}
                  fullWidth={true}
                  className=''>
                  More info
                </Button>
              </Link>
              <Link to={`create`}>
                <Button
                  ripple={false}
                  fullWidth={true}
                  className='pb-1 hb-1'>
                  Create
                </Button></Link>
              <Button
                onClick={() => handleDelete(product.id)}
                ripple={false}
                fullWidth={true}
                className='pb-1 flex items-x'>
                Delete
              </Button>

              <Link to={`update/${product.id}`}>
              <Button
                ripple={false}
                fullWidth={true}
                className=''>
                Update
              </Button></Link>
            </div>
            

          </CardFooter>
        </Card>

      ))}
    </div>
  );
}
export default BookingCard;