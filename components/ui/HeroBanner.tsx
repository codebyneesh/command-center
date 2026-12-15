import Image from "next/image";

interface HeroBannerProps { 
    title: string; 
    subtitle?: string;
    imgUrl?: string; 

}

export function HeroBanner({
    title,
    subtitle,
    imgUrl = "/images/default-banner.webp", 

}: HeroBannerProps) {
    return (
        <section className="relative min-h-56 overflow-hidden rounded-card">
            <Image
                src={imgUrl}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
                />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
            <div className="relative z-10 flex min-h-56 flex-col justify-center p-8" >
                <h1 className="text-3xl font-semibold tracking-tight text-white">
                    {title}
                </h1>
                    {subtitle && (
                        <p className="mt-2 text-sm text-white/90">
                            {subtitle}
                        </p>
                    )}
            </div>

        </section>
    );
}