import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'Contact SEO Title',
 description: 'SEO Description',
 keywords: ['Contact Page', 'Electrotek', 'información', '...'],
};


export default function contactPage() {
    return (
        <>
        <span className="text-5xl">contact Page</span>
        </>
    )
}