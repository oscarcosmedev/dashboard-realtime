import { useMemo } from "react"
import { Line } from "react-chartjs-2"
import { 
    Chart as ChartJS, 
    LineElement, 
    PointElement, 
    LinearScale, 
    CategoryScale, 
    Tooltip, 
    Filler, 
    Legend, 
    type ChartOptions 
} from "chart.js"

ChartJS.register(
    LineElement, 
    PointElement, 
    LinearScale, 
    CategoryScale, 
    Tooltip, 
    Filler, 
    Legend
)

export function LineChart({ labels, values, title = "Serie" }: { labels: string[]; values: number[]; title?: string }) {
    const data = useMemo(() => ({ 
        labels, datasets: [{ 
            label: title, 
            data: values, 
            tension: .25, 
            fill: true, 
            borderWidth: 2, 
            pointRadius: 0,
            borderColor: 'rgb(34, 197, 94)', // green-500
            backgroundColor: 'rgba(34, 197, 94, 0.1)', // green-500 with opacity
            pointBackgroundColor: 'rgb(34, 197, 94)',
            pointBorderColor: 'rgb(34, 197, 94)'
        }] 
    }), [labels, values, title])

    const options = useMemo((): ChartOptions<'line'> => ({ 
        responsive: true, 
        animation: false, 
        plugins: { 
            legend: { display: false }, 
            tooltip: { 
                mode: "index" as const, 
                intersect: false,
                backgroundColor: 'rgba(15, 23, 42, 0.9)', // slate-900 with opacity
                titleColor: 'rgb(248, 250, 252)', // slate-50
                bodyColor: 'rgb(226, 232, 240)', // slate-200
                borderColor: 'rgb(71, 85, 105)', // slate-600
                borderWidth: 1
            } 
        }, 
        scales: { 
            x: { 
                grid: { display: false },
                ticks: { color: 'rgb(148, 163, 184)' }, // slate-400
                border: { color: 'rgb(71, 85, 105)' } // slate-600
            }, 
            y: { 
                beginAtZero: true,
                ticks: { color: 'rgb(148, 163, 184)' }, // slate-400
                border: { color: 'rgb(71, 85, 105)' }, // slate-600
                grid: { color: 'rgba(71, 85, 105, 0.3)' } // slate-600 with opacity
            } 
        } 
    }), [])

    return (
        <div className="rounded-2xl border border-slate-700 p-4 bg-[color:rgb(2_6_23)]">
            <Line data={data} options={options} />
        </div>
    )
}
