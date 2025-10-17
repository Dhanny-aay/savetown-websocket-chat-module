// chatApi.js
/**
 * Fetch chat history for a specific room
 * @param {string} roomId - The ID of the chat room
 * @param {Object} options - Query options (limit, offset)
 * @returns {Promise<Array>} Promise resolving to an array of messages
 */
export const fetchChatHistory = async (roomId, options = {}) => {
  const { limit = 50, offset = 0 } = options;
  const response = await fetch(
    `https://api.savetown.com/chat/${roomId}/history?limit=${limit}&offset=${offset}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch chat history: ${response.statusText}`);
  }
  
  return response.json();
};

/**
 * Fetch user profile information
 * @param {string} userId - The ID of the user
 * @returns {Promise<Object>} Promise resolving to user profile data
 */
export const fetchUserProfile = async (userId) => {
  const response = await fetch(
    `https://api.savetown.com/users/${userId}/profile`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch user profile: ${response.statusText}`);
  }
  
  return response.json();
};

/**
 * Mark messages as read on the server
 * @param {string} roomId - The ID of the chat room
 * @param {Array<string>} messageIds - Array of message IDs to mark as read
 * @returns {Promise<Object>} Promise resolving to the operation result
 */
export const markMessagesAsRead = async (roomId, messageIds) => {
  const response = await fetch(
    `https://api.savetown.com/chat/${roomId}/read`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ messageIds })
    }
  );
  
  if (!response.ok) {
    throw new Error(`Failed to mark messages as read: ${response.statusText}`);
  }
  
  return response.json();
};