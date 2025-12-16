module.exports = {
  // Auth endpoints
  SIGNUP: '/api/auth/signup',
  LOGIN: '/api/auth/login',
  
  // News endpoints
  GET_NEWS: '/api/news',
  GET_PERSONALIZED_NEWS: '/api/news/personalized',
  
  // Saved articles endpoints
  SAVE_ARTICLE: '/api/saved/save',
  GET_SAVED_ARTICLES: '/api/saved',
  DELETE_SAVED_ARTICLE: '/api/saved/:id',
  
  // User endpoints
  GET_USER_PREFERENCES: '/api/user/preferences',
  UPDATE_USER_PREFERENCES: '/api/user/preferences',
  GET_USER_PROFILE: '/api/user/profile'
};