
import React, { useState } from 'react';

const GAN_CODE = `import torch
import torch.nn as nn
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import Response
from PIL import Image
import io
import numpy as np

# Hypothetical imports for a VITON-style model
# from models.networks import AliasGenerator, GMM
# from utils.preprocess import get_parsing_and_pose

app = FastAPI()

class VITONPipeline:
    def __init__(self, checkpoint_path: str):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        
        # 1. Load Warping Module (GMM)
        # self.gmm = GMM().to(self.device)
        # self.gmm.load_state_dict(torch.load(f"{checkpoint_path}/gmm.pth"))
        
        # 2. Load Generator Module (TOM)
        # self.generator = AliasGenerator().to(self.device)
        # self.generator.load_state_dict(torch.load(f"{checkpoint_path}/tom.pth"))
        
        print(f"Model loaded on {self.device}")

    def transform_images(self, person_img, garment_img):
        # Preprocessing: Convert to Tensors, normalize, and extract pose/parsing
        # p_tensor = transform(person_img)
        # g_tensor = transform(garment_img)
        # pose, parsing = get_parsing_and_pose(person_img)
        
        with torch.no_grad():
            # Stage 1: Warp the garment to the person's pose
            # warped_garment = self.gmm(g_tensor, pose)
            
            # Stage 2: Generate final image
            # output = self.generator(p_tensor, warped_garment, parsing)
            
            # Dummy output for structure demonstration
            output_tensor = torch.randn(3, 512, 512) 
            return output_tensor

# Initialize pipeline
pipeline = VITONPipeline(checkpoint_path="./checkpoints")

@app.post("/try-on")
async def try_on_endpoint(person: UploadFile = File(...), garment: UploadFile = File(...)):
    # Read files
    p_img = Image.open(io.BytesIO(await person.read())).convert("RGB")
    g_img = Image.open(io.BytesIO(await garment.read())).convert("RGB")
    
    # Run inference
    result_tensor = pipeline.transform_images(p_img, g_img)
    
    # Convert tensor back to image
    result_np = result_tensor.permute(1, 2, 0).cpu().numpy()
    result_np = ((result_np + 1) / 2 * 255).astype(np.uint8)
    result_img = Image.fromarray(result_np)
    
    # Return as response
    img_byte_arr = io.BytesIO()
    result_img.save(img_byte_arr, format='PNG')
    return Response(content=img_byte_arr.getvalue(), media_type="image/png")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
`;

const GANBackendPreview: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(GAN_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">GAN Backend Implementation</h2>
          <p className="text-slate-400">Sample FastAPI structure for custom-hosted VITON/GAN models using PyTorch.</p>
        </div>
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-semibold transition-all active:scale-95"
        >
          {copied ? 'Copied!' : 'Copy FastAPI Template'}
        </button>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-mono text-slate-500">app/main.py</span>
        </div>
        <pre className="p-6 overflow-x-auto text-sm font-mono text-indigo-100 bg-slate-950/50 leading-relaxed">
          {GAN_CODE}
        </pre>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="font-bold text-indigo-400 mb-2">1. Preprocessing</h4>
          <p className="text-xs text-slate-400">Models like VITON need a 'Human Parse' map (segmentation) to know where skin ends and clothes begin.</p>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="font-bold text-violet-400 mb-2">2. GMM Stage</h4>
          <p className="text-xs text-slate-400">The Geometric Matching Module warps the 2D garment to fit the 3D-like pose landmarks.</p>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="font-bold text-emerald-400 mb-2">3. GPU Compute</h4>
          <p className="text-xs text-slate-400">GANs are compute-heavy. Deploying on AWS G4dn or Google Cloud A2 instances is recommended.</p>
        </div>
      </div>
    </div>
  );
};

export default GANBackendPreview;
