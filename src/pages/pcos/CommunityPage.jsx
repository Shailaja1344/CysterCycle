import { useState } from 'react';
import { useAuth } from '../../context/pcos/AuthContext';

import './CommunityPage.css';

// Seed data
const CHANNELS = [
  { id: 'general', icon: '💬', name: 'general', desc: 'General PCOS chat' },
  { id: 'pcos-support', icon: '🌸', name: 'pcos-support', desc: 'Support & questions' },
  { id: 'menopause-talk', icon: '🌡️', name: 'menopause-talk', desc: 'Perimenopause & POI' },
  { id: 'diet-tips', icon: '🥗', name: 'diet-tips', desc: 'Food & nutrition' },
  { id: 'success-stories', icon: '🏆', name: 'success-stories', desc: 'Wins & milestones' },
  { id: 'ask-a-doctor', icon: '👩‍⚕️', name: 'ask-a-doctor', desc: 'Medical Q&A' },
  { id: 'fitness', icon: '🏃‍♀️', name: 'fitness', desc: 'Exercise & movement' },
  { id: 'mental-health', icon: '💜', name: 'mental-health', desc: 'Emotional wellbeing' },
];

const SEED_POSTS = {
  general: [
    {
      id: 'g1', author: 'Priya_Sharma', avatar: '👩🏽', time: '2h ago',
      tag: 'Question',
      content: "Finally got my PCOS diagnosis after 3 years of unexplained symptoms 😭 Does it get easier once you know? I feel relieved but also overwhelmed...",
      reactions: { '❤️': 24, '🌸': 18, '💪': 12 },
      comments: [
        { id: 'c1', author: 'Meera_K', avatar: '👩🏽‍🦱', text: "It absolutely gets easier! Knowledge is power 💜 The diagnosis is actually the first step to feeling better.", time: '1h ago' },
        { id: 'c2', author: 'Sarah_B', avatar: '👩🏻', text: "I cried too when I got mine. Join our community and you won't feel alone! 🌸", time: '45m ago' },
      ]
    },
    {
      id: 'g2', author: 'Anjali_Rathod', avatar: '👩🏾', time: '4h ago',
      tag: 'Tip',
      content: "PSA: Cinnamon in your morning oats actually helps with insulin resistance! I've been doing this for 3 months and my fasting insulin dropped from 18 to 12 🙌 Small changes matter!",
      reactions: { '❤️': 67, '🌸': 45, '💪': 38 },
      comments: [
        { id: 'c3', author: 'Riya_J', avatar: '👩🏽', text: "I've heard this too! Also turmeric + black pepper is supposed to help inflammation 🌿", time: '3h ago' },
      ]
    },
  ],
  'pcos-support': [
    {
      id: 'ps1', author: 'Divya_Menon', avatar: '👩🏽‍🦰', time: '1h ago',
      tag: 'Support Needed',
      content: "I'm struggling so much with the hair loss. I used to have beautiful thick hair and now I can barely brush it without crying. Is there anything that actually works? 😢",
      reactions: { '❤️': 89, '🌸': 52, '💪': 23 },
      comments: [
        { id: 'c4', author: 'Dr_Swati', avatar: '👩‍⚕️', text: "I'm a dermatologist and I recommend getting your ferritin, Vitamin D and thyroid checked first. Minoxidil 2% + spironolactone combo is very effective 💊", time: '30m ago' },
        { id: 'c5', author: 'Kavya_S', avatar: '👩🏽', text: "PRP therapy helped me a lot! Also inositol supplements made a huge difference in about 4 months 🙏", time: '20m ago' },
      ]
    },
  ],
  'menopause-talk': [
    {
      id: 'mt1', author: 'Rekha_Nair', avatar: '👩🏾‍🦱', time: '3h ago',
      tag: 'Experience',
      content: "36 years old and my doctor just confirmed POI (premature ovarian insufficiency). I'm devastated. Has anyone been through this? How did you cope and what treatments are you on?",
      reactions: { '❤️': 112, '🌸': 78, '💪': 44 },
      comments: [
        { id: 'c6', author: 'Lakshmi_P', avatar: '👩🏽', text: "I was diagnosed at 34. HRT changed my life completely. Please don't be afraid of it — for us, it's replacing what our body needs 💜", time: '2h ago' },
        { id: 'c7', author: 'Ananya_V', avatar: '👩🏾', text: "Sending you so much love 💜 There are fertility options too — please ask your doctor about egg freezing / donor eggs.", time: '1h ago' },
      ]
    },
  ],
  'diet-tips': [
    {
      id: 'dt1', author: 'Nisha_Patel', avatar: '👩🏽‍🦰', time: '5h ago',
      tag: 'Recipe',
      content: "PCOS-friendly meal prep Sunday! 🥗 Made: chickpea salad, lentil soup, overnight oats with chia seeds and berries. Prep time 2 hours, meals for the whole week! Low GI, high protein, anti-inflammatory. Who else does PCOS meal prep?",
      reactions: { '❤️': 145, '🌸': 98, '💪': 71 },
      comments: [
        { id: 'c8', author: 'Pooja_G', avatar: '👩🏽', text: "Can you share the chickpea salad recipe?? Looks amazing! 🙏", time: '4h ago' },
        { id: 'c9', author: 'Nisha_Patel', avatar: '👩🏽‍🦰', text: "Of course! Chickpeas + cucumber + tomato + lemon + olive oil + cumin. Super simple!", time: '3h ago' },
      ]
    },
  ],
  'success-stories': [
    {
      id: 'ss1', author: 'Sunita_Rao', avatar: '👩🏾‍🦱', time: '2h ago',
      tag: 'Win! 🏆',
      content: "I'M PREGNANT! 🎉🎊 After 2 years of PCOS + failed clomid cycles, I got pregnant on my first round of letrozole + metformin! I'm 12 weeks today. If you're struggling with fertility — please don't give up. Your story isn't over 🌸",
      reactions: { '❤️': 342, '🌸': 287, '💪': 198 },
      comments: [
        { id: 'c10', author: 'Everyone', avatar: '🎉', text: "CONGRATULATIONS!!! This made our whole community cry happy tears 🥹💜🌸🎊", time: '1h ago' },
      ]
    },
  ],
  'ask-a-doctor': [
    {
      id: 'ad1', author: 'Tara_Singh', avatar: '👩🏽', time: '6h ago',
      tag: 'Question',
      content: "My doctor suggested metformin but I'm scared of side effects. What's everyone's experience? Are the side effects as bad as I've read online?",
      reactions: { '❤️': 34, '🌸': 22, '💪': 15 },
      comments: [
        { id: 'c11', author: 'Dr_Priya_M', avatar: '👩‍⚕️', text: "The GI side effects are real but manageable! Start with 500mg, take with food, and increase gradually. Most women tolerate it well after 4-6 weeks 💊", time: '5h ago' },
        { id: 'c12', author: 'Ria_K', avatar: '👩🏽', text: "I had nausea for the first 2 weeks then completely fine. Worth it — my periods regularized in 3 months!", time: '4h ago' },
      ]
    },
  ],
  fitness: [
    {
      id: 'f1', author: 'Kritika_V', avatar: '👩🏽‍🦱', time: '1h ago',
      tag: 'Tip',
      content: "HIIT vs steady cardio for PCOS — sharing what my endocrinologist told me! 🏃‍♀️\n\nHIIT: Better for insulin resistance, shorter sessions (20 min is enough!)\nSteady cardio: Lower cortisol impact, better for anxiety\nStrength training: Best for long-term metabolic health\n\nThe ideal combo: 2x strength + 1x HIIT + 2x walks per week 💪",
      reactions: { '❤️': 178, '🌸': 134, '💪': 156 },
      comments: []
    },
  ],
  'mental-health': [
    {
      id: 'mh1', author: 'Ayesha_K', avatar: '👩🏽‍🦱', time: '3h ago',
      tag: 'Vent',
      content: "Does anyone else feel like PCOS has stolen so much from you? The weight gain, the hair loss, the anxiety... I know I should be grateful it's not worse but today is just hard. Just needed to say it somewhere safe 💜",
      reactions: { '❤️': 203, '🌸': 167, '💪': 89 },
      comments: [
        { id: 'c13', author: 'Pooja_M', avatar: '👩🏾', text: "You are safe here. I feel this so deeply. PCOS grief is real and valid 💜 Some days are just hard and that's okay.", time: '2h ago' },
        { id: 'c14', author: 'Smita_R', avatar: '👩🏽', text: "Sending you so much love. You are not alone in this room 🌸", time: '1h ago' },
      ]
    },
  ],
};

const REACTION_EMOJIS = ['❤️', '🌸', '💪'];
const TAG_COLORS = {
  'Question': 'purple',
  'Tip': 'teal',
  'Support Needed': 'rose',
  'Experience': 'purple',
  'Recipe': 'teal',
  'Win! 🏆': 'teal',
  'Vent': 'rose',
};

export default function CommunityPage() {
  const [activeChannel, setActiveChannel] = useState('general');
  const [posts, setPosts] = useState(SEED_POSTS);
  const [newPost, setNewPost] = useState('');
  const [showPostModal, setShowPostModal] = useState(false);
  const [postTag, setPostTag] = useState('Question');
  const [expandedPost, setExpandedPost] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [reactions, setReactions] = useState({});
  const { user } = useAuth();
  
  const username = user ? user.username : 'Anonymous Cyster';
  const userAvatar = user ? (
    <span className="user-avatar-badge" style={{ backgroundColor: user.avatarColor }}>
      {user.username.charAt(0).toUpperCase()}
    </span>
  ) : '🌸';


  const channelPosts = posts[activeChannel] || [];

  const handleReact = (postId, emoji) => {
    const key = `${postId}-${emoji}`;
    setPosts(prev => {
      const channelPosts = [...(prev[activeChannel] || [])];
      return {
        ...prev,
        [activeChannel]: channelPosts.map(p => {
          if (p.id !== postId) return p;
          const alreadyReacted = reactions[key];
          setReactions(r => ({ ...r, [key]: !alreadyReacted }));
          return {
            ...p,
            reactions: {
              ...p.reactions,
              [emoji]: (p.reactions[emoji] || 0) + (alreadyReacted ? -1 : 1),
            },
          };
        }),
      };
    });
  };

  const handleSubmitPost = () => {
    if (!newPost.trim()) return;
    const post = {
      id: `user-${Date.now()}`,
      author: username,
      avatar: userAvatar,
      time: 'Just now',
      tag: postTag,
      content: newPost,
      reactions: { '❤️': 0, '🌸': 0, '💪': 0 },
      comments: [],
    };
    setPosts(prev => ({
      ...prev,
      [activeChannel]: [post, ...(prev[activeChannel] || [])],
    }));
    setNewPost('');
    setShowPostModal(false);
  };

  const handleAddComment = (postId) => {
    if (!newComment.trim()) return;
    const comment = {
      id: `cmt-${Date.now()}`,
      author: username,
      avatar: userAvatar,
      text: newComment,
      time: 'Just now',
    };
    setPosts(prev => ({
      ...prev,
      [activeChannel]: (prev[activeChannel] || []).map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      ),
    }));
    setNewComment('');
  };

  const currentChannel = CHANNELS.find(c => c.id === activeChannel);

  return (
    <div className="community-page">
      <div className="community-layout">

        {/* Left sidebar — Channels */}
        <div className="channels-sidebar">
          <div className="channels-header">
            <div className="community-logo">
              <span>👭</span>
              <div>
                <div className="community-name">CysterCycle</div>
                <div className="community-sub">Community</div>
              </div>
            </div>
            <div className="member-count">
              <span className="online-dot"></span>
              <span>12,400 members</span>
            </div>
          </div>

          <div className="channels-list">
            <div className="channels-category">Channels</div>
            {CHANNELS.map(ch => (
              <button
                key={ch.id}
                id={`channel-${ch.id}`}
                className={`channel-btn ${activeChannel === ch.id ? 'active' : ''}`}
                onClick={() => setActiveChannel(ch.id)}
                title={ch.desc}
              >
                <span className="channel-icon">{ch.icon}</span>
                <span className="channel-name">#{ch.name}</span>
                {ch.id === 'success-stories' && <span className="channel-badge">🔥</span>}
              </button>
            ))}
          </div>

          <div className="channels-footer">
            <div className="user-info">
              {user ? (
                <span className="user-avatar-sm-badge" style={{ backgroundColor: user.avatarColor }}>
                  {user.username.charAt(0).toUpperCase()}
                </span>
              ) : (
                <span className="user-avatar-sm">🌸</span>
              )}
              <div>
                <div className="user-name-sm">{username}</div>
                <div className="user-role">{user ? 'Member' : 'Guest'}</div>
              </div>
              <span className="user-status-dot"></span>
            </div>
          </div>
        </div>

        {/* Main feed */}
        <div className="community-main">
          {/* Channel header */}
          <div className="channel-header">
            <div className="channel-header-info">
              <span className="ch-icon-lg">{currentChannel?.icon}</span>
              <div>
                <div className="ch-name-lg">#{currentChannel?.name}</div>
                <div className="ch-desc">{currentChannel?.desc}</div>
              </div>
            </div>
            <button
              className="btn-primary"
              onClick={() => setShowPostModal(true)}
              id="btn-new-post"
            >
              ✍️ New Post
            </button>
          </div>

          {/* Posts */}
          <div className="posts-feed">
            {channelPosts.length === 0 && (
              <div className="empty-channel">
                <span>🌸</span>
                <p>No posts yet in #{currentChannel?.name}</p>
                <p>Be the first to post!</p>
                <button className="btn-primary" onClick={() => setShowPostModal(true)}>Start the conversation</button>
              </div>
            )}

            {channelPosts.map(post => (
              <div key={post.id} id={`post-${post.id}`} className="post-card glass-card">
                <div className="post-header">
                  <div className="post-author-info">
                    <span className="post-avatar">{post.avatar}</span>
                    <div>
                      <div className="post-author-name">{post.author}</div>
                      <div className="post-time">{post.time}</div>
                    </div>
                  </div>
                  <div className={`badge badge-${TAG_COLORS[post.tag] || 'purple'}`}>{post.tag}</div>
                </div>

                <p className="post-content">{post.content}</p>

                {/* Reactions */}
                <div className="post-actions">
                  <div className="reaction-group">
                    {REACTION_EMOJIS.map(emoji => (
                      <button
                        key={emoji}
                        className={`reaction-btn ${reactions[`${post.id}-${emoji}`] ? 'reacted' : ''}`}
                        onClick={() => handleReact(post.id, emoji)}
                        id={`react-${post.id}-${emoji}`}
                      >
                        {emoji} <span>{post.reactions[emoji] || 0}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    className="btn-ghost comment-toggle-btn"
                    onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                    id={`toggle-comments-${post.id}`}
                  >
                    💬 {post.comments.length} {post.comments.length === 1 ? 'reply' : 'replies'}
                  </button>
                </div>

                {/* Comments */}
                {expandedPost === post.id && (
                  <div className="comments-section">
                    {post.comments.map(c => (
                      <div key={c.id} className="comment">
                        <span className="comment-avatar">{c.avatar}</span>
                        <div className="comment-body">
                          <div className="comment-header-row">
                            <span className="comment-author">{c.author}</span>
                            <span className="comment-time">{c.time}</span>
                          </div>
                          <p className="comment-text">{c.text}</p>
                        </div>
                      </div>
                    ))}
                    <div className="comment-input-row">
                      <span className="comment-avatar">{userAvatar}</span>
                      <input
                        className="form-input comment-input"
                        placeholder="Write a reply..."
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') handleAddComment(post.id); }}
                        id={`comment-input-${post.id}`}
                      />
                      <button
                        className="btn-primary comment-send-btn"
                        onClick={() => handleAddComment(post.id)}
                      >→</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar — Members */}
        <div className="members-sidebar">
          <div className="members-title">Online Members</div>
          {[
            { name: 'Dr_Priya_M', avatar: '👩‍⚕️', role: 'Moderator', online: true },
            { name: 'Meera_K', avatar: '👩🏽‍🦱', role: 'Member', online: true },
            { name: 'Sarah_B', avatar: '👩🏻', role: 'Member', online: true },
            { name: 'Anjali_R', avatar: '👩🏾', role: 'Member', online: true },
            { name: 'Nisha_P', avatar: '👩🏽‍🦰', role: 'Member', online: false },
            { name: 'Kritika_V', avatar: '👩🏽‍🦱', role: 'Member', online: false },
            { name: 'Sunita_R', avatar: '👩🏾‍🦱', role: 'Member', online: true },
            { name: 'Rekha_N', avatar: '👩🏾‍🦱', role: 'Member', online: false },
          ].map((m, i) => (
            <div key={i} className="member-item">
              <div className="member-avatar-wrap">
                <span className="member-avatar">{m.avatar}</span>
                {m.online && <span className="member-online-dot"></span>}
              </div>
              <div>
                <div className="member-name">{m.name}</div>
                <div className={`member-role ${m.role === 'Moderator' ? 'mod' : ''}`}>{m.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Post Modal */}
      {showPostModal && (
        <div className="modal-overlay" onClick={() => setShowPostModal(false)}>
          <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>✍️ Create a Post</h3>
              <button className="modal-close" onClick={() => setShowPostModal(false)}>✕</button>
            </div>
            <div className="modal-channel">
              Posting in <strong>#{currentChannel?.name}</strong> {currentChannel?.icon}
            </div>
            <div className="modal-tag-select">
              <label className="form-label">Post Type</label>
              <div className="tag-options">
                {['Question', 'Tip', 'Support Needed', 'Experience', 'Vent', 'Win! 🏆'].map(tag => (
                  <button
                    key={tag}
                    className={`tag-option ${postTag === tag ? 'active' : ''}`}
                    onClick={() => setPostTag(tag)}
                    id={`tag-${tag}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              className="form-input modal-textarea"
              placeholder="Share your thoughts, questions, or experience with your Cyster community..."
              value={newPost}
              onChange={e => setNewPost(e.target.value)}
              rows={5}
              id="post-textarea"
            />
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowPostModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmitPost} disabled={!newPost.trim()} id="btn-submit-post">
                Post 🌸
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
