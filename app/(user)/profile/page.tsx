"use client"
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import { getSessionData } from '@/app/lib/auth'
import apiClient from '@/app/lib/axios'
import React, { useEffect, useState } from 'react'

const Profile = () => {
    const [userRecord, setUserRecord] = useState<any>([]);
    useEffect(() => {
        const fetchUserRecord = async () => {
            const session = await getSessionData();
            const token = session?.token;
            const responce = await apiClient.get("/user/record", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setUserRecord(responce.data)
            console.log("user record fetch", responce)
        }
        fetchUserRecord();
    }, [])

    return (
        <div className='bg-linear-to-br from-slate-50 to-blue-100'>
            <Navbar />
            <div>
                <h1 className="text-3xl mt-2.5 font-bold text-center text-gray-800 mb-10">User Records</h1>
            </div>
            <table className='w-full border-collapse border border-gray-400 text-sm text-center'>
                <thead>
                    <tr>
                        <th className='px-6 py-3 font-medium border border-gray-300'>Book Title</th>
                        <th className='px-6 py-3 font-medium border border-gray-300'>Author-name</th>
                        <th className='px-6 py-3 font-medium border border-gray-300'>Description</th>
                        <th className='px-6 py-3 font-medium border border-gray-300'>Issued date</th>
                        <th className='px-6 py-3 font-medium border border-gray-300'>Returned date</th>
                    </tr>
                </thead>
                <tbody>
                    {userRecord?.data?.map((urecord: any) => (
                        <tr key={urecord.id}>
                            <td className='px-6 py-3 border border-gray-300'>{urecord.book?.title}</td>
                            <td className='px-6 py-3 border border-gray-300'>{urecord.book?.authorname}</td>
                            <td className='px-6 py-3 border border-gray-300'>{urecord.book?.description}</td>
                            <td className='px-6 py-3 border border-gray-300'>{urecord.issued_date ? new Date(urecord.issued_date).toLocaleDateString('en-GB') : 'N/A'}</td>
                            <td className='px-6 py-3 border border-gray-300'>{urecord.return_date ? new Date(urecord.return_date).toLocaleDateString('en-GB') : 'N/A'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Footer />
        </div>
    )
}

export default Profile
