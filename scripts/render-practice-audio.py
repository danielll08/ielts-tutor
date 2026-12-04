"""Render the manifest produced by practice-audio.mjs using licensed local Piper voices."""

import json
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
import onnxruntime

from piper import PiperVoice, SynthesisConfig
from piper.config import PiperConfig

REVISION = "9642c3d66c983be64ac78d7c95eaa30aee17f638"
MODELS = Path(".tmp/piper/models")
BASE_URL = f"https://huggingface.co/rhasspy/piper-voices/resolve/{REVISION}/en/en_GB"
RATE = 22050


def load_voice(name):
    directory = MODELS
    directory.mkdir(parents=True, exist_ok=True)
    stem = f"en_GB-{name}-medium.onnx"
    for filename in (stem, f"{stem}.json"):
        destination = directory / filename
        if not destination.exists():
            download = destination.with_suffix(destination.suffix + ".download")
            subprocess.run([
                "curl", "--fail", "--location", "--silent", "--show-error",
                "--retry", "4", "--retry-all-errors", "--output", str(download),
                f"{BASE_URL}/{name}/medium/{filename}?download=true",
            ], check=True)
            download.replace(destination)
    session_options = onnxruntime.SessionOptions()
    session_options.intra_op_num_threads = 2
    session_options.inter_op_num_threads = 1
    voice = PiperVoice(
        config=PiperConfig.from_dict(json.loads((directory / f"{stem}.json").read_text())),
        session=onnxruntime.InferenceSession(
            str(directory / stem), sess_options=session_options,
            providers=["CPUExecutionProvider"],
        ),
    )
    # VCTK p226 is an English speaker from Surrey.
    speaker = voice.config.speaker_id_map["p226"] if name == "vctk" else None
    config = SynthesisConfig(speaker_id=speaker, length_scale=1.09 if name == "cori" else 1.10)
    return voice, config


def silence(output, seconds):
    output.writeframes(b"\x00\x00" * round(RATE * seconds))


def render(entry, scratch, voices):
    destination = Path("public") / entry["path"].lstrip("/")
    destination.parent.mkdir(parents=True, exist_ok=True)
    source = scratch / "speech.wav"
    with wave.open(str(source), "wb") as output:
        output.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        silence(output, 0.20)
        for turn in entry["turns"]:
            name = turn["voice"]
            if name not in voices:
                voices[name] = load_voice(name)
            voice, config = voices[name]
            text = re.sub(r"\b([A-Z]{2,})\b", lambda match: " ".join(match[1]), turn["text"])
            for index, chunk in enumerate(voice.synthesize(text, config)):
                if chunk.sample_rate != RATE:
                    raise ValueError(f"Unexpected sample rate {chunk.sample_rate} for {name}")
                if index:
                    silence(output, 0.13)
                output.writeframes(chunk.audio_int16_bytes)
            silence(output, turn["pause"])
    encoded = scratch / "speech.mp3"
    subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(source), "-af", "highpass=f=75,acompressor=threshold=0.15:ratio=2:makeup=1.15,alimiter=limit=0.85",
        "-codec:a", "libmp3lame", "-b:a", "48k", str(encoded),
    ], check=True)
    encoded.replace(destination)
    print(destination, flush=True)


if __name__ == "__main__":
    entries = json.loads(Path(sys.argv[1]).read_text())
    with tempfile.TemporaryDirectory(prefix="audio-", dir=".tmp") as temporary:
        voices = {}
        for entry in entries:
            render(entry, Path(temporary), voices)
