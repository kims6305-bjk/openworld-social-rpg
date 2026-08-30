// NPC 초상화 생성기 — ComfyUI API (DreamShaper 8, 르네상스 초상화 스타일)
// 사용: node scripts/gen_portraits.mjs  → public/portraits/*.png 생성
import { writeFileSync } from 'node:fs';
import { mkdirSync } from 'node:fs';

const BASE = 'http://127.0.0.1:8188';
import { fileURLToPath } from 'node:url';
const OUT = fileURLToPath(new URL('../public/portraits/', import.meta.url));
mkdirSync(OUT, { recursive: true });

const NEG = 'lowres, bad anatomy, deformed hands, extra fingers, blurry, cartoon, anime, 3d render, modern clothing, text, watermark, frame';

const NPCS = [
  { id: 'giovanni',     prompt: 'renaissance oil painting portrait of a florentine banker nobleman, 55 years old, stern wise face, gray short beard, dark red velvet robe, gold chain of office, palazzo interior background, bust composition, highly detailed' },
  { id: 'brunelleschi', prompt: 'renaissance oil painting portrait of an architect, middle aged man, intelligent focused eyes, dark blue work tunic, holding brass compass, cathedral construction scaffolding background, bust composition, highly detailed' },
  { id: 'lucrezia',     prompt: 'renaissance oil painting portrait of a noblewoman, elegant purple silk dress, pearl necklace, braided auburn hair, gentle proud expression, window light, bust composition, highly detailed' },
  { id: 'lorenzo',      prompt: 'renaissance oil painting portrait of a young swordsman, cheerful rugged man, brown leather doublet, sword pommel visible, training yard background, bust composition, highly detailed' },
  { id: 'ugo',          prompt: 'renaissance oil painting portrait of a bank clerk, middle aged man, small spectacles, dark grey robe, holding a leather ledger book, serious expression, candlelight, bust composition, highly detailed' },
  { id: 'rinaldo',      prompt: 'renaissance oil painting portrait of an arrogant nobleman rival, black and crimson doublet, thin mustache, cunning cold expression, dark hallway background, bust composition, highly detailed' },
  { id: 'marta',        prompt: 'renaissance oil painting portrait of a friendly apothecary woman, green dress with apron, warm smile, herbs and glass bottles on shelf background, bust composition, highly detailed' },
  { id: 'thorvald',     prompt: 'renaissance oil painting portrait of a blacksmith, burly bearded man, leather apron, soot on cheek, glowing forge fire background, bust composition, highly detailed' },
  { id: 'giannoti',     prompt: 'renaissance oil painting portrait of a monk scholar, purple vestments, holding an old book, serene wise face, temple columns background, bust composition, highly detailed' },
];

function buildWorkflow(id, prompt) {
  return {
    '3': { class_type: 'KSampler', inputs: { seed: Math.floor(Math.random() * 1e9), steps: 24, cfg: 7, sampler_name: 'euler', scheduler: 'normal', denoise: 1, model: ['4', 0], positive: ['6', 0], negative: ['7', 0], latent_image: ['5', 0] } },
    '4': { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: 'DreamShaper_8_pruned.safetensors' } },
    '5': { class_type: 'EmptyLatentImage', inputs: { width: 512, height: 768, batch_size: 1 } },
    '6': { class_type: 'CLIPTextEncode', inputs: { text: prompt, clip: ['4', 1] } },
    '7': { class_type: 'CLIPTextEncode', inputs: { text: NEG, clip: ['4', 1] } },
    '8': { class_type: 'VAEDecode', inputs: { samples: ['3', 0], vae: ['4', 2] } },
    '9': { class_type: 'SaveImage', inputs: { images: ['8', 0], filename_prefix: `portrait_${id}` } },
  };
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function genOne(id, prompt) {
  const res = await fetch(`${BASE}/prompt`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: buildWorkflow(id, prompt), client_id: 'portrait-gen' }),
  });
  if (!res.ok) throw new Error(`/prompt ${res.status}: ${await res.text()}`);
  const { prompt_id } = await res.json();
  // 대기
  for (let i = 0; i < 120; i++) {
    await sleep(1500);
    const h = await (await fetch(`${BASE}/history/${prompt_id}`)).json();
    const entry = h[prompt_id];
    if (!entry) continue;
    const outputs = entry.outputs?.['9']?.images;
    if (outputs?.length) {
      const img = outputs[0];
      const bin = await (await fetch(`${BASE}/view?filename=${encodeURIComponent(img.filename)}&subfolder=${encodeURIComponent(img.subfolder || '')}&type=${img.type}`)).arrayBuffer();
      const path = OUT + `${id}.png`;
      writeFileSync(path, Buffer.from(bin));
      return path;
    }
    if (entry.status?.status_str === 'error') throw new Error('generation error: ' + JSON.stringify(entry.status).slice(0, 300));
  }
  throw new Error('timeout');
}

let ok = 0, fail = 0;
for (const { id, prompt } of NPCS) {
  const t0 = Date.now();
  try {
    const path = await genOne(id, prompt);
    ok++;
    console.log(`[OK] ${id} (${((Date.now() - t0) / 1000).toFixed(0)}s) -> ${path}`);
  } catch (e) {
    fail++;
    console.log(`[FAIL] ${id}: ${e.message}`);
  }
}
console.log(`DONE ok=${ok} fail=${fail}`);
