// app/api/summarize/route.ts
import { OpenAI } from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, text, tone } = body;

  // Validate input
  if (!title && !text) {
    return NextResponse.json(
      { error: 'Either book title or content must be provided' },
      { status: 400 }
    );
  }

  const toneInstruction = tone !== 'neutral' ? ` Use a ${tone} tone.` : '';

  try {
    let prompt;
    
    if (text) {
      // Content-based summarization
      prompt = `Summarize the following content${title ? ` from "${title}"` : ''} in a clear and concise way. Include main themes and important ideas.${toneInstruction}\n\nContent: ${text}`;
    } else {
      // Title-based summarization
      prompt = `Summarize the book "${title}" in a clear and concise way. Include main themes and important ideas.${toneInstruction}`;
    }

    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that summarizes books and text content.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 500,
    });

    const summary = chatCompletion.choices[0].message.content;

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Summarization error:', error);
    return NextResponse.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    );
  }
}