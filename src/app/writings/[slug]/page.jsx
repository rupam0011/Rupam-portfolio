import WritingDetails from "./WritingDetails";
import { writings } from "@/data/writings";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const article = writings.find((w) => w.slug === slug);

    return {
        title: article ? article.title : "Article Not Found",
        description: article
            ? article.description
            : "This article could not be found.",
    };
}

export default async function WritingPage({ params }) {
    const { slug } = await params;
    const article = writings.find((w) => w.slug === slug);

    if (!article) {
        return (
            <div style={{ background: "#121212", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                <h1>Article not found</h1>
            </div>
        );
    }

    return <WritingDetails article={article} />;
}
