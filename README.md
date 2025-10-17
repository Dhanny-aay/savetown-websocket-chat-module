# 🚀 Real-Time Chat Architecture: The Good Parts

A deconstructed blueprint of production-grade real-time communication that doesn't suck.

## The Story & Why I Built This

This repo is a technical blueprint extracted from the architecture of Savetown, a high-traffic production application I worked on. Rather than dumping proprietary code, I've deconstructed the core patterns that make our real-time chat system robust and performant.

The goal here is to showcase architectural competence—how different state management approaches can be combined to create a seamless user experience while maintaining code quality. I found myself frustrated with most real-time chat examples that either oversimplify or miss critical production concerns like reconnection handling, optimistic updates, and normalized data structures.

## Core Technical Highlights

* **Real-Time Data Flow**: The custom WebSocket hook (`useChatWebSocket.js`) manages the entire connection lifecycle—from initial handshake to handling disconnects and reconnection attempts. It includes error boundaries and connection state tracking that the UI can respond to.

* **Optimistic UI/State Management**: This architecture uses a hybrid approach:
  * **Zustand** for immediate UI updates (like when a user sends a message)
  * **React-Query** for server-synced data (chat history, unread counts, etc.)
  
  This separation creates a snappy UI that feels instant while ensuring data consistency.

* **Data Normalization**: Chat messages and users are stored in a normalized structure (similar to a Redux normalized store) to prevent duplication and enable efficient updates. This makes operations like marking messages as read or updating user status much more performant.

* **Performance**: The combined state approach (Zustand + React-Query) outperforms monolithic solutions by:
  * Reducing re-renders through selective subscriptions
  * Enabling granular cache invalidation
  * Separating UI state from server state concerns
  * Leveraging React-Query's built-in caching and background refetching

## Key Code Snippets

Check out the code files in this repository to see the implementation details:

- `src/hooks/useChatWebSocket.js` - WebSocket connection hook
- `src/stores/useChatStore.js` - Zustand store definition
- `src/hooks/useChatHistory.js` - React-Query integration
- `src/components/MessagesDisplay.js` - UI component example
- `src/api/chatApi.js` - API integration