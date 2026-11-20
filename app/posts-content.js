const postsContent = [
  {
    "slug": "lsm_trees",
    "path": "/posts/lsm_trees",
    "title": "Log-Structured Merge Trees (LSM Trees): The Write-Optimized Database Engine",
    "published": "2025-05-30T14:56:03+05:30",
    "date": "May 30, 2025",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Databases",
      "LSM Tree",
      "B-Tree",
      "Data-Structures",
      "RocksDB",
      "Storage Engines"
    ],
    "description": "An in-depth look at LSM Trees, why they excel at write-heavy workloads, and how they differ from traditional B-Trees.",
    "words": 1004,
    "externalUrl": null,
    "preview": "/assets/posts/lsm_trees.svg"
  },
  {
    "slug": "go-select-demystified",
    "path": "/posts/go-select-demystified",
    "title": "Go's select statement: Demystified",
    "published": "2025-05-16T12:08:47+05:30",
    "date": "May 16, 2025",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Golang",
      "Concurrency",
      "Select-Statement",
      "Select"
    ],
    "description": "Real-World Use, Tricky Parts, and Under-the-Hood Magic",
    "words": 941,
    "externalUrl": null,
    "preview": "/assets/posts/go-select-demystified.svg"
  },
  {
    "slug": "serialization-vs-encoding-vs-marshaling",
    "path": "/posts/serialization-vs-encoding-vs-marshaling",
    "title": "Serialization vs Encoding vs Marshalling",
    "published": "2024-11-02T03:08:47+05:30",
    "date": "November 2, 2024",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Serialization",
      "Encoding",
      "Json",
      "Marshalling",
      "Decoding"
    ],
    "description": "key concepts for data handling",
    "words": 418,
    "externalUrl": null,
    "preview": "/assets/posts/serialization-vs-encoding-vs-marshaling.svg"
  },
  {
    "slug": "serialization-at-scale-techniques-for-high-throughput-systems",
    "path": "/posts/serialization-at-scale-techniques-for-high-throughput-systems",
    "title": "Serialization at Scale: Techniques for High-Throughput Systems",
    "published": "2024-10-23T03:08:47+05:30",
    "date": "October 23, 2024",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Serialization",
      "Binary-Format",
      "Scaling",
      "High-Throughput"
    ],
    "description": "A practical guide and introduction to serialization to binary formats",
    "words": 817,
    "externalUrl": null,
    "preview": "/assets/posts/serialization-at-scale-techniques-for-high-throughput-systems.svg"
  },
  {
    "slug": "technical-deep-dive-scaling-go-app",
    "path": "/posts/technical-deep-dive-scaling-go-app",
    "title": "Technical Deep-Dive- Scaling a High-Throughput Go Application",
    "published": "2024-08-06T01:08:47+05:30",
    "date": "August 6, 2024",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Tcp",
      "Linux",
      "Networking",
      "Golang"
    ],
    "description": "\nWhile I was working at Last9, our Go services operated under immense pressure, handling millions of requests per minute. As we scaled, we repeatedly encountered common, yet critical, bottlenecks. This deep-dive shares practical lessons and solutions from those real-world challenges, detailing how we transformed fragile services into resilient, high-throughput systems. We’ll explore issues like:\n\n  1. Request Body Mismatch and TCP Port Exhaustion\n  \n    \n    Link to heading\n  \n\nProblem:\nWhen the client’s Content-Length header didn’t match the actual request body size, the server’s JSON parser failed. Worse, unclosed requests kept TCP connections open, exhausting available ports and causing service outages.",
    "words": 1676,
    "externalUrl": null,
    "preview": "/assets/posts/technical-deep-dive-scaling-go-app.svg"
  },
  {
    "slug": "golang-unbuffered-channels",
    "path": "/posts/golang-unbuffered-channels",
    "title": "Go Unbuffered Channels: Why They Need a Receiver",
    "published": "2024-03-12T12:08:47+05:30",
    "date": "March 12, 2024",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Golang",
      "Concurrency",
      "Channels"
    ],
    "description": "Go Channels 101",
    "words": 443,
    "externalUrl": null,
    "preview": "/assets/posts/golang-unbuffered-channels.svg"
  },
  {
    "slug": "go-concurrency--locks-lock-free-and-everything-in-between",
    "path": "/posts/go-concurrency--locks-lock-free-and-everything-in-between",
    "title": "Go Concurrency: Locks, Lock-free and everything in-between",
    "published": "2023-09-10T12:08:47+05:30",
    "date": "September 10, 2023",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Golang",
      "Concurrency",
      "Synchronization",
      "Gophercon-India",
      "Lock-Free",
      "Locks"
    ],
    "description": "Gophercon India - 2023 Talk",
    "words": 12,
    "externalUrl": "https://last9.io/blog/golang-concurrency-masterclass-by-swati-modi-at-gophercon-2023/",
    "preview": "/assets/posts/go-concurrency--locks-lock-free-and-everything-in-between.svg"
  },
  {
    "slug": "metric-cardinality-counter-in-timeseries-database",
    "path": "/posts/metric-cardinality-counter-in-timeseries-database",
    "title": "How we tame high cardinality in time series databases",
    "published": "2023-06-28T12:08:47+05:30",
    "date": "June 28, 2023",
    "authors": [
      "Swati Modi",
      "Piyush Verma"
    ],
    "tags": [
      "Golang",
      "High-Throughput",
      "Low-Latency",
      "Database",
      "Timeseries",
      "Cardinality",
      "Data-Structures"
    ],
    "description": "A metric cardinality counter for time-series data",
    "words": 12,
    "externalUrl": "https://last9.io/blog/how-to-make-high-cardinality-work-in-time-series-databases-part-1/",
    "preview": "/assets/posts/metric-cardinality-counter-in-timeseries-database.svg"
  },
  {
    "slug": "virtual-background-app",
    "path": "/posts/virtual-background-app",
    "title": "Virtual Background App",
    "published": "2020-08-06T01:08:47+05:30",
    "date": "August 6, 2020",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "Virtual-Backgroud",
      "Realtime",
      "Mediapipe",
      "Zoom-Alike",
      "Google"
    ],
    "description": "Building an app for virtual background",
    "words": 15,
    "externalUrl": "https://towardsdatascience.com/custom-calculators-in-mediapipe-5a245901d595?source=friends_link&sk=ab8f7bee04466662297dd64fa5c7e525",
    "preview": "/assets/posts/virtual-background-app.svg"
  },
  {
    "slug": "google-mediapipe",
    "path": "/posts/google-mediapipe",
    "title": "Getting started with MediaPipe",
    "published": "2020-03-23T01:08:47+05:30",
    "date": "March 23, 2020",
    "authors": [
      "Swati Modi"
    ],
    "tags": [
      "On-Device-ML",
      "Mediapipe",
      "Google",
      "Portrait-Segmentation",
      "Machine Learning",
      "Realtime"
    ],
    "description": "A beginner's guide to getting started on using MediaPipe framework by google",
    "words": 15,
    "externalUrl": "https://blog.gofynd.com/mediapipe-with-custom-tflite-model-d3ea0427b3c1?source=friends_link&sk=cc213a450216f3dbcd44dcd88d14dd5e",
    "preview": "/assets/posts/google-mediapipe.svg"
  }
];
