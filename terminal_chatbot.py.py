from google import genai
import time

client = genai.Client(api_key="AIzaSyBUCaP5S6VnXIMf6OTBEN56eaNv1i4b4XU")

# Create chat session
chat = client.chats.create(
    model="gemini-3-flash-preview"
)

print("AI Chat Started (type 'exit' to quit)\n")

while True:
    user_input = input("You: ")

    if user_input.lower() == "exit":
        print("Chat Ended.")
        break

    for i in range(5):
        try:
            response = chat.send_message(user_input)
            print("\nAI:", response.text, "\n")
            break

        except Exception as e:
            time.sleep(5)
