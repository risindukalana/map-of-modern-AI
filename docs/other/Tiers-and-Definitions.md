## Tier Definitions

* **Tier 1 — Core Primitives & Foundations:** Mathematical building blocks, classical machine learning concepts, historical milestones, internal neural network components, core generative primitives, and foundational scaling principles that everything else depends on.
* **Tier 2 — Model Families, Modalities & Ecosystem:** Complete trained model types across text, reasoning, vision, audio, video, 3D, and robotics, together with the research labs, model families, ecosystem roles, and open-weight versus open-source licensing models that produce and distribute them.
* **Tier 3 — Shaping Behavior (Training, Alignment & Prompting):** Techniques, pipelines, frameworks, and safety interventions that steer raw models into useful, aligned systems—spanning pretraining, fine-tuning, reinforcement learning, synthetic data, compression training, refusal modification, prompt engineering, and structured outputs.
* **Tier 4 — Application Patterns (Context, Knowledge & Protocols):** Architectural layers that connect models to live external information, persistent state, tools, other agents, and user interfaces—including context engineering, RAG pipelines, vector databases, knowledge graphs, agent memory, and interoperability protocols.
* **Tier 5 — Autonomous & Production Systems:** End-to-end operational software, hardware, and governance required to deploy, run, evaluate, and secure AI in the real world—covering autonomous agents, harnesses, coding environments, business automation, inference optimization, local AI, silicon/cloud infrastructure, security, observability, regulation, and industry trends.



---

## Tier 1 — Core Primitives & Foundations

* **1. AI, ML & Deep Learning Foundations (and Historical Lineage)**
* Artificial Intelligence (AI), Machine Learning (ML), Deep Learning (DL), Generative AI, Discriminative Models
* Neural Networks, Artificial Neural Networks (ANN), McCulloch-Pitts Neuron, Perceptron, Turing / Imitation Game, Dartmouth Workshop, ELIZA, AI Winters, Deep Blue
* AlexNet, ImageNet, Convolutional Neural Networks (CNN), ResNet
* Recurrent Neural Networks (RNN), Long Short-Term Memory (LSTM), Gated Recurrent Units (GRU)
* Supervised Learning, Unsupervised Learning, Semi-Supervised Learning, Self-Supervised Learning, Reinforcement Learning (RL)
* Transfer Learning, Representation Learning, Feature Engineering, Classical Tabular ML, XGBoost, scikit-learn
* Backpropagation, Stochastic Gradient Descent, Overfitting, Underfitting, Generalisation (Generalization), Bias-Variance Trade-Off, Regularization, Validation Set, Holdout Set
* Training, Inference, Fine-Tuning


* **2. Tokens, Parameters & Neural Mechanics**
* Tokens, Tokenisation, Byte-Pair Encoding (BPE), SentencePiece, `o200k_harmony`, Vocab Size
* Parameters, Weights, Biases, Tensors, Active Parameters
* Logits, `logit_bias`, Softmax, Temperature, `top_p`, Sampling
* Activations, ReLU, SwiGLU, GeGLU
* Layers, Normalisation, LayerNorm, RMSNorm, Residual Connections, Residual Stream
* Model Checkpoints, Model Variants


* **3. Embeddings & Latent Space**
* Embeddings, Vectors, Latent Space, Representation Space, Matryoshka Representation Learning (MRL), Cosine Similarity, Dot Product


* **4. Attention & The Transformer Architecture**
* Transformer, Attention Mechanism, Self-Attention, Cross-Attention
* Multi-Head Attention (MHA), Grouped-Query Attention (GQA), Multi-Head Latent Attention (MLA), Local/Global Attention, DeepSeek Sparse Attention
* Encoder, Encoder-Only, Decoder, Decoder-Only, Encoder-Decoder Architecture, Asymmetric Causal Encoder-Decoder MoE
* Positional Encoding, Rotary Position Embedding (RoPE)
* Context Window, Long-Context Models


* **5. Sparse & Next-Gen Architectures**
* Dense Models, Mixture of Experts (MoE), Sparse MoE, Router Network, Shared Experts
* Conditional Memory, Engram
* State Space Models (SSM), Mamba
* Multi-Token Prediction (MTP), Latent Reasoning, COCONUT (Chain of Continuous Thought)


* **6. Generative & Vision Primitives**
* Autoregressive Generation
* Diffusion Models, Denoising Diffusion Probabilistic Models (DDPM), Latent Diffusion (LDM), Flow Matching, Denoising, Diffusion Transformers (DiT / MMDiT)
* Variational Autoencoder (VAE), SAME Autoencoder
* Generative Adversarial Network (GAN)
* Vision Transformer (ViT), CLIP, SigLIP 2 (NaFlex)


* **7. Scaling Laws & Foundational Principles**
* Scaling Laws, Kaplan Scaling Laws, Chinchilla Scaling Laws, Test-Time Scaling, Intelligence Scaling, Emergent Abilities, The Bitter Lesson, Continual Learning





---

## Tier 2 — Model Families, Modalities & Ecosystem

* **8. Language Models (Base, Foundation, LLMs & SLMs)**
* Base Models, Foundation Models, Large Language Models (LLMs), Small Language Models (SLMs), Instruction-Tuned Models
* GPT Family (`GPT-1`, `GPT-2`, `GPT-3`, `GPT-3.5`, `InstructGPT`, `GPT-4`, `GPT-4V`, `GPT-4o`, `GPT-5`, `GPT-5.4`, `GPT-6`, `GPT-6 Luna`, `GPT-6.1 Terra`, `GPT-6.2 Sol`, `GPT-6.3 Astra`, `gpt-oss`, `gpt-oss-120b`, `gpt-oss-20b`, `gpt-oss-safeguard`), ChatGPT
* Claude Family (`Claude 3.5 Sonnet`, `Claude 4`, `Claude 5`, `Claude Haiku 5.5`, `Claude Sonnet 5.5`, `Claude Opus 5.5`, `Claude Fable 5 / 5.2`, `Claude Mythos 5.2`)
* Gemini & Gemma Families (`Gemini 3 / 3.1`, `Gemini 4 Argon`, `Gemini 4 Carbon`, `Gemini 4 Hydrogen`, `Gemini 4 Neon`, `Gemma 3`, `Gemma 4 E2B / E4B / 12B / 31B`, `BERT`, `ModernBERT`, `T5`)
* Meta Families (`LLaMA`, `Llama 3`, `Llama 3.1`, `Llama 3.3`, `Llama 4 Scout / Maverick / Behemoth`, `Llama 5 "Avocado"`, `Muse Wonder / Wonder Full`, `Muse Spark / 1.3`, `Muse Spark Open`, `Muse Glimmer 30B`, `Muse Ember / 1.1`)
* DeepSeek Family (`DeepSeekMath`, `DeepSeek-V3 / V3-Base`, `DeepSeek V4 Pro`, `DeepSeek V4.1 Flash`)
* Qwen Family (`Qwen2.5`, `Qwen3`, `Qwen3-Next`, `Qwen3.6`, `Qwen 3.8 Max`, `Qwen 3.8-27B`, `Qwen4-35B-A3B`, `Qwen4-Max`)
* Mistral Family (`Mistral 7B`, `Mixtral`, `Mistral Large 3 / 4`, `Mistral Small 4`, `Ministral 3`, `Codestral`, `Pixtral`, `Magistral`, `Devstral`, `Mistral Vibe` [formerly `Le Chat`], `Mistral Forge`)
* Other Major Families (`Phi-4`, `Aion 2.3B`, `MAI-Thinking-1`, `MAI-Code-2 / 2.1`, `Grok-1`, `Grok 4.6`, `Grok 4.7`, `Command A`, `Command A+`, `Nemotron 3`, `Nemotron 3.5 Super VL`, `Amazon Ergo`, `Amazon Nova 2`, `Inkling`, `Inkling 2`, `Kimi K2 / K3 / K3.1 Pro`, `GLM-5`, `GLM-5.3`, `GLM-5.3-Flash`, `MiniMax M3 / M3.1 Flash`, `Xiaomi MiMo-V2.6-Pro`, `Doubao-Seed-2.1`, `Jamba 1.5`, `OLMo`, `Sarvam 105B`, `LongCat`, `Flung 8B`)


* **9. Reasoning Models, Diffusion LLMs & Decision Models**
* Reasoning Models (LRMs), Extended Thinking, Adaptive Thinking, Test-Time Compute (TTC), Inference-Time Scaling, `o1`, `o1-preview`, `o3`, `DeepSeek-R1`, `DeepSeek-R1-Zero`
* Diffusion Language Models (dLLMs), Block Diffusion, `Mercury`, `Mercury Coder`, `Mercury 3`, `Mercury Voice`, `Gemini Diffusion`, `LLaDA`, `DiffusionGemma`
* Decision Models ("System One" Models), `Jev`, `Laya`, `OpenAI Decisions API`, `Microsoft Decision 1.1`


* **10. Vision & Image Generation Models**
* Computer Vision, Image Classification, Object Detection, Object Segmentation, Semantic Segmentation, Instance Segmentation, Promptable Concept Segmentation, Image Captioning, Image Embeddings, Segment Anything (`SAM 1`, `SAM 2`, `SAM 3`), `Mage-VL`
* Text-to-Image (T2I), Image-to-Image (Img2Img), Inpainting, Outpainting, Upscaling, Super Resolution, Image Conditioning, Negative Prompts, Samplers, Schedulers, Classifier-Free Guidance (CFG), Seed, Fine-Tuned Checkpoints, LoRA for Image Generation, ControlNet
* `DALL·E`, `DALL·E 2`, `DALL·E 3`, `GPT Image` (`2.5`, `2.6` / `Sunburst` / `Flare`), `Nano Banana` (`2`, `3`, `Pro`), `Midjourney` (`V1–V9`, `V8.2`, `V9`), `Stable Diffusion` (`SDXL`, `SD 3.5`), `FLUX` (`FLUX.1 schnell / dev`, `FLUX 2 / klein`, `FLUX Kontext`, `FLUX 3 / 3.1 Image`), `Qwen Image`, `Seedream 4.5`, `Ideogram 4`, `Adobe Firefly 5`, `MAI-Image-2.7`, `Grok Imagine Image 2.0`, `SynthID`


* **11. Audio, Speech, Voice & Music AI**
* Speech-to-Text (STT), Automatic Speech Recognition (ASR), Text-to-Speech (TTS), Speech Synthesis, Voice Cloning, Voice Conversion, Speaker Diarization, Speech Translation, Audio Generation, Music Generation
* Audio-to-Audio Models, Real-Time Audio Models, Full-Duplex Voice, Cascade Architecture (Voice), Voice Agents, Barge-In, Voice Activity Detection (VAD), `Silero VAD`, `Smart Turn`, `Pipecat`, `LiveKit Agents`
* Phonemes, Waveforms, Spectrograms, Vocoders, Codec Models (`Mimi`), Audio Tokens
* `Whisper` (`whisper-1`), `tts-1`, `GPT-Live 1`, `OpenAI Realtime 2.1`, `Gemini 4 Live`, `ElevenLabs` (`Eleven v4`, `Flash`, `Scribe v3`, `Music v2`), `Voxtral 3` (`Voxtral Mini Transcribe Realtime 3`, `Voxtral TTS 3`, `Voxtral Small`), `MAI-Voice-2.1`, `MAI-Transcribe-2.5`, `MAI-Realtime-1`, `Grok Voice 3.0`, `Gradium` (`Phonon 31M`), `Kyutai` (`Pocket TTS`, `Moshi`), `Kokoro-82M`, `Qwen3-TTS`, `Orpheus TTS`, `Resemble AI Chatterbox`, `Suno 5.5` (`Suno Studio`), `Udio`, `Stable Audio 3.0`


* **12. Video, 3D, World Models & Physical AI**
* Text-to-Video (T2V), Image-to-Video (I2V), Video-to-Video (V2V), Video Diffusion, Video Understanding, Temporal Consistency, Frame Generation, Video Upscaling, Motion Generation
* `Sora`, `Sora 2`, `Gemini Omni 1.2 Flash`, `Veo 3.1`, `Kling 3.0 / 4.0`, `Seedance 2.0 / 2.5`, `Wan 2.x / 3.0`, `FLUX 3 Video`, `Runway` (`Gen-2`, `Gen-4.5`, `Aleph 2`), `LTX-2.5`, `MiniMax H3` (`Hailuo 3.0`), `Grok Imagine Video 1.5`
* 3D Generative Models, 3D Reconstruction, Neural Radiance Fields (NeRF), Instant-NGP, 3D Gaussian Splatting (3DGS), `TRELLIS 2`, `TripoSR`, `Tripo AI`, `Hunyuan3D 2.1`, `Meshy`, `Rodin`
* Spatial Intelligence, World Models, World Foundation Models (WFM), Embodied AI, Embodied Intelligence, Physical AI, Robotics Foundation Models, Vision-Based Control, Vision-Language-Action (VLA), World Action Models (WAM)
* `Genie 3`, `Genie 4`, `World Labs Marble`, `NVIDIA Cosmos 3`, `Meta V-JEPA 2`, `DreamerV3`, `MuZero`, `Alpamayo`, `Isaac GR00T` (`N1.7`, `GR00T 2` / `DreamZero`), `Physical Intelligence π0.7`, `Gemini Robotics 1.5`, `Figure AI Helix`, `FLUX 3 Action`, `OpenVLA`, `Mistral Crash Dynamics`


* **13. Multimodal & Omni Models**
* Vision Language Models (VLMs), Multimodal Models, Multimodal AI, Native Multimodality, Omni Models, `Phi-4-Reasoning-Vision`, `ColPali`


* **14. Model Providers, Labs & Ecosystem Roles**
* Model Developers, Research Labs, Model Providers, First-Party API Providers, Third-Party Inference Providers, Model Hosts, Cloud Providers, Hyperscalers, Model Aggregators, Model Routers, Model Marketplaces, Model Repositories, Model Cards
* `OpenAI`, `Anthropic`, `Google DeepMind`, `Meta AI` / `Meta Superintelligence Labs (MSL)`, `Microsoft AI`, `SpaceXSI` (formerly `xAI`), `DeepSeek`, `Alibaba (Qwen)`, `Mistral AI`, `Cohere`, `Aleph Alpha`, `NVIDIA`, `Hugging Face`, `Stability AI`, `Midjourney`, `Black Forest Labs (BFL)`, `Perplexity`, `AI21 Labs`, `Zhipu AI (Z.ai)`, `Moonshot AI`, `MiniMax`, `Xiaomi`, `ByteDance`, `Amazon (AWS)`, `Thinking Machines Lab`, `Allen AI`, `Inception Labs`, `TypeSafe AI`, `Convai`, `Kuaishou`, `Lightricks`, `Runway`, `Tencent`, `World Labs`, `Physical Intelligence`, `Figure AI`, `Manus AI`, `Cognition`
* `Hugging Face Hub` (`Spaces`, `Datasets`, `Container Repos`), `Kaggle Models`, `CivitAI`, `Ollama Library`, `Replicate`


* **15. Open Source AI vs. Open Weights & Licensing**
* Open Source AI, Open Source AI Definition (`OSAID 1.0`), Open Weights, Open-Weight Model Publishers, Open-Source AI Projects, Closed-Weight Models, Proprietary Models, Openwashing, Data Information (`Dolma`), Apache 2.0 / MIT Licenses, Custom Commercial & Regional Licenses (`Llama Community License`, `Stability Community License`, `Kommunity License`)





---

## Tier 3 — Shaping Behavior (Training, Alignment & Prompting)

* **16. Pretraining, Post-Training & Fine-Tuning**
* Pretraining, Continued Pretraining, Continued Training, Mid-Training, Post-Training
* Supervised Fine-Tuning (SFT), Instruction Tuning, Full Fine-Tuning, Fine-Tuning Locally, Catastrophic Forgetting
* Parameter-Efficient Fine-Tuning (PEFT), LoRA (Low-Rank Adaptation), Multi-LoRA, QLoRA (Quantized LoRA), Adapters
* Gradient Checkpointing, Uncontaminated Packing


* **17. Preference Alignment & Reinforcement Learning**
* Alignment, Safety Alignment, Safety Training, Alignment Tax
* Reinforcement Learning from Human Feedback (RLHF), Proximal Policy Optimization (PPO), Reward Models, Reward Hacking, Preference Datasets
* Reinforcement Learning from AI Feedback (RLAIF), Constitutional AI (CAI), Deliberative Alignment
* Direct Preference Optimization (DPO), SimPO, KTO, ORPO
* Reinforcement Learning with Verifiable Rewards (RLVR), Group Relative Policy Optimization (GRPO), Dr. GRPO, GSPO, ARPO, ProRL, Dynamic sAmpling Policy Optimization (DAPO), Verifier Gaming


* **18. Synthetic Data, Distillation, QAT & Model Merging**
* Synthetic Data, Data Flywheels, Grounded Self-Play (`SPICE`), Model Collapse, Mode Collapse
* Knowledge Distillation, Model Distillation, Off-Policy Distillation, On-Policy Distillation
* Quantization-Aware Training (QAT), Quantization-Aware Distillation (QAD)
* Model Merging, Checkpoint Merging, Model Soups, SLERP, TIES-Merging, DARE, Task Arithmetic, Passthrough Merging
* Test-Time Training (TTT), `Titans`


* **19. Deep Learning & Fine-Tuning Frameworks**
* `PyTorch` (`torch.compile`), `TensorFlow` (`TFX`, `TF Serving`), `Keras 3`, `JAX`, `Flax`, `XLA`, `ONNX`, `ONNX Runtime`, `ONNX Runtime Web`, `LiteRT` (formerly `TensorFlow Lite`), `OpenVINO`
* `Hugging Face Transformers (v5)`, `PEFT`, `TRL`, `Diffusers`
* `Unsloth`, `Unsloth Studio / Desktop`, `Unsloth Dynamic Quantization`
* `LLaMA-Factory`, `Axolotl`, `verl`, `OpenRLHF`, `MergeKit`, `DeepSpeed`, `FSDP`, `Thinking Machines Tinker`, `Amazon Nova Forge`


* **20. Model Safety Behaviour, Refusals & Abliteration**
* Censored Models, Uncensored Models (`Dolphin`), Unaligned Models
* Abliteration, Abliterated Models (`OBLITERATED`), Model Refusals, Refusal Behaviour, Refusal Direction, Model Steering, KL Divergence


* **21. Prompt Engineering & Reasoning Patterns**
* Prompt Engineering, System Prompts, Developer Prompts, User Prompts, Prompt Templates
* Zero-Shot Prompting, One-Shot Prompting, Few-Shot Prompting, In-Context Learning
* Chain-of-Thought (CoT), Tree of Thoughts (ToT), ReAct (Reason + Act)
* Prompt Debt


* **22. Structured Outputs & Declarative Prompting**
* Structured Outputs, JSON Mode, Constrained Decoding, `Pydantic`, `Zod`
* `DSPy` (`MIPROv2`, `GEPA`, `SIMBA`), `Vercel AI SDK`





---

## Tier 4 — Application Patterns (Context, Knowledge & Protocols)

* **23. Context Engineering & Context Management**
* Context Engineering (`Write`, `Select`, `Compress`, `Isolate`), Context Window Management
* Context Rot, Lost-in-the-Middle Problem, Context Compaction, Tool Result Clearing, Retrieval-Augmented Context


* **24. Retrieval-Augmented Generation (RAG) Pipelines**
* Retrieval-Augmented Generation (RAG), Naive RAG, Advanced RAG, Agentic RAG, GraphRAG, Self-RAG, Corrective RAG (CRAG), Parent-Child RAG, Contextual Retrieval, Multimodal RAG
* Document Ingestion, Document Parsing (`LlamaParse`, `Mistral OCR 4.1`, `IBM Docling`), Chunking, Chunk Overlap, Indexing, Retrieval Pipelines, Context Injection, Grounded Generation
* Query Expansion, HyDE (Hypothetical Document Embeddings)
* `LangChain`, `LlamaIndex` (`LlamaHub`, `LlamaCloud`), `Haystack` (`deepset`, `Hayhooks`), `RAGFlow`


* **25. Vector Databases, Search & Knowledge Graphs**
* Embedding Models, Bi-Encoders (`Qwen3-Embedding`, `BGE-M3`, `Microsoft Harrier`, `Voyage 4`, `Cohere Embed 5`, `OpenAI text-embedding-3`, `Gemini Embedding 2`)
* Vector Search, Similarity Search, Semantic Search, Dense Retrieval
* Keyword Search, Sparse Retrieval, BM25 (Best Matching 25), Hybrid Search, Reciprocal Rank Fusion (RRF)
* Re-Ranking, Cross-Encoders (`Cohere Rerank 5`, `Voyage rerank-3`, `Qwen3-Reranker`, `MiniLM`)
* Metadata Filtering, Access-Filtered Retrieval (RBAC / ACLs), ACORN, Approximate Nearest Neighbor (ANN) Indexes, HNSW, IVF, IVF-PQ, DiskANN, CAGRA
* Vector Databases, Vector Stores, Conventional / Relational Databases: `pgvector`, `pgvectorscale`, `Qdrant`, `Pinecone`, `Weaviate`, `Milvus`, `Zilliz Cloud`, `Turbopuffer`, `Chroma`, `LanceDB`, `OpenSearch`, `Supabase`, `Neon`
* Knowledge Graphs, Graph Databases, Temporal Knowledge Graphs, `Neo4j`, `FalkorDB`


* **26. AI Agent Memory Systems**
* Memory, Memory Systems, Working Memory, Long-Term Memory, Episodic Memory, Semantic Memory, Procedural Memory, CoALA Cognitive Taxonomy, Sleep-Time Compute
* `Mem0`, `LangMem`, `Zep`, `Graphiti`, `Cognee`, `Sentra`, `Letta` (formerly `MemGPT`), `MemOS`


* **27. Tool Calling, APIs & Interoperability Protocols (MCP & A2A)**
* Tool Calling, Function Calling, Programmatic Tool Calling, Tool Discovery, Tool Search, Tool Selection, Tool Execution, Structured Tool Responses
* APIs, SDKs, Plugins, OpenAPI, JSON-RPC 2.0, Webhooks, OAuth, OAuth 2.1, mTLS, SSE, WebSockets, gRPC, `stdio`, Streamable HTTP
* Agentic AI Foundation (`AAIF`, Linux Foundation)
* Model Context Protocol (`MCP`), MCP Hosts, MCP Clients, MCP Servers, MCP Tools, MCP Resources, MCP Prompts, Elicitation, MCP Apps, Stateless MCP Specification (2026-07-28)
* Agent2Agent Protocol (`A2A`), Signed Agent Cards (`/.well-known/agent-card.json`), Tasks, Artifacts
* `ACP` (Disambiguation: `IBM Agent Communication Protocol` vs. `Zed Agent Client Protocol`)
* `WebMCP`, `AP2` (Agent Payments Protocol), `UCP` (Universal Commerce Protocol), `x402`, Computer Use Protocols, Browser Automation (`Playwright MCP`), Language Server Protocol (`LSP`)


* **28. Agent UI, Repository & Skill Standards**
* `AG-UI` (Agent-User Interaction Protocol), `CopilotKit`, `A2UI` (Agent-to-User-Interface), Generative UI
* `AGENTS.md`, `CLAUDE.md`, `.cursorrules`
* Agent Skills (`SKILL.md`), Progressive Disclosure
* `SOUL.md`, `TOOLS.md`, `MEMORY.md`, `HEARTBEAT.md`
* `llms.txt`, `llms-full.txt`, `robots.txt`





---

## Tier 5 — Autonomous & Production Systems

* **29. AI Agents & Multi-Agent Orchestration**
* Chatbot, AI Agents, Agentic AI, Agentic Workflows, Autonomous Agents, Multi-Agent Systems, Agent Orchestration, Agent Loops, Ralph Loop (Ralph Wiggum Loop)
* Planning, Planning and Execution Loops, Reflection, Self-Correction, Delegation, Subagents, Supervisor Agents, Coordinator Agents, Swarm Agents, Generator-Evaluator Loop
* `LangGraph` (`Deep Agents`), `CrewAI` (`Crews`, `Flows`), `Microsoft Agent Framework (MAF)`, `AutoGen`, `AG2`, `Semantic Kernel`, `OpenAI Agents SDK`, `Claude Agent SDK`, `Google ADK`, `AWS Strands`, `PydanticAI`, `Mastra`, `smolagents`, `OpenClaw` (`Paperclip`), `AI21 Maestro`, `Grok Bot 1.0`, `Amazon Nova Act`, `OpenHands`


* **30. Agent Harnesses, Sandboxing & Computer Use**
* Agent Harnesses, Harness Engineering (`Agent = Model + Harness`), Agent Runtime, Agent Execution Environment, `DeepSeek Harness`
* Computer Use, Computer-Use Agents, Browser Use, Browser Agents, AI Browsers (`Comet`, `Dia`, `Atlas`, `Chrome Auto Browse`), Code Execution
* Sandboxing, MicroVM Sandboxes vs. Containers, `E2B`, `Modal Sandboxes`, `Docker Sandboxes`, `AWS Bedrock AgentCore Runtime V2`, `GKE Agent Sandbox`, `Cloudflare Sandboxes`
* Human-in-the-Loop (HITL), Approval Gates


* **31. AI Coding, AI IDEs & Software Engineering**
* AI Coding Assistants, AI IDEs, Code Completion, Code Generation, Codebase Understanding, Repository Indexing, Context Windows for Codebases, Code Retrieval, AI Pair Programming, Multi-File Editing, Automated Testing, AI Debugging, AI Code Review, AI Refactoring
* Autonomous Coding Agents, Agentic Coding, Agentic Engineering, Spec-Driven Development (SDD), Vibe Coding, Prompt-to-App, AI Software Engineering, Coding Harnesses, Terminal Agents, Agentic Software Development Environments
* `Claude Code` (`Agent Teams`), `OpenAI Codex` (Disambiguation: Legacy 2021 API vs. Modern `Codex CLI`, `Codex Cloud`, `Codex App`), `Grok Build` (formerly `Cursor` / `Anysphere`, `Agents Window`), `GitHub Copilot` (`Agent Mode`, `Cloud Agent`, `GitHub Spec Kit`), `Devin Desktop` (formerly `Windsurf`, `Cascade`, `SWE-1.5`), `Google Antigravity` (`Antigravity CLI`, retired `Gemini CLI`, `Jules`), `Amazon Kiro` (replaced `Amazon Q Developer CLI`), `OpenCode`, `Cline`, `Kilo Code`, `Roo Code` (shut down), `Aider`, `Continue`, `Phind` (shut down)
* `Lovable`, `Bolt.new` (`StackBlitz`, `WebContainers`), `v0 by Vercel`, `Replit Agent`, `Emergent`


* **32. AI Automation, Workflows & RPA**
* Workflow Automation, AI Automation, Agentic Automation, No-Code AI, Low-Code AI, Visual Workflow Builders, Event-Driven Automation, Trigger-Based Workflows, API Orchestration, AI Workflow Nodes, Human-in-the-Loop Automation
* Business Process Automation (BPA), Robotic Process Automation (RPA), Intelligent Automation, AI Employees, Digital Workers
* `n8n` (Sustainable Use License), `Zapier` (`Zapier Agents`, `Zapier MCP`), `Make` (formerly `Integromat`), `Dify`, `Langflow`, `Flowise` (EOL), `UiPath` (`UiPath Maestro`), `Automation Anywhere` (`Process Reasoning Engine`)


* **33. Inference Mechanics & Performance Optimization**
* Inference, Model Serving, Serving, Prompt Prefill / Prefill Phase, Decode Phase, Chunked Prefill
* KV Cache (Key-Value Cache), Prefix Caching, PagedAttention, RadixAttention
* Time to First Token (TTFT), Time Per Output Token (TPOT), Inter-Token Latency (ITL), Tokens Per Second
* Batch Inference, Continuous Batching (In-Flight Batching)
* Prefill-Decode (PD) Disaggregation, `NIXL`, `Mooncake`
* FlashAttention (`FA2`, `FA3`, `FA4`, `CuTeDSL`), Marlin Kernels
* Speculative Decoding (`EAGLE-3`, `MTP`, `DFlash`, `DSpark`), Best-of-N Sampling
* Distributed Inference, Distributed Training, Model Sharding, Model Parallelism, Tensor Parallelism (TP), Pipeline Parallelism (PP), Expert Parallelism (EP)


* **34. Quantization, Serving Engines, Local AI & Gateways**
* Quantization, Post-Training Quantization (PTQ), `FP16`, `BF16`, `FP8`, `INT8`, `INT4`, `NF4`, `MXFP4`, `NVFP4`, `GGUF` (`GGML`, `K-quants`, `Q4_K_M`, `I-quants`), `GPTQ`, `GPTQModel`, `AutoGPTQ`, `AWQ`, `AutoAWQ`, `EXL2`, `EXL3`, `llm-compressor`, `Safetensors`, Pickle Serialization (`.bin`/`.pt`), Pruning (Structured & Unstructured), Sparsity (`2:4` Structured Sparsity)
* Inference Engines, Inference Servers: `vLLM`, `SGLang` (`RadixArk`), `TensorRT-LLM`, `Triton` (Disambiguation: `OpenAI Triton` GPU Language vs. `NVIDIA Triton Inference Server` / `Dynamo-Triton`), `Hugging Face TGI` (maintenance mode)
* Local AI, Local LLMs, Self-Hosted AI, On-Device AI, Edge AI, Model Loading, CPU Inference, CPU-Based Inference, GPU Inference, Offloading (CPU / RAM / SSD), VRAM, RAM Requirements, GPU Compatibility
* Local Runners & Workbenches: `llama.cpp` (`llama-server`), `MLX`, `Ollama` (`OLLAMA_NO_CLOUD`), `LM Studio` (`llmster`), `Jan`, `Open WebUI`, `AnythingLLM`, `Docker Model Runner`
* Local Image-Generation Interfaces & Workflows: `ComfyUI`, `Automatic1111 (A1111)`, `Forge`, `Forge Neo`, `InvokeAI`, `Draw Things`, Workflows, Extensions / Custom Nodes
* AI Gateways & Routers: `LiteLLM`, `OpenRouter`, `Portkey`, `Vercel AI Gateway`, `Opper`, `AWS Bedrock Gateway`


* **35. Hardware Silicon, Interconnects & Cloud GPU Infrastructure**
* GPU, CPU, NPU, TPU, ASIC, LPU, Tensor Cores
* `CUDA`, `ROCm`, `Apple Metal / MPS`, `Intel XPU`
* HBM (`HBM3`, `HBM3e`, `HBM4`), Memory Bandwidth, FLOPS, TFLOPS, PFLOPS, TOPS, MIG (Multi-Instance GPU)
* Data Centres, GPU Clusters (`Colossus`), High-Speed Interconnects, `NVLink`, `InfiniBand`, `ConnectX-8`, `AWS EFA`
* `NVIDIA` (`Hopper H100 / H200`, `Blackwell B200 / GB200 NVL72`, `Blackwell Ultra B300 / GB300 NVL72`, `Vera Rubin`, `Rubin Ultra`, `Feynman`), `AMD` (`Instinct MI355X`, `MI455X Helios`, `Ryzen AI 400`), `Google TPU v7 Ironwood`, `AWS Trainium3 / Trainium3SR / Trainium4`, `Groq LPU` (`GroqCloud`), `Cerebras CS-3`, `Qualcomm Snapdragon X2 Elite`, `Intel Panther Lake / Core Ultra Series 3`, `Apple Silicon M5 Pro / Max` (`Apple Neural Engine`)
* Containerisation, `Docker`, `Kubernetes`, `KServe`, `llm-d`, Model Deployment, Cloud GPU, Edge Computing, Serverless Inference, Serverless GPU Inference
* `AWS Bedrock`, `Google Cloud Vertex AI`, `Microsoft Foundry` (Azure), `Oracle Cloud`, `CoreWeave`, `Lambda`, `Spheron`, `RunPod`, `Nebius`, `Modal`, `Baseten` (`Truss`), `Together AI`, `Fireworks AI`, `DeepInfra`, `Subconscious`, `fal.ai` (`FlashPack`), `Cloudflare Workers AI`, `Replicate`


* **36. Evaluation, Benchmarks & Observability**
* Hallucinations, Grounding, Faithfulness, AI Evaluation, Agent Evaluation, Evals, `pass@1`, `pass^k`, LLM-as-a-Judge, Benchmark Contamination
* Benchmarks: `MMLU`, `MMLU-Pro`, `HumanEval`, `SWE-bench` (`Verified` vs. `Pro`), `SWE-sweep`, `GPQA`, `GPQA Diamond`, `Humanity's Last Exam (HLE / HLE-Diamond)`, `ARC-AGI-2`, `ARC-AGI-3`, `FrontierCode 2.0`, `FrontierMath`, `Terminal-Bench 4.0 / 4.1`, `OSWorld / OSWorld 2.0`, `LiveCodeBench`, `τ-bench / τ²-bench / τ³-bench`, `MCP-Atlas`, `LMArena` (`Arena.ai` / `LMSYS Chatbot Arena`), `METR Time Horizons (TH2)`, `Gray Swan`, `MLPerf`, `GraphWalks`, `LVBench`, `RiemannBench`, `Agents' Last Exam`, `AutomationBench`
* AI Observability, LLMOps, Tracing, `OpenTelemetry (OTel GenAI)`, `OpenInference`, `Langfuse`, `LangSmith`, `Braintrust`, `Arize Phoenix / AX`, `Confident AI (DeepEval)`, `W&B Weave`, `MLflow`, `Comet Opik`, `Datadog LLM`, `Helicone`, `Agnost AI`


* **37. AI Security, Guardrails, Interpretability & Governance**
* Prompt Injection (Direct & Indirect), Jailbreaks, Jailbreaking, Adversarial Attacks, Adversarial Prompting, Red Teaming
* Data Poisoning, Model Poisoning, Memory Poisoning, Model Extraction, Slopsquatting, Supply Chain Security, AI Bill of Materials (AIBOM)
* `OWASP Top 10 for LLM Applications (2026)` (`LLM01 Prompt Injection`, `LLM02 Sensitive Information Disclosure`, `LLM03 Excessive Agency`, `LLM04 Supply Chain`, `LLM05 Data and Model Poisoning`, `LLM06 Unbounded Consumption`, `LLM07 Misinformation`, `LLM08 Hidden Context Exposure`, `LLM09 Vector and Embedding Weaknesses`, `LLM10 Improper Output Handling`)
* `OWASP Top 10 for Agentic Applications (2026)` (`ASI01 Agent Goal Hijack`, `ASI02 Tool Misuse & Exploitation`, `ASI03 Identity & Privilege Abuse`, `ASI04 Agentic Supply Chain Vulnerabilities`, `ASI05 Unexpected Code Execution`, `ASI06 Memory & Context Poisoning`, `ASI07 Insecure Inter-Agent Communication`, `ASI08 Cascading Failures`, `ASI09 Human-Agent Trust Exploitation`, `ASI10 Rogue Agents`)
* Guardrails, Content Filters, Content Moderation, `NVIDIA NeMo Guardrails`, `Nemotron 3.5 Content Safety`, `Lakera Guard`
* Explainability, Interpretability, Mechanistic Interpretability, Sparse Autoencoders (`SAEs`), `Gemma Scope 2`, Cross-Layer Transcoders, Activation Patching, Attribution Graphs, Superposition, Alignment Faking, Emergent Misalignment, Scheming
* Responsible AI, AI Governance, Data Provenance, Privacy, Copyright and Training Data (`Bartz v. Anthropic`, `NYT v. OpenAI & Microsoft`, `NYT v. SpaceXSI`, `Andersen v. Stability AI`, `Getty Images v. Stability AI`, `Munich GEMA Ruling`)
* AI Regulations & Standards: `EU AI Act` (`Digital Omnibus Reg. 2026/1744`, `Article 50`, `Annex I`, `Annex III`), `US Federal AI Policy` (`EO 14179`, `EO 14319`, `EO 14365`, `America's AI Action Plan`, `White House Legislative Framework`), `California SB 53`, `California CCPA ADMT`, `Colorado SB 26-189`, `Illinois HB 3773`, `South Korea AI Basic Act`, `India AI Content Labeling`, `India DPDP Rules`, `ISO/IEC 42001`, `NIST AI RMF`, `SR 26-2`, `NAIC`


* **38. Emerging Trends, Inference Economics & Industry Buzzwords**
* Inference Economics, Jevons Paradox, Tokenmaxxing, Efficiencymaxxing, Service-as-Software
* Deep Research, AI Search (`ChatGPT Search`, `Google AI Mode`, `Perplexity Computer`), Generative Engine Optimization (GEO), Answer Engine Optimization (AEO)
* Autoresearch, Recursive Self-Improvement, Dark Factory
* AI Slop, Workslop, Slop Grenade, `AI;DR`
* Ambient AI, Personal AI, AI-Native, AI-Native Applications, AI-Native Companies, AI Operating Systems (AI OS), Agent Washing, AI Washing
* Pace the Frontier, Artificial General Intelligence (AGI), Artificial Superintelligence (ASI), Superintelligence