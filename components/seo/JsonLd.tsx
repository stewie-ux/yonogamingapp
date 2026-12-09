export default function JsonLd({ data }: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                // Replacing "<" stops a game description from breaking out of the script tag
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
}