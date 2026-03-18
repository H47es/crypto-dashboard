import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";

export const getCoins = async () => {
    try {
        const response = await axios.get(
            `${BASE_URL}/coins/markets`,
            {
                params: {
                    vs_currency: "usd",
                    order: "market_cap_desc",
                    per_page: 20,
                    page: 1,
                },
                headers: {
                    Accept: "application/json",
                }
            });
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        console.error("API Fetch failed", error);
        return [];
    }
};