import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend } from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

const PriceChart = ({ coins }) => {
    const data = {
        labels: coins.map(c => c.name),
        datasets: [
            {
                label: "Price (USD)",
                data: coins.map(c => c.current_price),
                borderColor: "blue",
                backgroundColor: "lightblue",
                tension: 0.3,
                fill: false,
            },
            {
                label: "24h % Change",
                data: coins.map(c => c.price_change_percentage_24h),
                borderColor: "green",
                backgroundColor: "lightgreen",
                tension: 0.3,
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: "top" },
            title: { display: true, text: "Prices Of Cryptocurrency" }
        },
        scales: {
            y: {
                beginAtZero: false
            }
        }
    };

    return <Line data={data} options={options} />
};

export default PriceChart;