
const portfolioData = {
    profile: {
      name: "Lemi Kouadio",
      title: "Entry Level Machine Learning Engineer / Data Scientist",
      avatar: "https://placehold.co/400x400/240-5-10/fff?text=AM",
      about: "I'm a passionate Machine Learning Engineer dedicated to solving complex real-world problems through data-driven approaches. My expertise lies in designing scalable architectures, experimenting with state-of-the-art deep learning models, and bringing research into production. I thrive in the intersection of mathematical theory and robust software engineering.",
      expertise: ["Computer Vision", "NLP", "Deep Learning", "Data Science", "PyTorch", "Python", "MLOps"],
      socials: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com"
      }
    },
    projects: [
      {
        id: "real-time-object-detection",
        title: "Real-Time Object Detection",
        shortDescription: "A high-performance object detection system optimized for edge devices.",
        tags: ["Computer Vision", "Real-time Classification", "PyTorch", "Edge AI"],
        problemStatement: "Current high-accuracy object detection models are often too computationally expensive to run on edge devices with limited power and thermal envelopes, restricting their use in remote robotics and drones.",
        systemOverview: "A quantized YOLOv8-based architecture deployed via TensorRT, coupled with a lightweight multi-threading pipeline in C++ and Python to handle concurrent video stream ingestion and inference.",
        approach: "I trained a custom variant of YOLOv8 on a diverse dataset, applying INT8 quantization post-training. I designed the inference engine to utilize asynchronous queuing, ensuring zero frame dropping during processing spikes.",
        techStack: ["PyTorch", "TensorRT", "OpenCV", "Python", "C++", "Docker"],
        githubUrl: "https://github.com/placeholder/real-time-object-detection",
        keyResults: [
          "Achieved 60+ FPS on a standard Nvidia Jetson Nano",
          "Reduced model size by 74% with less than 2% drop in mAP",
          "Successfully deployed in a prototype autonomous drone"
        ],
        challenges: "Balancing the precision loss from quantization was difficult. I had to implement custom calibration sets during the post-training quantization phase to maintain accuracy on small, occluded objects.",
        futureImprovements: "Migrating the pipeline to utilize DeepStream for even tighter hardware integration, and expanding the dataset to cover extreme low-light scenarios.",
        whyItMatters: "Enabling high-performance vision on cheap, low-power hardware democratizes autonomous robotics and smart surveillance.",
        myContribution: "Lead developer. Designed the architecture, curated the dataset, trained the model, and implemented the hardware-accelerated inference pipeline.",
        complexity: "High",
        imageUrl: "https://placehold.co/800x450/1e1e24/fff?text=Object+Detection",
        visualResults: [
          { url: "https://placehold.co/600x400/1e1e24/fff?text=Training+Loss+Curve", caption: "Training vs. Validation Loss over epochs" },
          { url: "https://placehold.co/600x400/1e1e24/fff?text=mAP+Scores", caption: "mAP@0.5 scores across object categories" },
          { url: "https://placehold.co/600x400/1e1e24/fff?text=Inference+FPS", caption: "Inference FPS before and after quantization" },
          { url: "https://placehold.co/600x400/1e1e24/fff?text=Detection+Output", caption: "Sample detection output on edge device" }
        ]
      },
      {
        id: "sentiment-analysis-dashboard",
        title: "Sentiment Analysis Dashboard",
        shortDescription: "Live social media sentiment tracking using transformer models.",
        tags: ["NLP", "Text Classification", "Transformers", "React"],
        problemStatement: "Brands struggle to get immediate, nuanced understanding of public perception during live events or product launches due to the sheer volume of unstructured text data.",
        systemOverview: "A streaming data pipeline that ingests Twitter/X data, processes it through a fine-tuned RoBERTa model, and visualizes the aggregate sentiment metrics on a live React dashboard.",
        approach: "I fine-tuned a RoBERTa base model on a custom dataset of financial and brand-specific tweets. The backend uses FastAPI and Server-Sent Events (SSE) to push predictions to a React frontend powered by Recharts.",
        techStack: ["HuggingFace", "FastAPI", "React", "Recharts", "Kafka", "PostgreSQL"],
        githubUrl: "https://github.com/placeholder/sentiment-analysis",
        keyResults: [
          "Processes over 5,000 tweets per minute with <100ms latency",
          "Achieved 92% F1 score on domain-specific sarcastic text",
          "Built a highly responsive UI that updates seamlessly without freezing"
        ],
        challenges: "Handling rate limits and backpressure during high-traffic spikes (e.g., product launch events) required introducing a Kafka message queue to buffer incoming text streams gracefully.",
        futureImprovements: "Add multi-language support by transitioning to an XLM-RoBERTa backbone and introducing entity-level sentiment breakdown (e.g., liking the product but hating the pricing).",
        whyItMatters: "Provides actionable, immediate intelligence to marketing and PR teams, turning chaotic social media noise into structured insights.",
        myContribution: "Solo project. Handled everything from data scraping and NLP model fine-tuning to the full-stack dashboard implementation.",
        complexity: "Medium",
        imageUrl: "https://placehold.co/800x450/2a1b38/fff?text=Sentiment+Dashboard",
        visualResults: [
          { url: "https://placehold.co/600x400/2a1b38/fff?text=F1+Score+Curve", caption: "F1 Score over fine-tuning steps" },
          { url: "https://placehold.co/600x400/2a1b38/fff?text=Confusion+Matrix", caption: "Confusion matrix on test set" },
          { url: "https://placehold.co/600x400/2a1b38/fff?text=Sentiment+Distribution", caption: "Sentiment distribution in live tweet stream" }
        ]
      },
      {
        id: "3d-scene-reconstruction",
        title: "3D Scene Reconstruction",
        shortDescription: "Generating high-fidelity 3D meshes from sparse 2D image sets using Neural Radiance Fields.",
        tags: ["Computer Vision", "3D Simulation", "NeRF", "CUDA"],
        problemStatement: "Traditional photogrammetry requires hundreds of overlapping images to generate decent 3D models. We need a way to reconstruct complex scenes from sparse views with high accuracy.",
        systemOverview: "An implementation of Instant-NGP (Neural Graphics Primitives) adapted to output exportable mesh formats for use in game engines and VR environments.",
        approach: "I leveraged multi-resolution hash encoding to dramatically speed up the NeRF training process. I then implemented a marching cubes algorithm to extract the density field into a standard OBJ mesh format.",
        techStack: ["PyTorch", "CUDA", "Instant-NGP", "Open3D", "Blender"],
        githubUrl: "https://github.com/placeholder/3d-scene-recon",
        keyResults: [
          "Reduced scene training time from hours to under 5 minutes on a single consumer GPU",
          "Successfully reconstructed reflective and transparent surfaces that fail in traditional photogrammetry",
          "Created an automated pipeline for generating 3D assets from standard smartphone videos"
        ],
        challenges: "Extracting a clean mesh from the neural density field was incredibly noisy. I had to implement custom volumetric filtering and Laplacian smoothing to make the exported meshes usable.",
        futureImprovements: "Integrating Gaussian Splatting for real-time rendering rather than mesh extraction, as it provides better visual fidelity for complex view-dependent effects.",
        whyItMatters: "Dramatically reduces the cost and time of 3D asset creation for AR/VR, gaming, and digital twins.",
        myContribution: "Implemented the custom mesh extraction algorithm and built the automated video-to-3D pipeline.",
        complexity: "Extreme",
        imageUrl: "https://placehold.co/800x450/19323c/fff?text=3D+Reconstruction",
        visualResults: [
          { url: "https://placehold.co/600x400/19323c/fff?text=PSNR+vs+Training+Steps", caption: "PSNR quality metric over training iterations" },
          { url: "https://placehold.co/600x400/19323c/fff?text=Mesh+Comparison", caption: "Traditional photogrammetry vs. NeRF mesh output" },
          { url: "https://placehold.co/600x400/19323c/fff?text=Novel+View+Renders", caption: "Novel view synthesis results" }
        ]
      },
      {
        id: "medical-image-segmentation",
        title: "Medical Image Segmentation",
        shortDescription: "Automated tumor boundary detection in MRI scans using U-Net.",
        tags: ["Computer Vision", "Deep Learning", "U-Net", "Healthcare"],
        problemStatement: "Manual segmentation of brain tumors in MRI scans is incredibly time-consuming and subject to human error, creating bottlenecks in diagnostic workflows.",
        systemOverview: "A deep learning pipeline based on a modified 3D U-Net architecture that ingests multi-modal MRI scans and outputs precise volumetric masks of tumor regions.",
        approach: "I utilized the BraTS dataset to train a 3D U-Net with attention gates. I applied extensive data augmentation (elastic deformations, affine transforms) to prevent overfitting on the small dataset.",
        techStack: ["PyTorch", "MONAI", "NiBabel", "Scikit-Image"],
        githubUrl: "https://github.com/placeholder/medical-segmentation",
        keyResults: [
          "Achieved a Dice Similarity Coefficient of 0.89 on the validation set",
          "Reduced segmentation time per patient scan from ~30 minutes (manual) to <10 seconds",
          "Integrated uncertainty estimation to flag difficult ambiguous scans for human review"
        ],
        challenges: "Severe class imbalance (tumors make up a tiny fraction of the brain volume). I resolved this by utilizing a combined Dice Loss and Focal Loss function, heavily penalizing false negatives.",
        futureImprovements: "Expanding the model to classify sub-regions of the tumor (e.g., edema vs. enhancing core) and optimizing the inference for clinical edge hardware.",
        whyItMatters: "Accelerating the analysis of MRI scans directly improves patient turnaround times and assists radiologists in making more consistent, accurate diagnoses.",
        myContribution: "Conducted all EDA, model architecture design, training, and evaluation. Built the uncertainty estimation module.",
        complexity: "High",
        imageUrl: "https://placehold.co/800x450/243b4a/fff?text=Medical+Segmentation",
        visualResults: [
          { url: "https://placehold.co/600x400/243b4a/fff?text=Dice+Loss+Curve", caption: "Dice Loss over training epochs" },
          { url: "https://placehold.co/600x400/243b4a/fff?text=Accuracy+Plot", caption: "Validation accuracy per epoch" },
          { url: "https://placehold.co/600x400/243b4a/fff?text=Segmentation+Overlay", caption: "Predicted vs. ground-truth tumor mask overlay" },
          { url: "https://placehold.co/600x400/243b4a/fff?text=Uncertainty+Map", caption: "Model uncertainty heatmap on ambiguous scan" }
        ]
      }
    ]
};

export default portfolioData;
  