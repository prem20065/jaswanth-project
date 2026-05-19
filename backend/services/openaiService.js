const { OpenAI } = require('openai');

// Lazily initialize OpenAI client to avoid startup crashes if key is missing
let openaiClient = null;
function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === 'your_openai_api_key_here' || !apiKey.startsWith('sk-')) {
    return null;
  }
  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}

/**
 * Classifies a ticket message using OpenAI GPT model or falls back to heuristics.
 */
exports.classifyTicket = async (message) => {
  const client = getOpenAIClient();
  if (!client) {
    console.log('OpenAI API key is missing or invalid. Using heuristic classification fallback.');
    return exports.fallbackClassifier(message);
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `You are a support ticket classifier. Classify the message into:
- Category: Billing, Technical Issue, Account, General Inquiry
- Priority: High, Medium, Low
Return ONLY valid JSON in this format:
{
  "category": "...",
  "priority": "..."
}`
        },
        { role: "user", content: message }
      ],
      temperature: 0,
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content);
    
    // Normalize response to match allowed enums
    const categories = ["Billing", "Technical Issue", "Account", "General Inquiry"];
    const priorities = ["Low", "Medium", "High", "Critical"];
    
    let category = result.category;
    let priority = result.priority;
    
    if (!categories.includes(category)) {
      category = "General Inquiry";
    }
    if (!priorities.includes(priority)) {
      priority = "Medium";
    }

    return { category, priority };
  } catch (error) {
    console.error("OpenAI Classification error, falling back to heuristics:", error.message);
    return exports.fallbackClassifier(message);
  }
};

/**
 * Chat with OpenAI Assistant
 */
exports.chatWithAI = async (messages) => {
  const client = getOpenAIClient();
  if (!client) {
    return "I am a fallback mock. Please configure a valid OpenAI API key in your environment variables to enable the AI chatbot assistant.";
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are SupportFlow's helpful assistant chatbot. Help the user navigate the app or answer general questions."
        },
        ...messages
      ],
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Chat error:", error.message);
    return "I'm having trouble connecting to my brain right now. Please try again in a few moments!";
  }
};

/**
 * Local heuristic classifier fallback
 */
exports.fallbackClassifier = (message) => {
  const msg = (message || '').toLowerCase();
  let category = 'General Inquiry';
  let priority = 'Medium';

  if (msg.includes('pay') || msg.includes('bill') || msg.includes('invoice') || msg.includes('refund')) {
    category = 'Billing';
  } else if (msg.includes('crash') || msg.includes('bug') || msg.includes('error') || msg.includes('broken')) {
    category = 'Technical Issue';
  } else if (msg.includes('password') || msg.includes('login') || msg.includes('account')) {
    category = 'Account';
  }

  if (msg.includes('urgent') || msg.includes('immediate') || msg.includes('crash')) {
    priority = 'High';
  } else if (category === 'General Inquiry') {
    priority = 'Low';
  }

  return { category, priority };
};
