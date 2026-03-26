"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import { getSessionData } from '@/app/lib/auth'
import apiClient from '@/app/lib/axios'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Bounce, ToastContainer, toast } from 'react-toastify';

const returnBook = () => {
  // first fetch all the issued books of the user 
  const [issuedBooks, setIssuedBooks] = useState<any>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchIssuedBooks = async () => {
      const session = await getSessionData();
      const token = session?.token;
      if (!session || !token) {
        toast.error('please login to Return book', {
          position: "top-right",
          autoClose: 2000,
          pauseOnHover: true,
          hideProgressBar: false,
          theme: "light",
          transition: Bounce,
        })
        return;
      }
      // console.log("sending token",token)
      const res = await apiClient.get('/issuedBooks', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setIssuedBooks(res.data)
      console.log("Issued books fetched successfully", res)
    }
    fetchIssuedBooks();
  }, [])

  const handleReturnBooki = async (book_id: string) => {
    try {
      console.log("book id -", book_id);
      const session = await getSessionData();
      const token = session?.token;
      // console.log("sending token", token)
      const responce = await apiClient.put("/user/return-book", { book_id: book_id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      console.log("book returned successfully", responce)
      toast.success('Book Returned successfully', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        theme: "colored",
        transition: Bounce,
      })
      router.refresh()
    } catch (error) {
      console.log("faild to return book", error)
      toast.error('Error in returning Book', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        theme: "light",
        transition: Bounce,
      })
    }
  }

  return (
    <div>
      <Navbar />
      <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Issued books</h3>
      <div className='m-7'>
        <table className='w-full border-collapse border border-gray-400 text-sm text-center'>
          <thead>
            <tr>
              <th className='px-6 py-3 font-medium border border-gray-300'>Title</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>Author-name</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>Description</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>Issued date</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>actions</th>
            </tr>
          </thead>
          <tbody>
            {issuedBooks?.data?.map((book: any) => (
              <tr key={book.book_id}>
                <td className='px-6 py-3 border border-gray-300'>{book.book?.title}</td>
                <td className='px-6 py-3 border border-gray-300'>{book.book?.authorname}</td>
                <td className='px-6 py-3 border border-gray-300'>{book.book?.description}</td>
                <td className='px-6 py-3 border border-gray-300'>{book.issued_date ? new Date(book.issued_date).toLocaleDateString('en-GB') : 'N/A'}</td>
                <td className='px-6 py-3 border border-gray-300 flex justify-center gap-2.5'>
                  <button onClick={() => handleReturnBooki(book.book_id)} className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-700 transition-colors">
                    return
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <Footer />
      <ToastContainer />
    </div>
  )
}

export default returnBook
