'use client'

import { useEffect, useState } from "react"
import { Box } from "@mui/material"
import { ImageData } from "@/types/imageData"
import ImageCard from "./imageCard"


export default function ImagesBox() {
    const [images, setImages] = useState<ImageData[]>([])

    useEffect(() => {
        fetch("/api?images=10")
            .then(r => r.json())
            .then(data => setImages(data.data))
    }, [])

    return (
        images.length > 0 ?
            <Box display="flex" flexWrap="wrap" gap={2}>
                {images.map((image: ImageData, i: number) => (
                    <ImageCard key={i} image={image} />
                ))}
            </Box>
            :
            <></>
    )

}