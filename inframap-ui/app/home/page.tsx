'use client'
import Image from "next/image";
import { useRef } from "react";
import Draggable from "react-draggable";

export default function Home() {
    const nodeRef = useRef(null);
    const configData = { "interface": "gig0/0" }
    return (
        <div>
            <Draggable onDrag={() => {
                console.log(configData)
            }}
                nodeRef={nodeRef}
            >
                <Image
                    ref={nodeRef}
                    className="dark:invert"
                    src="../cisco/16-ports.svg"
                    alt="Vercel logomark"
                    width={360}
                    height={340}
                />
            </Draggable>
        </div>
    );
}
