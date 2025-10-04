"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Upload, ShieldAlert, CheckCircle, AlertCircle, Info } from "lucide-react"
import Image from "next/image"
import { uploadVideo } from "@/app/actions"

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [result, setResult] = useState<{ prediction: string; confidence: number } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Check if file is a video
      if (!selectedFile.type.startsWith("video/")) {
        setError("Please select a valid video file")
        setFile(null)
        return
      }
      setFile(selectedFile)
      setError(null)
    }
  }

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select a video file first")
      return
    }

    setIsUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("video", file)

      const response = await uploadVideo(formData)
      setResult(response)
    } catch (err) {
      setError("An error occurred during processing. Please try again.")
      console.error(err)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit">
          Shoplifting Detection System
        </p>
      </div>

      <div className="relative flex place-items-center">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70]"
          src="/shoplifting.jpg?height=180&width=180"
          alt="Project Logo"
          width={180}
          height={180}
          priority
        />
      </div>

      <div className="w-full max-w-4xl">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Shoplifting Detection System</CardTitle>
            <CardDescription>
              Advanced AI-powered system to detect shoplifting activities in surveillance videos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              <div className="space-y-2">
                <h3 className="text-lg font-medium">About Our Project</h3>
                <p className="text-muted-foreground">
                  Our shoplifting detection system uses advanced machine learning algorithms to identify suspicious
                  behavior in retail environments. The system analyzes video footage in real-time to detect potential
                  shoplifting incidents, helping retailers reduce losses and improve security.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-medium">How It Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-center mb-2">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-medium">Upload Video</h4>
                    <p className="text-sm text-muted-foreground">Upload surveillance footage for analysis</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-center mb-2">
                      <ShieldAlert className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-medium">AI Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      Our ML model processes the video to detect suspicious activities
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-center mb-2">
                      <AlertCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-medium">Get Results</h4>
                    <p className="text-sm text-muted-foreground">Receive detailed analysis with confidence scores</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Test Our Detection System</CardTitle>
            <CardDescription>Upload a video to see our shoplifting detection model in action</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12">
                <Upload className="h-8 w-8 mb-4 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">Upload your video file</p>
                <p className="mb-4 text-xs text-muted-foreground">MP4, AVI, or MOV files supported</p>
                <input id="video-upload" type="file" accept="video/*" className="hidden" onChange={handleFileChange} />
                <Button onClick={() => document.getElementById("video-upload")?.click()}>Browse Video</Button>
                {file && <p className="mt-2 text-sm">Selected: {file.name}</p>}
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {result && (
                <Alert
                  className={
                    result.prediction === "Shoplifting Detected"
                      ? "bg-red-50 border-red-200"
                      : "bg-green-50 border-green-200"
                  }
                >
                  {result.prediction === "Shoplifting Detected" ? (
                    <ShieldAlert className="h-4 w-4 text-red-600" />
                  ) : (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                  <AlertTitle
                    className={result.prediction === "Shoplifting Detected" ? "text-red-600" : "text-green-600"}
                  >
                    {result.prediction}
                  </AlertTitle>
                  <AlertDescription>Confidence: {result.confidence.toFixed(2)}%</AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleSubmit} disabled={!file || isUploading}>
              {isUploading ? "Processing..." : "Analyze Video"}
            </Button>
          </CardFooter>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            <Info className="inline h-4 w-4 mr-1" />
            This system is for demonstration purposes only. Always consult with security professionals for actual
            implementation.
          </p>
        </div>
      </div>
    </main>
  )
}
