import { useState, useEffect } from 'react';
import RedditCard from './components/RedditCard';
import { sampleRedditData } from './data/sampleData';
import type { RedditPost, RedditResponse } from './types/reddit';

function App() {
  const [posts, setPosts] = useState<RedditPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/doc.json');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: RedditResponse = await response.json();
        
        const redditPosts = data.data.children.map(child => child.data);
        setPosts(redditPosts);
        setLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
        console.log('Falling back to sample data...');
        
        const redditPosts = sampleRedditData.data.children.map(child => child.data);
        setPosts(redditPosts);
        setLoading(false);
        setError(null);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-900">
        <div className="w-10 h-10 border-3 border-gray-200 border-t-orange-500 rounded-full animate-spin mb-4"></div>
        <p>Loading Reddit posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-900 text-center p-8">
        <h2 className="text-2xl mb-4 text-orange-500 font-medium">Error loading data</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-6 py-3 text-left shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900">Reddit React Posts</h1>
      </header>
      
      <main className="pt-16 grid grid-cols-1 gap-4 p-4 max-w-4xl mx-auto w-full">
        {posts.map((post, index) => (
          <RedditCard key={post.id || index} post={post} />
        ))}
      </main>
    </div>
  );
}

export default App
