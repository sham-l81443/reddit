import type { RedditResponse } from '../types/reddit';

export const sampleRedditData: RedditResponse = {
  "kind": "Listing",
  "data": {
    "after": "t3_1npz1v8",
    "dist": 25,
    "modhash": "",
    "geo_filter": null,
    "children": [
      {
        "kind": "t3",
        "data": {
          "id": "1m5pmyl",
          "title": "New comprehensive React Compiler docs released!",
          "selftext": "I recently tried running Tanstack Router CLI with Bun runtime, following this guide from the official docs",
          "selftext_html": "<!-- SC_OFF --><div class=\"md\"><p>I recently tried running Tanstack Router CLI with Bun runtime, following this guide from the official <a href=\"https://tanstack.com/router/latest/docs/framework/react/routing/installation-with-router-cli\">docs</a></p> <p>``` // Once installed, you&#39;ll need to amend your your scripts in your package.json for the CLI to watch and generate files.</p> <p>{ &quot;scripts&quot;: { &quot;generate-routes&quot;: &quot;tsr generate&quot;, &quot;watch-routes&quot;: &quot;tsr watch&quot;, &quot;build&quot;: &quot;npm run generate-routes &amp;&amp; ...&quot;, &quot;dev&quot;: &quot;npm run watch-routes &amp;&amp; ...&quot; } } ```</p> <p>So, here is my Bun version: <code> &quot;scripts&quot;: { &quot;generate-routes&quot;: &quot;tsr generate&quot;, &quot;watch-routes&quot;: &quot;tsr watch&quot;, &quot;dev&quot;: &quot;bun watch-routes &amp;&amp; bun --hot src/index.tsx&quot; } </code></p> <p>However, running <code>bun dev</code> doesn&#39;t work - it seems that <code>tsr watch</code> prevents the second script from running as it doesn&#39;t exit:</p> <p><code> ➜ bun dev $ bun watch-routes &amp;&amp; bun --hot src/index.tsx $ tsr watch TSR: Watching routes (/home/{USER}/{MY_DIR}/src/routes)... </code></p> <p>So, what wrong did I do and how can I fix it? Is it safe to use the <code>&amp;</code> operator instead? Thanks!</p> </div><!-- SC_ON -->",
          "url": "https://www.reddit.com/r/reactjs/comments/1m5pmyl/new_comprehensive_react_compiler_docs_released/",
          "ups": 137,
          "num_comments": 23,
          "upvote_ratio": 1,
          "author": "reactdev",
          "subreddit": "reactjs",
          "created_utc": 1704067200,
          "domain": "self.reactjs",
          "is_self": true
        }
      },
      {
        "kind": "t3",
        "data": {
          "id": "1m5pmz2",
          "title": "React 18 Concurrent Features Deep Dive",
          "selftext": "A comprehensive guide to React hooks and state management with examples.",
          "selftext_html": "<h2>React Hooks Deep Dive</h2><p>Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class.</p><h3>Common Hooks:</h3><ol><li><strong>useState</strong> - for state management</li><li><strong>useEffect</strong> - for side effects</li><li><strong>useContext</strong> - for consuming context</li></ol><p>Here's an example:</p><pre><code>import React, { useState, useEffect } from 'react';\n\nfunction Example() {\n  const [count, setCount] = useState(0);\n  \n  useEffect(() => {\n    document.title = `You clicked ${count} times`;\n  });\n  \n  return (\n    &lt;div&gt;\n      &lt;p&gt;You clicked {count} times&lt;/p&gt;\n      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;\n        Click me\n      &lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><blockquote><strong>Note:</strong> Only call hooks at the top level of your React function.</blockquote>",
          "url": "https://reactjs.org/blog/2022/03/29/react-v18.html",
          "ups": 89,
          "num_comments": 15,
          "upvote_ratio": 0.95,
          "author": "reactenthusiast",
          "subreddit": "reactjs",
          "created_utc": 1704067200,
          "domain": "reactjs.org",
          "is_self": false
        }
      }
    ]
  }
};
