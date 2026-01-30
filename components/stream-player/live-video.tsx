"use client"
import React, { useRef, useEffect, useState } from 'react';
import { Participant, Track } from "livekit-client";
import { useTracks } from '@livekit/components-react';
import { useEventListener } from 'usehooks-ts';
import { FullscreenControl } from './fullscreen-control';
import { VolumeControl } from './volume-control';

interface LiveVideoProps {
    participant: Participant;
}

export const LiveVideo = ({ participant }: LiveVideoProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [isFullscreen,setIsFullscreen] = useState(false)
    const [volume,setVolume] = useState(0)
    const onVolumeChange = (value:number) =>{
        setVolume(+value);
        if(videoRef?.current){
            videoRef.current.muted = value === 0;
            videoRef.current.volume=+value * 0.01;
        }
    }
    const toggleMute = () =>{
        const isMuted = volume === 0;
        setVolume(isMuted ? 50 : 0);
        if(videoRef?.current){
            videoRef.current.muted = !isMuted;
            videoRef.current.volume = isMuted ? 0.5 : 0;
        }
    }
    const toggleFullscreen = () =>{
        if(isFullscreen){
            document.exitFullscreen()
        }else if(wrapperRef?.current){
            wrapperRef.current.requestFullscreen()
        }
    }

    const handleFullscreenChange = () =>{
        const isCurrentlyFullscreen=document.fullscreenElement !== null
        setIsFullscreen(isCurrentlyFullscreen)
    }

    useEventListener("fullscreenchange",handleFullscreenChange,wrapperRef)

    // Use useTracks inside the component
    const tracks = useTracks([Track.Source.Camera, Track.Source.Microphone]);
    useEffect(()=>{
        onVolumeChange(0);
    },[])
    useEffect(() => {
        const filteredTracks = tracks.filter((track) => track.participant.identity === participant.identity);

        filteredTracks.forEach((track) => {
            if (videoRef.current) {
                track.publication.track?.attach(videoRef.current);
            }
        });

        // Cleanup on component unmount
        return () => {
            filteredTracks.forEach((track) => {
                track.publication.track?.detach();
            });
        };
    }, [tracks, participant.identity]);

    return (
        <div ref={wrapperRef} className='relative h-full flex'>
            <video ref={videoRef} width="100%" />
            <div className='absolute top-0 h-full w-full opacity-0 hover:opacity-100 hover:transition-all'>
                <div className='absolute bottom-0 flex h-14 w-full items-center justify-between bg-gradient-to-r from-neutral-900 px-4'>
                    <VolumeControl
                    onChange={onVolumeChange}
                    value={volume}
                    onToggle={toggleMute}
                    />
                    <FullscreenControl isFullscreen={isFullscreen} onToggle={toggleFullscreen} />
                </div>
            </div>
        </div>
    );
};
