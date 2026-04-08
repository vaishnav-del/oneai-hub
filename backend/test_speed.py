import google.generativeai as genai
import time
from google.api_core import retry

genai.configure(api_key="AIzaSyDu197tpX-aHSv9MRkB7eyNXS39EgU3h3g")

start = time.time()
try:
    model = genai.GenerativeModel('models/gemini-pro-latest')
    # Try disabling retries
    response = model.generate_content("hello", request_options={"retry": retry.Retry(predicate=lambda x: False)})
    print("Success:", response.text)
except Exception as e:
    print("Failed in", time.time() - start, "seconds with error:", str(e))

start = time.time()
try:
    model = genai.GenerativeModel('models/gemini-pro-latest')
    # Try another way to disable retries
    response = model.generate_content("hello", request_options={"retry": None, "timeout": 2})
    print("Success:", response.text)
except Exception as e:
    print("Failed in", time.time() - start, "seconds with error:", str(e))
