"""
GPT-2 weight downloader.
Downloads OpenAI GPT-2 weights to model/gpt2/{model_size}/

Usage (from model/ directory):
    python utils/gpt_download.py

Source: Sebastian Raschka, "Build a Large Language Model From Scratch", ch06
"""

import os
import urllib.request
import json


def download_and_load_gpt2(model_size="124M", models_dir="gpt2"):
    """Download GPT-2 weights and return (settings, params) tuple."""
    # Validate model size
    allowed_sizes = ("124M", "355M", "774M", "1558M")
    if model_size not in allowed_sizes:
        raise ValueError(f"model_size must be one of {allowed_sizes}")

    # Download files
    model_dir = os.path.join(models_dir, model_size)
    base_url = "https://openaipublic.blob.core.windows.net/gpt-2/models"
    filenames = [
        "checkpoint",
        "encoder.json",
        "hparams.json",
        "model.ckpt.data-00000-of-00001",
        "model.ckpt.index",
        "model.ckpt.meta",
        "vocab.bpe",
    ]

    os.makedirs(model_dir, exist_ok=True)
    for filename in filenames:
        file_url = os.path.join(base_url, model_size, filename)
        file_path = os.path.join(model_dir, filename)
        if not os.path.exists(file_path):
            print(f"Downloading {filename} ...")
            urllib.request.urlretrieve(file_url, file_path)
        else:
            print(f"  {filename} already exists, skipping.")

    # Load settings and params
    tf_ckpt_path = tf.train.latest_checkpoint(model_dir)
    settings = json.load(open(os.path.join(model_dir, "hparams.json")))
    params = load_gpt2_params_from_tf_ckpt(tf_ckpt_path, settings)

    return settings, params


def load_gpt2_params_from_tf_ckpt(ckpt_path, settings):
    """Load GPT-2 params from TensorFlow checkpoint into nested Python dicts."""
    import numpy as np

    params = {"blocks": [{} for _ in range(settings["n_layer"])]}

    for name, _ in tf.train.list_variables(ckpt_path):
        array = np.squeeze(tf.train.load_variable(ckpt_path, name))
        name = name[len("model/") :]  # strip "model/" prefix
        param_names = name.split("/")
        target_dict = params
        if param_names[0].startswith("h"):
            layer_number = int(param_names[0][1:])
            target_dict = params["blocks"][layer_number]
            param_names = param_names[1:]
        for key in param_names[:-1]:
            target_dict = target_dict.setdefault(key, {})
        target_dict[param_names[-1]] = array

    return params


if __name__ == "__main__":
    try:
        import tensorflow as tf
    except ImportError:
        raise ImportError(
            "tensorflow is required to download GPT-2 weights.\n"
            "Install with: pip install tensorflow\n"
            "Alternatively the notebooks will download weights automatically."
        )

    # Change to model/ directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    model_dir = os.path.dirname(script_dir)
    os.chdir(model_dir)

    settings, params = download_and_load_gpt2(model_size="124M", models_dir="gpt2")
    print(f"Settings: {settings}")
    print(f"Parameter keys: {list(params.keys())}")
