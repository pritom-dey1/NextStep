from transformers import T5ForConditionalGeneration, T5Tokenizer
import torch

MODEL_NAME = "google/flan-t5-base"  

tokenizer = T5Tokenizer.from_pretrained(MODEL_NAME)

model = T5ForConditionalGeneration.from_pretrained(
    MODEL_NAME,
    torch_dtype=torch.float16 if torch.cuda.is_available() else torch.float32
)

if torch.cuda.is_available():
    model = model.to("cuda")


def generate_ai(text, max_len=512):
    inputs = tokenizer(text, return_tensors="pt", truncation=True)
    if torch.cuda.is_available():
        inputs = {k: v.to("cuda") for k, v in inputs.items()}

    outputs = model.generate(**inputs, max_length=max_len, num_beams=4)
    return tokenizer.decode(outputs[0], skip_special_tokens=True)
