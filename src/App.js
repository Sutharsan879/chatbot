import React from 'react';
import { NhostProvider } from '@nhost/react';
import { ApolloProvider } from '@apollo/client';
import { nhost, apolloClient } from './config';
import { Auth } from './components/Auth';   
// import { Chatbot } from './components/Chatbot'; 
import './App.css';
// import { ChatList } from './components/ChatList';
// import { ChatWindow } from './components/ChatWindow';

function App() {
  return (
    <NhostProvider nhost={nhost}>
      <ApolloProvider client={apolloClient}>
        <div className="App">
          <header className="App-header">
            {/* <h1>Chatbot Application</h1> */}
          </header>
          <main>
            <Auth />
            {/* <Chatbot />
            <ChatList></ChatList>
            <ChatWindow></ChatWindow> */}
          </main>
        </div>
      </ApolloProvider>
    </NhostProvider>
  );
}

export default App;