import React from 'react';

const Editor = ({ content, setContent }) => {
  return (
    <textarea
      className="form-control"
      style={{ height: '100%', width: '100%' }}
      value={content}
      onChange={(e) => setContent(e.target.value)}
      placeholder="Write your Markdown here..."
    />
  );
};

export default Editor;
