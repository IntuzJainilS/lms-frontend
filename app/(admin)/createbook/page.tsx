"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import apiClient from '@/app/lib/axios'
import { getSessionData } from '@/app/lib/auth'
import React, { useEffect, useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import { useRouter, redirect } from 'next/navigation';
import axios from 'axios'
import { Bounce, ToastContainer, toast } from 'react-toastify';
import { checkAdmin } from '@/app/lib/CheckIsadmin'

interface booktypes {
    title: string;
    authorname: string;
    description: string;
    image: FileList;
    quantity: number;
}

const createBook = () => {

    const router = useRouter();

    // const checkAdmin = async () => {
    //     const hascookie = await getSessionData();
    //     console.log("cookies", hascookie)
    //     if (!hascookie) {
    //         console.log("unauthoeized")
    //         router.push("/");
    //         return;
    //     } else {
    //         console.log(hascookie)
    //         const usertype = hascookie.role;
    //         console.log("usertype", usertype);

    //         if (usertype !== "Admin") {
    //             router.push("/");
    //             console.log("only admin can access this page");
    //         }
    //     }
    // }
    useEffect(() => {
        checkAdmin(router);
    }, [])

    const [loading, setLoading] = useState(false);
    const { register, handleSubmit, reset } = useForm<booktypes>()
    const onsubmit: SubmitHandler<booktypes> = async (data) => {
        try {
            const formData = new FormData();

            // Append text fields
            formData.append("title", data.title);
            formData.append("authorname", data.authorname);
            formData.append("description", data.description);
            formData.append("quantity", data.quantity.toString());
            setLoading(true);

            // Append the file 
            console.log(data.image)
            if (data.image && data.image[0]) {
                formData.append("image", data.image[0]);
            }

            const session = await getSessionData();
            const token = session?.token;
            const res = await axios.post(`${process.env.NEXT_PUBLIC_backend_base_url}/admin/create-books`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`,
                },
            })
            setLoading(false);
            console.log('Book created successfully', res)
            reset();
            toast.success('Book created successfully', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                theme: "light",
                transition: Bounce,
            })

            router.push('/getBooks')
        } catch (error) {
            console.log("Book creation failed", error)
            toast.error('Error in creating Book', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                theme: "light",
                transition: Bounce,
            })
        }
    }
    if (loading) return <p>Loading... Book is creating...</p>;
    return (
        <div className='bg-radial from-pink-200 from-40% to-fuchsia-400'>
            <Navbar />
            <div className='flex justify-center'>
                <h1 className='mt-5 font-bold text-2xl'>Add Book</h1>
            </div>
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
                <form onSubmit={handleSubmit(onsubmit)} className="flex flex-col gap-4">

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-gray-700">Title</label>
                        <input
                            {...register("title")}
                            className="px-3 py-2 border border-gray-300 rounded-lg  transition"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-gray-700">Author Name</label>
                        <input
                            {...register("authorname")}
                            className="px-3 py-2 border border-gray-300 rounded-lg  transition"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-gray-700">Description</label>
                        <textarea
                            {...register("description")}
                            className="px-3 py-2 border border-gray-300 rounded-lg  transition h-24"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-gray-700">Image</label>
                        <input
                            type='file'
                            {...register("image")}
                            accept="image/*"
                            className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-semibold text-gray-700">Quantity</label>
                        <input
                            type="number"
                            {...register("quantity")}
                            className="px-3 py-2 border border-gray-300 rounded-lg transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-pink-300 text-white py-2 px-4 rounded-lg font-bold hover:bg-pink-500 active:scale-[0.98] transition-all"
                    >
                        Add Book
                    </button>
                </form>
            </div>

            <Footer />
            <ToastContainer />
        </div>
    )
}

export default createBook
