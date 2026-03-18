import React from "react";

const CoinList = ({ coins }) => {
    return (
        <div>
            <h2>Top Cryptocurrencies</h2>

            {coins.map((coin) => (
                <div key={coin.id} style={{ display: "flex", gap: "10px", margin: "10px 0", alignItems: "center" }}>
                    <img src={coin.image} width="25" />
                    <span>{coin.name}</span>
                    <span>${coin.current_price}</span>

                    <span
                        style={{
                            color: coin.price_change_percentage_24h >= 0 ? "green" : "red",
                            fontWeight: "bold"
                        }}
                    >
                        {coin.price_change_percentage_24h >= 0 ? "▲" : "▼"}
                        {coin.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                </div>
            ))}
        </div>
    )
};

export default CoinList;