
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Payments from './components/Payments';
import Markets from './components/Markets';
import Marketplace from './components/Marketplace';
import Advisor from './components/Advisor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'payments':
        return <Payments />;
      case 'markets':
        return <Markets />;
      case 'marketplace':
        return <Marketplace />;
      case 'advisor':
        return <Advisor />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
