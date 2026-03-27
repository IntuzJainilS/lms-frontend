"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import apiClient from '@/app/lib/axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getSessionData } from '@/app/lib/auth'
import UpdateBookModal from '@/app/components/UpdateBookModel'
import { Bounce, ToastContainer, toast } from 'react-toastify';
import SearchBar from '@/app/components/Searchbar'
import Pagination from '@/app/components/pagination'
import SortingAndFiltering from '@/app/components/SortingAndFiltering'
import { checkAdmin } from '@/app/lib/CheckIsadmin'

const getBooks = () => {

  const router = useRouter();

  // const checkAdmin = async () => {
  //   const hascookie = await getSessionData();
  //   console.log("cookies", hascookie)
  //   if (!hascookie) {
  //     console.log("unauthoeized")
  //     router.push("/");
  //     return;
  //   } else {
  //     console.log(hascookie)
  //     const usertype = hascookie.role;
  //     console.log("usertype", usertype);

  //     if (usertype !== "Admin") {
  //       router.push("/");
  //       console.log("only admin can access this page");
  //     }
  //   }
  // }
  useEffect(() => {
    checkAdmin(router);
  }, [])

  const [booksData, setbooksdata] = useState<any>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedBook, setSelectedBook] = useState<any>(null)

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || "";
  const currentPage = Number(searchParams.get('page')) || 1;
  const sort_by = searchParams.get('sort_by') || 'createdAt';
  const order = searchParams.get('order') || 'DESC';

  const sortOptions = [
    { label: "Title", value: "title" },
    { label: "Author Name", value: "authorname" },
    { label: "Quantity", value: "quantity" },
    { label: "Date Created", value: "createdAt" },
  ];

  const handleUpdateClick = (book: any) => {
    setSelectedBook(book)
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedBook(null)
  }

  const handleUpdateSuccess = () => {
    fetchBooks()
  }

  const fetchBooks = async () => {
    try {
      const session = await getSessionData();
      const token = session?.token;
      const res = await apiClient.get('/admin/get-books', {
        params: { search: searchQuery, page: currentPage, sort_by: sort_by, order: order, },
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setbooksdata(res.data);
      console.log("Books fetched successfully", res)
    } catch (error) {
      console.log("failed to fetch Books", error)
    }
  }

  useEffect(() => {
    fetchBooks();
  }, [searchQuery, currentPage, sort_by, order])

  const handleBookDelete = async (id: any) => {
    try {
      const adminconfirmation = confirm("Are you sure you want to delete this user ?")
      if (adminconfirmation) {
        const session = await getSessionData();
        const token = session?.token;
        const res = await apiClient.delete(`/admin/delete-books/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        toast.success('Book deleted successfully', {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          theme: "light",
          transition: Bounce,
        })
        console.log("Book deleted successfully", res)
      }
      router.refresh();

    } catch (error) {
      console.log("Error deleting Book", error)
      toast.error('failed to delete Book', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        theme: "light",
        transition: Bounce,
      })
    }
  }

  return (
    <div className='bg-linear-to-br from-slate-50 to-blue-100'>
      <Navbar />
      <div className='flex justify-center gap-2'>
        <h1 className='mt-5 font-bold text-2xl'>Book List</h1>
      </div>
      <SearchBar />
      <SortingAndFiltering sortOptions={sortOptions} />
      <div className='m-7'>
        <table className='w-full border-collapse border border-gray-400 text-sm text-center'>
          <thead>
            <tr>
              <th className='px-6 py-3 font-medium border border-gray-300'>Title</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>Author-name</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>Description</th>
              {/* <th className='px-6 py-3 font-medium border border-gray-300'>image</th> */}
              <th className='px-6 py-3 font-medium border border-gray-300'>quantity</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>actions</th>
            </tr>
          </thead>
          <tbody>
            {booksData && booksData.data && booksData.data.map((book: any) => (
              <tr key={book.id}>
                <td className='px-6 py-3 border border-gray-300'>{book.title}</td>
                <td className='px-6 py-3 border border-gray-300'>{book.authorname}</td>
                <td className='px-6 py-3 border border-gray-300'>{book.description}</td>
                {/* <td>{book.image && (<Image src={book.image} alt='bookimage' height={55} width={55} className="rounded-md m-2 ml-3" />)}</td> */}
                <td className='px-6 py-3 border border-gray-300'>{book.quantity}</td>
                <td className='px-6 py-3 border border-gray-300 flex justify-center gap-2.5'>
                  <button onClick={() => handleUpdateClick(book)} className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-700 transition-colors">
                    Update
                  </button>
                  <button onClick={() => handleBookDelete(book.id)} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      <UpdateBookModal
        isOpen={isModalOpen}
        book={selectedBook}
        onClose={handleModalClose}
        onSuccess={handleUpdateSuccess}
      />
      <Pagination totalPages={booksData?.pagination?.totalPages || 1} />
      <ToastContainer />
      <Footer />
    </div>
  )
}

export default getBooks