"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import SearchBar from '@/app/components/Searchbar'
import { getSessionData } from '@/app/lib/auth'
import apiClient from '@/app/lib/axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation';
import { Bounce, ToastContainer, toast } from 'react-toastify';

const issueBook = () => {

  const[error, seterror] = useState();
  const [booksData, setbooksdata] = useState<any>([])
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || "";
  useEffect(() => {
    const fetchedData = async () => {
      try {
        const session = await getSessionData();
        const token = session?.token;
        if (!session || !token) {
          toast.error('please login to issue new book', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            theme: "light",
            transition: Bounce,
          })
          return;
        }
        const res = await apiClient.get('/admin/get-books', {
          params: { search: searchQuery },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setbooksdata(res.data);
        console.log("Books fetched successfully", res)
        // setLoading(false);
      } catch (error) {
        console.log("failed to fetch Books", error)
        toast.error('failed to fetch Books', {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          theme: "light",
          transition: Bounce,
        })
      }
    }
    fetchedData();
  }, [searchQuery])

  const handleIssueBook = async (book_id: string) => {
    try {
      console.log(book_id);
      const session = await getSessionData();
      const token = session?.token;
      const res = await apiClient.post('/user/issuedbooks', { book_id: book_id }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      console.log("books issued successfully", res)
      toast.success('books issued successfully', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        theme: "colored",
        transition: Bounce,
      })
    } catch (error: any) {
      console.log("faild to issue book", error)
      const errorMessage = error.response?.data?.message || error.message || 'An unexpected error occurred';
      seterror(errorMessage);
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        theme: "light",
        transition: Bounce,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-500">
      <Navbar />
      <div className="max-w-8xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">List of Books</h1>
        <SearchBar />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-1.5">
          {booksData?.data?.map((book: any) => (
            <div key={book.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                {book.image && (<Image src={book.image} alt='bookimage' height={55} width={55} className="rounded-md mb-4" />)}
                <h3 className="text-xl font-semibold text-gray-900 leading-tight">{book.title}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-3">{book.authorname}</p>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">{book.description}</p>
              </div>

              <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-sm text-gray-500">Qty: {book.quantity}</span>
                <button
                  onClick={() => handleIssueBook(book.id)}
                  className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  Issue Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
      <ToastContainer />
    </div>

  )
}

export default issueBook
