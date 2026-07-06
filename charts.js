
document.addEventListener('DOMContentLoaded', function() {

    // Revisions per Chapter (Radar)
    const revisionsCtx = document.getElementById('revisionsChart').getContext('2d');
    new Chart(revisionsCtx, {
        type: 'radar',
        data: {
            labels: ['Proposal', 'Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5'],
            datasets: [{
                label: 'Revisions',
                data: [3, 2, 1, 3, 2, 2],
                backgroundColor: 'rgba(66, 133, 244, 0.3)',
                borderColor: 'rgba(66, 133, 244, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(66, 133, 244, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 1,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 12,
                            family: 'Segoe UI'
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 4,
                    ticks: {
                        stepSize: 1
                    },
                    pointLabels: {
                        font: {
                            size: 11,
                            family: 'Segoe UI',
                            weight: '600'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            }
        }
    });

    // Thesis by Advisor (Pie)
    const advisorCtx = document.getElementById('advisorChart').getContext('2d');
    new Chart(advisorCtx, {
        type: 'pie',
        data: {
            labels: ['Batumbakal', 'Gomez', 'Choi', 'Corpuz'],
            datasets: [{
                data: [41.2, 29.4, 14.7, 14.7],
                backgroundColor: [
                    'rgba(66, 133, 244, 0.85)',
                    'rgba(234, 67, 53, 0.85)',
                    'rgba(52, 168, 83, 0.85)',
                    'rgba(251, 188, 4, 0.85)'
                ],
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 12,
                            family: 'Segoe UI'
                        },
                        padding: 12
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });

    //  Booking Status per Month (Stacked Bar)
    const bookingCtx = document.getElementById('bookingChart').getContext('2d');
    new Chart(bookingCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr'],
            datasets: [
                {
                    label: 'Confirmed',
                    data: [9, 8, 5, 6],
                    backgroundColor: 'rgba(66, 133, 244, 0.85)',
                    borderRadius: {
                        topLeft: 0,
                        topRight: 0,
                        bottomLeft: 0,
                        bottomRight: 0
                    }
                },
                {
                    label: 'Request (Pending)',
                    data: [2, 1, 7, 5],
                    backgroundColor: 'rgba(251, 188, 4, 0.85)',
                    borderRadius: 0
                },
                {
                    label: 'Canceled',
                    data: [3, 1, 2, 4],
                    backgroundColor: 'rgba(234, 67, 53, 0.85)',
                    borderRadius: {
                        topLeft: 8,
                        topRight: 8,
                        bottomLeft: 0,
                        bottomRight: 0
                    }
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 12,
                            family: 'Segoe UI'
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 12,
                            family: 'Segoe UI'
                        }
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    max: 20,
                    ticks: {
                        stepSize: 5,
                        font: {
                            size: 11,
                            family: 'Segoe UI'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });
});
