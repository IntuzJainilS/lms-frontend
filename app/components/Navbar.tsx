"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { DeleteSession, getSessionData } from '../lib/auth';
import { useRouter } from 'next/navigation'

const Navbar = () => {

  const router = useRouter();

  const [role, setRole] = useState(null);

  const checkAdmin = async () => {
    const hascookie: any = await getSessionData();
    // console.log("cookies", hascookie)
    if (!hascookie) {
      // console.log("session not present")
    } else {
      setRole(hascookie.role)
      // console.log(role)
      // const usertype = hascookie.role;
      // console.log("usertype", usertype);
    }
  }
  useEffect(() => {
    checkAdmin();
  }, [])

  const handleLogout = async () => {
    await DeleteSession();
    router.push('/login')
  }

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 shadow-sm">
      <div className="text-xl font-bold text-blue-600">
        <Link href='/'>Library</Link>
      </div>

      <div className="flex gap-6 text-sm font-medium text-gray-600">

        {role == "Admin" && (
          <>
            <Link href='/getUser' className="hover:text-blue-600 transition">Get users</Link>
            <Link href='/getBooks' className="hover:text-blue-600 transition">Get Books</Link>
            <Link href='/createbook' className="hover:text-blue-600 transition">Create  Book</Link>
          </>
        )}

        <Link href='/issueBook' className="hover:text-blue-600 transition">Issue Book</Link>
        <Link href='/returnBook' className="hover:text-blue-600 transition">Return Book</Link>
      </div>

      <div className="flex gap-4 text-sm font-medium">

        {role ? (
          <>
          <Link href='/profile' className="hover:text-blue-600 mt-2.5 mr-1 transition">User profile</Link>
          <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition">Logout</button>
          
          </>
          
        ) : (
          <>
            <Link href='/login' className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-md transition">Login</Link>
            <Link href='/signup' className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
