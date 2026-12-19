new Chart(document.getElementById("grafico1"), {
    type: "scatter",

    data: {
        datasets: [{
            label: "Período",
            data: [
                {x: 14, y: 0.40},
                {x: 24, y: 0.51},
                {x: 34, y: 0.70},
                {x: 44, y: 0.80},
                {x: 64, y: 0.90},
                {x: 70, y: 0.99},
                {x: 80, y: 1.01},
                {x: 90, y: 1.11},
                {x: 100, y: 1.11},
                {x: 110, y: 1.20},
                {x: 117, y: 1.25}
            ],
            backgroundColor: "red"
        }]
    },

    options: {
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Massa (g)",
                    color: "white"
                },
                ticks: {color: "white"}
            },

            y: {
                title: {
                    display: true,
                    text: "Tempo (s)",
                    color: "white"
                },
                ticks: {color: "white"}
            }
        }
    }
});

new Chart(document.getElementById("grafico2"), {
    type: "scatter",

    data: {
        datasets: [{
            label: "Período²",
            data: [
                {x: 14, y: 0.15},
                {x: 24, y: 0.25},
                {x: 34, y: 0.50},
                {x: 44, y: 0.65},
                {x: 64, y: 0.82},
                {x: 70, y: 0.98},
                {x: 80, y: 1.02},
                {x: 90, y: 1.23},
                {x: 100, y: 1.23},
                {x: 110, y: 1.46},
                {x: 117, y: 1.50}
            ],
            backgroundColor: "red"
        }]
    },

    options: {
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Massa (g)",
                    color: "white"
                },
                ticks: {color: "white"}
            },

            y: {
                title: {
                    display: true,
                    text: "Período² (s²)",
                    color: "white"
                },
                ticks: {color: "white"}
            }
        }
    }
});

new Chart(document.getElementById("grafico3"), {

    type: "scatter",

    data: {
        datasets: [{
            label: "Período",

            data: [
                {x: 2.2, y: 1.11},
                {x: 3.0, y: 1.01},
                {x: 5.3, y: 0.50},
                {x: 9.8, y: 1.01},
                {x: 15.0, y: 0.50},
                {x: 15.9, y: 1.25}
            ],

            backgroundColor: "red",
            pointRadius: 6
        }]
    },

    options: {

        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            x: {
                type: "linear",
                min: 0,
                max: 16,

                title: {
                    display: true,
                    text: "Constante Elástica (k)",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 2
                },

                grid: {
                    color: "#444"
                }
            },

            y: {
                min: 0,
                max: 1.25,

                title: {
                    display: true,
                    text: "Tempo (s)",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 0.25
                },

                grid: {
                    color: "#444"
                }
            }
        }
    }
});

new Chart(document.getElementById("grafico4"), {

    type: "scatter",

    data: {
        datasets: [{
            label: "T²",
            data: [
                {x: 0.065, y: 0.25},
                {x: 0.19, y: 0.25},
                {x: 0.21, y: 0.50},
                {x: 0.335, y: 1.02},
                {x: 0.445, y: 1.23},
                {x: 0.48, y: 1.25}
            ],

            backgroundColor: "red",
            pointRadius: 6
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            x: {
                type: "linear",
                min: 0.05,
                max: 0.45,

                title: {
                    display: true,
                    text: "1/k (m/N)",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 0.1
                },

                grid: {
                    color: "#444"
                }
            },

            y: {
                min: 0,
                max: 1.25,

                title: {
                    display: true,
                    text: "T² (s²)",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 0.25
                },

                grid: {
                    color: "#444"
                }
            }
        }
    }
});

new Chart(document.getElementById("grafico5"), {

    type: "scatter",

    data: {
        datasets: [{
            label: "T(A₀)/T₀",

            data: [
                {x: 2, y: 1},
                {x: 4, y: 1},
                {x: 6, y: 1},
                {x: 8, y: 1},
                {x: 10, y: 1},
                {x: 12, y: 1}
            ],

            backgroundColor: "red",
            pointRadius: 6
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            x: {
                type: "linear",
                min: 2,
                max: 12,

                title: {
                    display: true,
                    text: "Amplitude (A₀)",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 2
                },

                grid: {
                    color: "#444"
                }
            },

            y: {
                min: 0,
                max: 1,

                title: {
                    display: true,
                    text: "T(A₀)/T₀",
                    color: "white"
                },

                ticks: {
                    color: "white",
                    stepSize: 0.25
                },

                grid: {
                    color: "#444"
                }
            }
        }
    }
});