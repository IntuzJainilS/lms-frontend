"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import apiClient from '@/app/lib/axios'
import { getSessionData } from '@/app/lib/auth'
import axios from 'axios'

interface Book {
  id: string;
  title: string;
  authorname: string;
  description?: string;
  quantity: number;
  image?: string;
}

interface UpdateBookModalProps {
  isOpen: boolean
  book: Book | null
  onClose: () => void
  onSuccess: () => void
}

const UpdateBookModal: React.FC<UpdateBookModalProps> = ({ isOpen, book, onClose, onSuccess }) => {
  const [formData, setFormData] = useState<{
    title: string
    authorname: string
    description?: string
    quantity: number
    image?: File
  }>({
    title: '',
    authorname: '',
    description: '',
    quantity: 0,
  })

  const [imagePreview, setImagePreview] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        authorname: book.authorname,
        description: book.description,
        quantity: book.quantity,
      })
      if (book.image) {
        setImagePreview(book.image)
      }
      setError('')
    }
  }, [book, isOpen])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }))
  }

  // const handleInputChange = ({ target: { name, value } }) => {
  //   const newValue = name === 'quantity' ? Number(value) || 0 : value;

  //   setFormData(prev => ({ ...prev, [name]: newValue }));
  // };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }))
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // const handleImageChange = (e) => {
  //   const file = e.target.files?.[0];

  //   if (file) {   
  //     setFormData({ ...formData, image: file });

  //     //  Create a quick preview link
  //     setImagePreview(URL.createObjectURL(file));
  //   }
  // };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!book) return

    setLoading(true)
    setError('')

    try {
      const session = await getSessionData()
      const token = session?.token

      console.log("description1",formData.description)
      const formDataToSend = new FormData()
      formDataToSend.append('title', formData.title)
      formDataToSend.append('authorname', formData.authorname)
      formDataToSend.append('description', formData.description || "")
      console.log("description2",formData.description)
      formDataToSend.append('quantity', formData.quantity.toString())

      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }

      console.log("book_id",book.id)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_backend_base_url}/admin/update-books/${book.id}`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      })

      console.log("Book updated successfully", response)
      onSuccess()
      onClose()
    } catch (err: any) {
      console.log("Error updating book", err)
      setError(err.response?.data?.message || 'Failed to update book. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Update Book</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Author Name
            </label>
            <input
              type="text"
              name="authorname"
              value={formData.authorname}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description ?? ""}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Book Image
            </label>

            {imagePreview && (
              <div className="mb-3 flex justify-center">
                <div className="relative w-32 h-40">
                  <Image
                    src={imagePreview}
                    alt="Book preview"
                    fill
                    className="object-cover rounded-md"
                    height={50}
                    width={35}
                  />
                </div>
              </div>
            )}

            <input
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty to keep the current image
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateBookModal
