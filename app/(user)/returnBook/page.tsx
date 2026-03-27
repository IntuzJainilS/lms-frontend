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
      // console.log("book id -", book_id);
      const session = await getSessionData();
      const token = session?.token;
      // console.log("sending token", token)
      const responce = await apiClient.put("/user/return-book", { book_id: book_id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      setIssuedBooks((prev: any) => ({
        ...prev,
        data: prev.data.filter((book: any) => book.book_id !== book_id)
      }));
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
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-100 flex flex-col">
      <Navbar />

      <main className="grow container mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">
            Issued Books
          </h3>
          <p className="text-slate-500 mt-2">Manage your current readings and return dates</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl overflow-hidden border border-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-700 uppercase text-xs tracking-wider">Book Details</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 uppercase text-xs tracking-wider">Description</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 uppercase text-xs tracking-wider text-center">Issued Date</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 uppercase text-xs tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {issuedBooks?.data?.map((book: any) => (
                  <tr key={book.book_id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-800 text-base">{book.book?.title}</div>
                      <div className="text-sm text-blue-600 font-medium">{book.book?.authorname}</div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-slate-600 text-sm line-clamp-2 max-w-xs">
                        {book.book?.description}
                      </p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {book.issued_date ? new Date(book.issued_date).toLocaleDateString('en-GB') : 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button
                        onClick={() => handleReturnBooki(book.book_id)}
                        className="inline-flex items-center px-5 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                      >
                        Return Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {issuedBooks?.data?.length === 0 && (
              <div className="py-20 text-center text-slate-400">
                No books currently issued.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <ToastContainer />
    </div>
  );

}

export default returnBook
