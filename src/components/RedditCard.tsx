import React from 'react';
import type { RedditPost } from '../types/reddit';

interface RedditCardProps {
  post: RedditPost;
}

const RedditCard: React.FC<RedditCardProps> = ({ post }) => {
  // Helper function to decode HTML entities
  const decodeHtmlEntities = (text: string): string => {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  };

  // Helper function to process Reddit HTML content
  const processRedditHTML = (htmlString: string): string => {
    if (!htmlString) return '';
    
    // Remove Reddit-specific wrappers
    let processed = htmlString
      .replace(/<!-- SC_OFF -->/g, '')
      .replace(/<!-- SC_ON -->/g, '')
      .replace(/<div class="md">([\s\S]*?)<\/div>/g, '$1');
    
    // Decode HTML entities
    processed = decodeHtmlEntities(processed);
    
    // Convert Reddit code blocks (``` wrapped in <p> tags) to proper <pre><code>
    processed = processed.replace(
      /<p>```\s*([\s\S]*?)```\s*<\/p>/g,
      '<pre><code>$1</code></pre>'
    );
    
    // Handle code blocks that might be split across multiple <p> tags
    processed = processed.replace(
      /<p>```\s*([^<]*?)<\/p>\s*<p>([\s\S]*?)```\s*<\/p>/g,
      '<pre><code>$1\n$2</code></pre>'
    );
    
    // Clean up HTML entities in code blocks
    processed = processed.replace(
      /<pre><code>([\s\S]*?)<\/code><\/pre>/g,
      (_, code) => {
        const cleanCode = code
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'");
        return `<pre><code>${cleanCode}</code></pre>`;
      }
    );
    
    // Handle single backtick code spans (only outside of <pre> tags)
    const parts = processed.split(/(<pre><code>[\s\S]*?<\/code><\/pre>)/);
    for (let i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/`([^`\n]+)`/g, '<code>$1</code>');
    }
    processed = parts.join('');
    
    return processed;
  };

  // Helper function to format score
  const formatScore = (score: number): string => {
    if (score >= 1000) {
      return `${(score / 1000).toFixed(1)}k`;
    }
    return score.toString();
  };

  // Helper function to get domain from URL
  const getDomain = (url: string): string => {
    if (!url) return '';
    try {
      const domain = new URL(url).hostname;
      return domain.replace('www.', '');
    } catch {
      return url;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 border border-gray-200 mb-2 hover:shadow-md hover:border-orange-500">
      <div className="bg-white px-4 py-3 flex items-center justify-between flex-wrap gap-2 border-b border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500 font-normal">
          <span className="font-semibold text-orange-500 hover:underline cursor-pointer">r/{post.subreddit}</span>
          <span>•</span>
          <span className="text-blue-600 hover:underline cursor-pointer">{getDomain(post.url)}</span>
          <span>•</span>
          <span>by u/{post.author}</span>
        </div>
      </div>
      
      <div className="flex">
        <div className="flex flex-col items-center p-2 bg-gray-50 border-r border-gray-200 min-w-[50px]">
          <button className="bg-none border-none cursor-pointer p-1 rounded text-gray-500 transition-all duration-200 flex items-center justify-center hover:bg-gray-200 hover:text-orange-500">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0L10.5 6H16L11 9.5L13.5 16L8 12L2.5 16L5 9.5L0 6H5.5L8 0Z"/>
            </svg>
          </button>
          <div className="flex flex-col items-center py-1">
            <div className="text-sm font-semibold text-gray-900 leading-none">{formatScore(post.ups)}</div>
          </div>
          <button className="bg-none border-none cursor-pointer p-1 rounded text-gray-500 transition-all duration-200 flex items-center justify-center hover:bg-gray-200 hover:text-blue-500">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 16L5.5 10H0L5 6.5L2.5 0L8 4L13.5 0L11 6.5L16 10H10.5L8 16Z"/>
            </svg>
          </button>
        </div>
        
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-lg font-medium text-gray-900 mb-3 leading-tight line-clamp-3">{post.title}</h3>
          
          {post.selftext_html && (
            <div className="mb-4 flex-grow">
              <div 
                className="prose-content max-h-[300px] overflow-y-auto p-3 bg-gray-50 rounded border-l-4 border-orange-500 my-2"
                dangerouslySetInnerHTML={{ 
                  __html: processRedditHTML(post.selftext_html)
                }}
              />
            </div>
          )}
          
          {post.url && !post.is_self && (
            <div className="mt-auto">
              <a 
                href={post.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 no-underline font-medium px-3 py-2 bg-gray-50 rounded border border-gray-200 transition-all duration-200 text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600"
              >
                🔗 View External Link
              </a>
            </div>
          )}
        </div>
      </div>
      
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200 flex justify-between items-center flex-wrap gap-2">
        <div className="flex gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1 font-medium">
            💬 {post.num_comments} comments
          </span>
          <span className="flex items-center gap-1 font-medium">
            👍 {Math.round(post.upvote_ratio * 100)}% upvoted
          </span>
        </div>
      </div>
    </div>
  );
};

export default RedditCard;
