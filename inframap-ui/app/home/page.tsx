"use client"
import React from 'react';
import { Stage, Layer, Image } from 'react-konva';
import useImage from 'use-image';
import Konva from 'konva';

interface ImageItem {
    id: number;
    x: number;
    y: number;
    src: string;
}

interface URLImageProps {
    image: ImageItem;
    onChange: (newAttributes: ImageItem) => void;
}

const URLImage: React.FC<URLImageProps> = ({ image, onChange }) => {
    const [img] = useImage(image.src);

    return (
        <Image
            image={img}
            x={image.x}
            y={image.y}
            // Center the image on its stored position.
            offsetX={img ? img.width / 2 : 0}
            offsetY={img ? img.height / 2 : 0}
            draggable
            onDragEnd={(event: Konva.KonvaEventObject<DragEvent>) => {
                onChange({ ...image, ...event.target.position() });
            }}
        />
    );
};

const Home: React.FC = () => {
    const dragUrl = React.useRef<string | null>(null);
    const stageRef = React.useRef<Konva.Stage | null>(null);
    const nextImageId = React.useRef<number>(0);
    const [images, setImages] = React.useState<ImageItem[]>([]);

    return (
        <div>
            Try to drag and drop the image into the stage:
            <br />
            <img
                alt="lion"
                src="../../public/cisco/48-ports.svg"
                draggable
                onDragStart={(e: React.DragEvent<HTMLImageElement>) => {
                    dragUrl.current = e.currentTarget.src;
                }}
            />
            <div
                onDrop={(e: React.DragEvent<HTMLDivElement>) => {
                    e.preventDefault();
                    const stage = stageRef.current;
                    if (!stage || !dragUrl.current) return;

                    // register event position
                    stage.setPointersPositions(e);
                    const pos = stage.getPointerPosition();

                    if (pos) {
                        const src = dragUrl.current;
                        // add image
                        setImages((currentImages) =>
                            currentImages.concat([
                                {
                                    id: nextImageId.current++,
                                    x: pos.x,
                                    y: pos.y,
                                    src,
                                },
                            ])
                        );
                    }
                }}
                onDragOver={(e: React.DragEvent<HTMLDivElement>) => e.preventDefault()}
            >
                <Stage
                    width={window.innerWidth}
                    height={window.innerHeight}
                    style={{ border: '1px solid grey' }}
                    ref={stageRef}
                >
                    <Layer>
                        {images.map((image) => {
                            return (
                                <URLImage
                                    key={image.id}
                                    image={image}
                                    onChange={(newAttributes) => {
                                        setImages((currentImages) =>
                                            currentImages.map((currentImage) =>
                                                currentImage.id === newAttributes.id
                                                    ? newAttributes
                                                    : currentImage
                                            )
                                        );
                                    }}
                                />
                            );
                        })}
                    </Layer>
                </Stage>
            </div>
        </div>
    );
};

export default Home;
