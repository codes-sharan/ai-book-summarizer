# AI Book Summarizer 📚
A modern web application that generates AI-powered book summaries with customizable tones. Save your summaries locally and revisit them anytime!

![Screenshot of the application](https://res.cloudinary.com/dpkihscr2/image/upload/v1755191468/book-summarizer_oesu7g.png)  
*Screenshot of the application*

## Features ✨
📖 Generate summaries from book titles or pasted content

🎨 Choose summary tone: Neutral, Casual, Academic, or Funny

💾 Automatic local storage of your summary history

⚡ Real-time summary generation using OpenAI API

📱 Fully responsive design for all devices

📚 Beautiful card-based UI with modern gradients

## Technologies Used 🛠️
Frontend: Next.js, React, TypeScript

Styling: Tailwind CSS

AI Integration: OpenAI GPT-4

State Management: React Hooks

Storage: Browser Local Storage

## Setup Instructions 🚀
Clone the repository:

```
bash
git clone https://github.com/codes-sharan/ai-book-summarizer.git
cd ai-book-summarizer
```

Install dependencies:
```
bash
npm install
```

or

```
yarn install
```
Create a .env.local file in the root directory with your OpenAI API key:

```
OPENAI_API_KEY=your_api_key_here
```
Run the development server:
```
bash
npm run dev
```
 or
```
yarn dev
```
Open your browser and visit:

http://localhost:3000

## Usage Guide 📝
Enter either a book title OR paste book content

Select your preferred summary tone

Click "Generate Summary"

View your summary in the Latest Summary section

Access previous summaries in the Recent Summaries sidebar

## API Endpoint 🔌
The app uses the following API route:

ts
// app/api/summarize/route.ts
POST /api/summarize
Request Body:
```
json
{
  "title": "Book Title",
  "text": "Book content text...",
  "tone": "neutral"
}
```
Successful Response:
```
json
{
  "summary": "Generated summary text..."
}
```

## Contributing 🤝
Contributions are welcome! Please follow these steps:

Fork the repository

Create a new branch (git checkout -b feature/your-feature)

Commit your changes (git commit -m 'Add some feature')

Push to the branch (git push origin feature/your-feature)

Open a pull request

## License 📄
This project is licensed under the MIT License - see the LICENSE file for details.