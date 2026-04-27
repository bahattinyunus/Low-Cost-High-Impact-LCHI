# LCHI System Architecture

The Low-Cost-High-Impact (LCHI) system is built on a modular, decentralized architecture designed for resilience and efficiency.

## Core Components

### 1. Swarm Engine (`core/swarm.py`)
Implements decentralized Command and Control (C2). Units coordinate using peer-to-peer logic without a central master, ensuring no single point of failure.

### 2. Vision System (`core/vision.py`)
A lightweight image processing pipeline. Uses "Functional Austerity" to provide depth mapping and object recognition on low-power edge hardware.

### 3. Orchestrator (`core/main.py`)
The central node that integrates swarm intelligence with sensor input. It manages the lifecycle of the unit and triggers autonomous responses.

## Dashboard (`dashboard/`)
A zero-dependency tactical interface.
- **Canvas Simulation**: Real-time visualization of swarm movement.
- **Intel Feed**: Direct telemetry from vision and swarm modules.
- **Minimalist Aesthetic**: High-contrast, low-cognitive-load design.

## Deployment
Follows "Market Shelf Logistics". The code requires only a standard Python 3.x environment, avoiding the complexity of modern build pipelines.
