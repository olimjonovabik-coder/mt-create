    import {
    Card,
    Input,
    Button,
    Typography,
} from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export function Update() {
    let nav = useNavigate()


    let [img, setImg] = useState('')
    let [title, setTitle] = useState('')
    let [price, setPrice] = useState('')
    let [desc, setDesc] = useState('')
    let [product, setProduct] = useState({})

    useEffect(() => {
        fetch(`https://6918856721a96359487053c4.mockapi.io/products/${id}`)
            .then((res) => res.json())
            .then((res) => setProduct(res))
    }, [id]);


    function HandleUpdate(e) {
        e.preventDefault();
        fetch(`https://6918856721a96359487053c4.mockapi.io/products/${id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ img, title, price, desc })

        });
        alert("product updated")
        nav("/");

    };
    return (
        <div className="grid pt-10 justify-center">
            <Card color="transparent" shadow={false}>
                <Typography variant="h4" color="blue-gray">
                    Sign Up
                </Typography>
                <form onSubmit={HandleUpdate} className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
                    <div className="mb-1 flex flex-col gap-6">
                        <Typography variant="h6" color="blue-gray" className="-mb-3">
                            update img
                        </Typography>
                            <Input
                                defaultValue={product.img}
                                onChange={(e) => setImg(e.target.value)}
                                size="lg"
                                className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
                                labelProps={{
                                    className: "before:content-none after:content-none",
                                }}
                            />
                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                Update title
                            </Typography>
                            <Input
                                defaultValue={product.title}
                                size="lg"
                                onChange={(e) => setTitle(e.target.value)}
                                className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
                                labelProps={{
                                    className: "before:content-none after:content-none",
                                }}
                            />
                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                Update price
                            </Typography>
                            <Input
                                defaultValue={product.price}
                                size="lg"
                                onChange={(e) => setPrice(e.target.value)}
                                className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
                                labelProps={{
                                    className: "before:content-none after:content-none",
                                }}
                            />
                            <Typography variant="h6" color="blue-gray" className="-mb-3">
                                Update desc
                            </Typography>
                            <Input
                                defaultValue={product.desc}
                                size="lg"
                                onChange={(e) => setDesc(e.target.value)}
                                className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
                                labelProps={{
                                    className: "before:content-none after:content-none",
                                }}
                            />
                    </div>
                    <Button type="submit" className="mt-6" fullWidth>
                        update
                    </Button>
                    <button>Delete</button>
                </form>
            </Card>
        </div>
    );
}


