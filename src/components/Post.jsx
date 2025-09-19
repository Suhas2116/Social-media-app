import React, { useState } from 'react';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);
  const [newComment, setNewComment] = useState('');

  const handleLikeClick = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim() === '') return;
    const newCommentObj = {
      id: comments.length + 1,
      username: "you", // Placeholder for the current user
      text: newComment,
    };
    setComments([...comments, newCommentObj]);
    setNewComment('');
  };

  return (
    <div className="post-container" style={{ border: '1px solid black', borderRadius: '8px', padding: '16px', margin: '16px', maxWidth: '500px' }}>
      <div className="post-header" style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
        <img src={post.profilePic} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '12px' }} />
        <span style={{ fontWeight: 'bold' }}>{post.username}</span>
      </div>
      <img src={post.postImage} alt="Post" style={{ width: '100%', borderRadius: '8px' }} />
      <div className="post-actions" style={{ marginTop: '12px', display: 'flex', alignItems: 'center' }}>
        <button onClick={handleLikeClick} style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '24px' }}>
          {isLiked ? '❤️' : '🤍'}
        </button>
        <span style={{ marginLeft: '8px' }}>{likesCount} likes</span>
      </div>
      <p style={{ margin: '12px 0' }}>
        <span style={{ fontWeight: 'bold' }}>{post.username}</span> {post.caption}
      </p>
      <div className="comments-section" style={{ borderTop: '1px solid #eee', paddingTop: '12px' }}>
        {comments.map((comment) => (
          <p key={comment.id} style={{ margin: '4px 0' }}>
            <span style={{ fontWeight: 'bold' }}>{comment.username}</span> {comment.text}
          </p>
        ))}
      </div>
      <form onSubmit={handleAddComment} style={{ marginTop: '12px', display: 'flex' }}>
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '8px 12px', marginLeft: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white' }}>
          Post
        </button>
      </form>
    </div>
  );
};

export default Post;