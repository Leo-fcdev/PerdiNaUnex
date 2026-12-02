import React, { useCallback, useState } from 'react';
import { ResponsiveLayout } from '../components/ResponsiveLayout';
import { DeskPanelScreen } from '../screens/DeskPanelScreen';
import { DetailsScreen } from '../screens/DetailsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { RequestsScreen } from '../screens/RequestsScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { RouteState, ScreenName } from '../types';

export const AppNavigator: React.FC = () => {
  const [history, setHistory] = useState<RouteState[]>([{ name: 'Home' }]);

  const currentRoute = history[history.length - 1];

  const navigate = useCallback((nextRoute: RouteState) => {
    setHistory((prev) => [...prev, nextRoute]);
  }, []);

  const navigateTab = useCallback((screen: ScreenName) => {
    setHistory([{ name: screen }]);
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'Home' }]));
  }, []);

  const renderScreen = () => {
    switch (currentRoute.name) {
      case 'Home':
        return <HomeScreen onNavigate={navigate} />;
      case 'Search':
        return (
          <SearchScreen
            initialQuery={currentRoute.params?.initialQuery}
            initialCategory={currentRoute.params?.initialCategory}
            onNavigate={navigate}
          />
        );
      case 'Register':
        return (
          <RegisterScreen
            initialType={currentRoute.params?.initialType}
            onNavigate={navigate}
          />
        );
      case 'Details':
        return (
          <DetailsScreen
            itemId={currentRoute.params?.itemId}
            onBack={goBack}
            onNavigate={navigate}
          />
        );
      case 'Requests':
        return <RequestsScreen onNavigate={navigate} />;
      case 'DeskPanel':
        return <DeskPanelScreen onNavigate={navigate} />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <ResponsiveLayout currentScreen={currentRoute.name} onNavigate={navigateTab}>
      {renderScreen()}
    </ResponsiveLayout>
  );
};
