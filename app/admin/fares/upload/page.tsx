'use client'

import { useState } from 'react'
import Papa from 'papaparse'
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { bulkUploadFares } from './actions'

export default function BulkUploadPage() {
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [result, setResult] = useState<{ success?: boolean, count?: number, error?: string } | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0])
            setResult(null)
        }
    }

    const handleUpload = async () => {
        if (!file) return

        setUploading(true)
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                const response = await bulkUploadFares(results.data)
                setResult(response)
                setUploading(false)
                if (response.success) {
                    setFile(null)
                }
            },
            error: (error) => {
                setResult({ error: error.message })
                setUploading(false)
            }
        })
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Bulk Upload Fares</h1>
                <p className="text-gray-500">Upload a CSV file to add multiple fares at once.</p>
            </div>

            <div className="max-w-xl rounded-xl border bg-white p-8 shadow-sm">
                <div className="flex flex-col items-center justify-center gap-4 border-2 border-dashed border-gray-300 rounded-lg p-10 bg-gray-50">
                    <Upload className="h-10 w-10 text-gray-400" />
                    <div className="text-center">
                        <label className="cursor-pointer font-medium text-blue-600 hover:text-blue-500">
                            <span>Upload a file</span>
                            <input type="file" accept=".csv" className="sr-only" onChange={handleFileChange} />
                        </label>
                        <p className="pl-1 text-gray-500">or drag and drop</p>
                        <p className="text-xs text-gray-400 mt-1">CSV up to 10MB</p>
                    </div>
                </div>

                {file && (
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-blue-50 p-3">
                        <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-blue-600" />
                            <div className="text-sm font-medium text-gray-900">{file.name}</div>
                        </div>
                        <button onClick={() => setFile(null)} className="text-xs text-blue-600 hover:underline">Remove</button>
                    </div>
                )}

                <div className="mt-6">
                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="w-full flex justify-center items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {uploading ? (
                            <>Uploading...</>
                        ) : (
                            <>Start Upload</>
                        )}
                    </button>
                </div>

                {result?.success && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                        <CheckCircle className="h-5 w-5" />
                        Successfully imported {result.count} fares.
                    </div>
                )}

                {result?.error && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        <AlertCircle className="h-5 w-5" />
                        {result.error}
                    </div>
                )}

                <div className="mt-8 border-t pt-6">
                    <h3 className="text-sm font-semibold text-gray-900">CSV Format Guide</h3>
                    <p className="mt-2 text-xs text-gray-500">
                        The CSV file should have headers matching the database fields:
                    </p>
                    <div className="mt-3 overflow-x-auto rounded bg-gray-800 p-3 text-xs text-gray-300">
                        <code>Origin,Destination,Airline,Date,Price,Currency</code><br />
                        <code>Delhi,Dubai,Emirates,2025-06-15,25000,INR</code>
                    </div>
                </div>
            </div>
        </div>
    )
}
