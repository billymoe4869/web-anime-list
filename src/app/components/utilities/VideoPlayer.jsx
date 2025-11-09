"use client"

import { XCircleIcon, MagnifyingGlassMinusIcon, MagnifyingGlassPlusIcon } from "@phosphor-icons/react"
import { useState } from "react"
import YouTube from "react-youtube"

const VideoPlayer = ({ youtubeId }) => {
    const [open, setOpen] = useState(true)
    const [size, setSize] = useState(300) // ukuran awal
    const [drag, setDrag] = useState({ x: 0, y: 0 }) // posisi

    const closeButton = () => setOpen((prev) => !prev)

    const zoomIn = () => setSize((prev) => Math.min(prev + 50, 600))
    const zoomOut = () => setSize((prev) => Math.max(prev - 50, 200))

    const handleDrag = (e) => {
        e.preventDefault()
        const startX = e.clientX - drag.x
        const startY = e.clientY - drag.y

        const onMouseMove = (moveEvent) => {
            setDrag({
                x: moveEvent.clientX - startX,
                y: moveEvent.clientY - startY,
            })
        }

        const onMouseUp = () => {
            window.removeEventListener("mousemove", onMouseMove)
            window.removeEventListener("mouseup", onMouseUp)
        }

        window.addEventListener("mousemove", onMouseMove)
        window.addEventListener("mouseup", onMouseUp)
    }

    const opts = {
        width: size,
        height: size * 0.7,
    }

    const Player = () => (
        <div
            className="fixed bottom-0 right-0 bg-gray-900/70 rounded-lg shadow-lg cursor-move"
            onMouseDown={handleDrag}
            style={{
                transform: `translate(${drag.x}px, ${drag.y}px)`,
                width: `${size}px`,
                height: `${size * 0.7}px`,
                transition: "transform 0.05s ease-out",
                zIndex: 50,
            }}
        >
            <div className="flex justify-between items-center p-1 bg-black/60 rounded-t-lg">
                <div className="flex gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            zoomOut()
                        }}
                        className="text-white hover:text-blue-300"
                    >
                        <MagnifyingGlassMinusIcon size={16} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            zoomIn()
                        }}
                        className="text-white hover:text-blue-300"
                    >
                        <MagnifyingGlassPlusIcon size={16} />
                    </button>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation()
                        closeButton()
                    }}
                    className="text-white hover:text-red-400"
                >
                    <XCircleIcon size={18} />
                </button>
            </div>
            <YouTube
                videoId={youtubeId}
                opts={opts}
                className="rounded-b-lg"
                onReady={(event) => event.target.pauseVideo()}
            />
        </div>
    )
    const Trailer = () => {
        return (
            <button
                className="fixed bottom-5 right-2 p-3 bg-blue-500 cursor-pointer rounded-full hover:bg-red-700 text-white shadow-lg z-50"
                onClick={closeButton}
            >
                Open Trailer
            </button>
        )
    }
    return open ? (<Player />) : (<Trailer />)
}

export default VideoPlayer
