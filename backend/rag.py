import json
import re

def get_rag_chain():
    # Load data directly
    with open("recipes.json", "r") as f:
        data = json.load(f)
    
    # Create a simple mock chain class that behaves like the LangChain runnable
    class MockChain:
        def invoke(self, question: str):
            question = question.lower()
            
            # 1. Search for recipe names
            for item in data:
                if item['name'].lower() in question:
                    return f"**{item['name']}** is one of our specialties! {item['description']} It costs {item['price']}. Key ingredients include: {', '.join(item['ingredients'])}."
            
            # 2. Search for ingredients
            for item in data:
                for ing in item['ingredients']:
                    if ing.lower() in question:
                         return f"If you like {ing}, you should try our **{item['name']}**! It's delicious and prepared with fresh {ing}."

            # 3. Specific questions
            if "menu" in question or "recommend" in question:
                return "I recommend trying our Butter Chicken or the Chicken Biryani. They are customer favorites!"
                
            if "price" in question or "cost" in question:
                return "Our dishes range from ₹100 to ₹400. The Chicken Biryani is ₹400 and well worth it!"
                
            if "hello" in question or "hi" in question:
                return "Namaste! Welcome to Tharun Cafe. How can I help you choose a dish today?"

            # Default response
            return "I'm your Chef Assistant. You can ask me about our dishes like Butter Chicken, Biryani, or specific ingredients!"

    return MockChain()
