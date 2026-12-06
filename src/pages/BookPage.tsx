import React, { useCallback } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import BookReader from '@/components/book/BookReader'
import { BOOK_ART } from '@/components/book'
import { BOOKS } from '@/data/books'
import { useUserStore } from '@/stores/userStore'

/** 读一本绘本；没读完的从上次那页接着读，读完过的从封面开始 */
const BookPage: React.FC = () => {
    const { bookId = '' } = useParams<{ bookId: string }>()
    const navigate = useNavigate()
    const recordBook = useUserStore((state) => state.recordBook)
    const saved = useUserStore((state) => state.profile?.books?.[bookId])
    const entry = BOOKS[bookId]

    const onProgress = useCallback((page: number, finished: boolean) => recordBook(bookId, page, finished), [recordBook, bookId])

    if (!entry || !BOOK_ART[bookId]) return <Navigate to="/books" replace />

    const initialPage = saved && !saved.finished ? Math.min(saved.page, entry.book.pages.length - 1) : 0
    return <BookReader key={bookId} book={entry.book} art={BOOK_ART[bookId]} words={entry.words} initialPage={initialPage} onProgress={onProgress} onClose={() => navigate('/books')} />
}

export default BookPage
