"use client";
import React from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Icons } from '@/components/icons';

export function LiveMap() {
    const position = { lat: 28.6139, lng: 77.2090 }; // Delhi, India
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
        return (
            <Card className="h-full flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline">Live Bus Location</CardTitle>
                    <CardDescription>Real-time bus tracking</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                        <p>Google Maps API Key is not configured.</p>
                        <p className="text-xs">Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env.local file.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline">Live Bus Location</CardTitle>
                <CardDescription>Real-time bus tracking. Last updated: just now</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow rounded-lg overflow-hidden">
                <APIProvider apiKey={apiKey}>
                    <Map
                        defaultCenter={position}
                        defaultZoom={13}
                        gestureHandling={'greedy'}
                        disableDefaultUI={true}
                        mapId="busguardian_map"
                        className="w-full h-full"
                    >
                        <AdvancedMarker position={position} title={"School Bus"}>
                            <Icons.busMarker className="h-10 w-10" />
                        </AdvancedMarker>
                    </Map>
                </APIProvider>
            </CardContent>
        </Card>
    );
}
