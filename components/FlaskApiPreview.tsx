
import React, { useState } from 'react';

const FLASK_CODE = `import os
import secrets
from flask import Flask, request, jsonify, url_for
from werkzeug.utils import secure_filename
from functools import wraps

app = Flask(__name__)

# Configuration
UPLOAD_FOLDER = 'uploads'
RESULTS_FOLDER = 'static/results'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
API_KEY = "your-generated-secure-key-here" # Store in .env in production

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULTS_FOLDER, exist_ok=True)

def require_api_key(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if request.headers.get('x-api-key') != API_KEY:
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return decorated_function

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/try-on', methods=['POST'])
@require_api_key
def try_on():
    if 'person' not in request.files or 'garment' not in request.files:
        return jsonify({"error": "Missing image files"}), 400
        
    person_file = request.files['person']
    garment_file = request.files['garment']

    if person_file and allowed_file(person_file.filename) and \
       garment_file and allowed_file(garment_file.filename):
        
        p_filename = secure_filename(person_file.filename)
        g_filename = secure_filename(garment_file.filename)
        
        p_path = os.path.join(app.config['UPLOAD_FOLDER'], f"user_{p_filename}")
        g_path = os.path.join(app.config['UPLOAD_FOLDER'], f"cloth_{g_filename}")
        
        person_file.save(p_path)
        garment_file.save(g_path)

        # --- AI INFERENCE START ---
        # result_path = ai_model.process(p_path, g_path)
        # Mocking a result for demonstration:
        result_filename = f"result_{secrets.token_hex(8)}.jpg"
        result_url = f"https://your-api.com/static/results/{result_filename}"
        # --- AI INFERENCE END ---

        return jsonify({
            "status": "success",
            "result_url": result_url
        })

    return jsonify({"error": "Invalid file type"}), 400

# --- Security: API Key Generator Utility ---
def generate_new_key():
    return secrets.token_urlsafe(32)

if __name__ == '__main__':
    print(f"Server starting. New security key: {generate_new_key()}")
    app.run(debug=True, port=5000)
`;

const FlaskApiPreview: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(FLASK_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Flask API Backend</h2>
          <p className="text-slate-400">Lightweight Python API for mobile app integration and secure image processing.</p>
        </div>
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
        >
          {copied ? 'Copied to Clipboard!' : 'Copy Flask Code'}
        </button>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-mono text-slate-500">api/server.py</span>
        </div>
        <pre className="p-6 overflow-x-auto text-sm font-mono text-indigo-100 bg-slate-950/50 leading-relaxed">
          {FLASK_CODE}
        </pre>
      </div>

      <div className="mt-8 space-y-4">
        <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-gradient-to-br from-indigo-500/5 to-transparent">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            Security Best Practices
          </h4>
          <ul className="text-sm text-slate-400 space-y-2 list-disc ml-5">
            <li>Never hardcode your API keys. Use <code className="text-indigo-300">python-dotenv</code> to load them from environment variables.</li>
            <li>In production, run Flask behind a production-grade WSGI server like <code className="text-indigo-300">Gunicorn</code>.</li>
            <li>Use <code className="text-indigo-300">HTTPS</code> to ensure the <code className="text-slate-200">x-api-key</code> header is encrypted in transit.</li>
            <li>Implement rate limiting using <code className="text-indigo-300">Flask-Limiter</code> to prevent DDoS attacks on your inference engine.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FlaskApiPreview;
