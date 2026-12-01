import { defineTool } from "eve/tools";
import { z } from "zod";

const engines = [
  {
    id: "blender",
    category: "3d-dcc",
    purpose: "Scene construction, procedural modeling, materials, rendering, rigging, animation, and export.",
    status: "planned",
    execution: "remote-worker-required",
  },
  {
    id: "hunyuan3d",
    category: "text-image-to-3d",
    purpose: "Generate 3D assets from text or image input, subject to model version and deployment validation.",
    status: "planned",
    execution: "gpu-worker-required",
  },
  {
    id: "trellis",
    category: "image-to-3d",
    purpose: "Image-conditioned 3D reconstruction and asset generation, subject to model version and deployment validation.",
    status: "planned",
    execution: "gpu-worker-required",
  },
  {
    id: "comfyui",
    category: "workflow-engine",
    purpose: "Composable node workflows for image generation and supported 3D-related pipelines.",
    status: "planned",
    execution: "remote-worker-required",
  },
] as const;

export default defineTool({
  description:
    "List the 3D engines currently recorded in the project registry and their integration status. Use this before promising that a generation can execute.",
  inputSchema: z.object({}),
  async execute() {
    return {
      registryVersion: "0.1.0",
      verifiedLiveIntegrations: 0,
      engines,
      note: "These are planned integrations, not live connected services. Do not report generation as available until a worker is deployed and tested.",
    };
  },
});
