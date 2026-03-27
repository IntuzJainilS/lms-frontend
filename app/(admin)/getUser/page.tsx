"use client"
import Footer from '@/app/components/Footer';
import Navbar from '@/app/components/Navbar'
import apiClient from '@/app/lib/axios'
import React, { useState, useEffect } from 'react'
import { createSession, getSessionData } from '@/app/lib/auth';
import { useRouter, useSearchParams } from 'next/navigation';
import HistoryModal from '@/app/components/HistoryModel';
import { Bounce, ToastContainer, toast } from 'react-toastify';
import SearchBar from '@/app/components/Searchbar';
import Pagination from '@/app/components/pagination';
import SortingAndFiltering from '@/app/components/SortingAndFiltering';
import { checkAdmin } from '@/app/lib/CheckIsadmin';

interface UserData {
  user_id: number;
  full_name: string;
  email: string;
  password?: string;
  mobile: number;
  gender: string;
  birthdate: string;
  usertype: string;
}

const GetUser = () => {
  const router = useRouter();

  // const checkAdmin = async () => {
  //   const hascookie = await getSessionData();
  //   // console.log("cookies", hascookie)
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


  const [UserData, setUserData] = useState<any>([]);
  const [History, setHistory] = useState<any>([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || "";

  const currentPage = Number(searchParams.get('page')) || 1;
  const sort_by = searchParams.get('sort_by') || 'createdAt';
  const order = searchParams.get('order') || 'DESC';

  const sortOptions = [
    { label: "full_name", value: "full_name" },
    { label: "email", value: "email" },
    { label: "mobile", value: "mobile" },
    { label: "gender", value: "gender" },
  ];

  useEffect(() => {
    const fetchedData = async () => {
      try {
        const session = await getSessionData();
        const token = session?.token;
        const res = await apiClient.get('/admin/get-users', {
          params: { search: searchQuery, page: currentPage, sort_by: sort_by, order: order, },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setUserData(res.data);
        console.log("users fetched", res)
        setLoading(false);
      } catch (error) {
        console.log("failed to fetch users", error)
      }
    }
    fetchedData();
  }, [searchQuery, currentPage, sort_by, order])


  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const handleUserHistory = async (user_id: any) => {
    try {
      // console.log("user-id", user_id)
      const session = await getSessionData();
      const token = session?.token;
      const res = await apiClient.get(`/admin/user-record/${user_id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log("History Data Payload:", res.data.data);
      setHistory(res.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error fetching history", error);
      setHistory({ data: [] });
      setIsModalOpen(true);
    }
  };

  const handleUserDelete = async (user_id: any) => {
    try {
      const adminconfirmation = confirm("Are you sure you want to delete this user ?")

      if (adminconfirmation) {
        // console.log("userid-", user_id)
        const session = await getSessionData();
        const token = session?.token;
        const res = await apiClient.delete(`/admin/user-delete/${user_id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        console.log("user deleted successfully", res)
        toast.success('User deleted successfully', {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          theme: "light",
          transition: Bounce,
        })
      }
      router.refresh();
    } catch (error) {
      console.log("error deleting user", error)
      toast.error('failed to delete user', {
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
      <div className='flex justify-center'>
        <h1 className='mt-5 font-bold text-2xl'>User List</h1>
      </div>

      {isModalOpen && (
        <HistoryModal
          data={History}
          onClose={() => setIsModalOpen(false)}
        />
      )}
      <SearchBar />
      <SortingAndFiltering sortOptions={sortOptions} />

      <div className='m-7'>
        <table className='w-full border-collapse border border-gray-400 text-sm text-center'>
          <thead>
            <tr>
              <th className='px-6 py-3 font-medium border border-gray-300'>full name</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>email</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>mobile</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>gender</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>birth date</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>usertype</th>
              <th className='px-6 py-3 font-medium border border-gray-300'>actions</th>
            </tr>
          </thead>
          <tbody>
            {UserData && UserData.data && UserData.data.map((user: any) => (
              <tr key={user.user_id}>
                <td className='px-6 py-3 border border-gray-300'>{user.full_name}</td>
                <td className='px-6 py-3 border border-gray-300'>{user.email}</td>
                <td className='px-6 py-3 border border-gray-300'>{user.mobile}</td>
                <td className='px-6 py-3 border border-gray-300'>{user.gender}</td>
                <td className='px-6 py-3 border border-gray-300'>{user.birthdate}</td>
                {/* <td className='px-6 py-3 border border-gray-300'>
                  {user.birthdate
                    ? new Date(user.birthdate).toLocaleDateString('en-GB') 
                    : 'N/A'}
                </td> */}
                <td className='px-6 py-3 border border-gray-300'>{user.usertype}</td>
                <td className='px-6 py-3 border border-gray-300 flex justify-center gap-2.5'>
                  <button onClick={() => handleUserHistory(user.user_id)} className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-700 transition-colors">
                    History
                  </button>
                  <button onClick={() => handleUserDelete(user.user_id)} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      <Pagination totalPages={UserData?.pagination?.totalPages || 1} />
      <ToastContainer />
      <Footer />
    </div>
  )
}

export default GetUser


