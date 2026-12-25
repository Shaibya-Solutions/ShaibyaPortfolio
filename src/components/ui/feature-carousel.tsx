"use client";

import Image from "next/image";
import {
    Home01Icon,
    Dumbbell01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

const FEATURES = [
    {
        id: "real-estate",
        label: "Real Estate",
        icon: Home01Icon,
        image: "/images/landing/real_estate_vertical.webp",
        alt: "Residential tower lit at dusk",
        description: "When agents share an inbox, it’s hard to tell who replied. Give each enquiry an owner, schedule the next follow-up and record the site visit.",
        href: "/industry/real-estate",
    },
    {
        id: "fitness",
        label: "Fitness & Gyms",
        icon: Dumbbell01Icon,
        image: "/images/landing/fitness_vertical.webp",
        alt: "Illustration of a gym training space",
        description: "When trial enquiries sit in DMs and renewals live in a register, follow-ups depend on memory. Give staff one view of trials, dues and renewals.",
        href: "/industry/fitness",
    },
];

export function FeatureCarousel() {
    return (
        <div className="grid min-w-0 gap-6 sm:grid-cols-2">
            {FEATURES.map((item) => (
                <Link
                    key={item.id}
                    href={item.href}
                    aria-label={`Explore ${item.label} workflows`}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
                >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <Image
                            src={item.image}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 1200px) 540px, (min-width: 640px) 50vw, 100vw"
                            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                        />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-7">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700">
                                <HugeiconsIcon icon={item.icon} size={26} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{item.label}</h3>
                        </div>
                        <p className="mb-4 leading-relaxed text-slate-700">{item.description}</p>
                        <span className="mt-auto font-semibold text-sky-800 group-hover:underline">
                            Explore solutions <span aria-hidden="true">→</span>
                        </span>
                    </div>
                </Link>
            ))}
        </div>
    );
}
