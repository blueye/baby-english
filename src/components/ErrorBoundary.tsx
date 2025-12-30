import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
    children: ReactNode
}

interface State {
    hasError: boolean
    error: Error | null
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    }

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error }
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo)
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 p-6">
                    <h1 className="text-3xl font-bold text-red-600 mb-4">哎呀，出错了!</h1>
                    <p className="text-gray-600 mb-4">我们遇到了一些问题。</p>
                    <pre className="bg-white p-4 rounded shadow text-sm text-red-500 overflow-auto max-w-full">
                        {this.state.error?.message}
                    </pre>
                    <button
                        className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl font-bold shadow-lg active:scale-95 transition-transform"
                        onClick={() => window.location.href = '/'}
                    >
                        返回首页
                    </button>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
