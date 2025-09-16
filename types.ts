export enum Platform {
    Instagram = 'Instagram',
    Facebook = 'Facebook',
    LinkedIn = 'LinkedIn',
    X = 'X',
    TikTok = 'TikTok',
}

export enum PostFormat {
    Single = 'Enkeltstående innlegg',
    Carousel = 'Karussell (flere bilder/slides)',
    Thread = 'Tråd (flere poster etter hverandre)',
}

export enum TextLength {
    Short = 'Kort (1-2 setninger)',
    Medium = 'Medium (3-5 setninger)',
    Long = 'Lang (ett eller flere avsnitt)',
}

export interface GenerationOptions {
    platforms: Platform[];
    postFormat: PostFormat;
    textLength: TextLength;
    includeVisuals: boolean;
    focusOnContentOnly: boolean;
    useGoogleSearch: boolean;
}

export interface SocialMediaPost {
    platform: Platform;
    text: string;
    visualSuggestion?: string;
    generatedImage?: string; // base64 string
}

export interface SearchSource {
    uri: string;
    title: string;
}

export interface GenerationResult {
    summary: string;
    posts: SocialMediaPost[];
    searchSources?: SearchSource[];
}