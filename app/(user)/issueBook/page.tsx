"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import SearchBar from '@/app/components/Searchbar'
import { getSessionData } from '@/app/lib/auth'
import apiClient from '@/app/lib/axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation';
import { Bounce, ToastContainer, toast } from 'react-toastify';
import Pagination from '@/app/components/pagination'

const issueBook = () => {

  const [error, seterror] = useState();
  const [booksData, setbooksdata] = useState<any>([])
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || "";
  const currentPage = Number(searchParams.get('page')) || 1;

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
          params: { search: searchQuery, page: currentPage, },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setbooksdata(res.data);
        console.log("Books fetched successfully", res);
        // window.location.reload()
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
  }, [searchQuery, currentPage])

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
      // window.location.reload();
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
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-200">
      <Navbar />
      <div className="max-w-8xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">List of Books</h1>
        <SearchBar />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-6">
          {booksData?.data?.map((book: any) => (
            <div
              key={book.id}
              className="group relative bg-white rounded-2xl border border-gray-100 p-5 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
            >
              <div className="flex gap-4 mb-4">
                {book.image && (
                  <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-lg shadow-md">
                    <Image
                      src={book.image}
                      alt={book.title}
                      fill
                      className="object-cover transition-transform duration-500 "
                    />
                  </div>
                )}
                <div className="flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 italic">by {book.authorname}</p>
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-6 grow">
                {book.description}
              </p>

              <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[11px] uppercase font-semibold text-gray-400 tracking-tight">Stock</span>
                  <span className={`text-sm font-bold ${book.quantity > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {book.quantity > 0 ? `${book.quantity} Available` : 'Out of Stock'}
                  </span>
                </div>

                <button
                  onClick={() => handleIssueBook(book.id)}
                  disabled={book.quantity === 0}
                  className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-xl overflow-hidden transition-all hover:bg-indigo-600 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Issue Book
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
      <Pagination totalPages={booksData?.pagination?.totalPages || 1}/>
      <Footer />
      <ToastContainer />
    </div>

  )
}

export default issueBook
