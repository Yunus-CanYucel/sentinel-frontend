export const API_BASE = import.meta.env.VITE_API_BASE_URL;
export const USE_MOCK_AUTH =
    import.meta.env.MODE === "test" ||
    import.meta.env.DEV &&
    import.meta.env.VITE_USE_MOCK_AUTH === "true";