import OpenAI from "openai";

export async function POST(request: Request) {
  try {
    const { businessName, businessType, contentType, topic } = await request.json();

    if (!businessName || !businessType || !topic) {
      return Response.json(
        { error: "Business name, type, and topic are required." },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OPENAI_API_KEY is missing." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const contentTypeInstructions: Record<string, string> = {
      blog: "Write a 400-600 word SEO-optimized blog post with headline, introduction, 3-4 main sections, and conclusion with call-to-action.",
      social: "Write 3 engaging social media posts (50-100 words each) with hashtags. Include one for Facebook, one for Instagram, and one for LinkedIn.",
      google: "Write a Google Business post (150-300 words) with a strong hook, valuable information, and clear call-to-action. Include suggested CTA button type.",
      email: "Write a newsletter email (200-400 words) with subject line, greeting, valuable content, and sign-off with call-to-action.",
    };

    const prompt = `
You are a content marketing expert specializing in local businesses.

Business Name: ${businessName}
Business Type: ${businessType}
Topic: ${topic}
Content Type: ${contentType}

${contentTypeInstructions[contentType] || contentTypeInstructions.blog}

Requirements:
- Professional but conversational tone
- Local SEO keywords naturally integrated
- Clear call-to-action
- Engaging and valuable to the target audience
- No generic fluff - make it specific and actionable
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.5,
    });

    const content = completion.choices[0]?.message?.content || "No content generated.";

    return Response.json({ content });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate content." },
      { status: 500 }
    );
  }
}
