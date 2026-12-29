"use client";

import Image from "next/image";
import { useState } from "react";

export default function Avatar({ user }) {
    const [failed, setFailed] = useState(false);

    // ছবি না থাকলে বা load না হলে নামের প্রথম অক্ষর
    if (!user.image || failed) {
        return (
            <span className="grid h-full w-full place-items-center bg-marigold font-semibold text-navy">
                {user.name[0]}
            </span>
        );
    }

    return (
        <Image
            height={50}
            width={50}
            src={user.image}
            alt={user.name}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
        />
    );
}