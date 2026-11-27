import { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface SafeAreaWrapperProps {
  children: ReactNode;
  className?: string;
}

export default function SafeAreaWrapper({ children, className = '' }: SafeAreaWrapperProps) {
  return (
    <SafeAreaView className={`flex-1 ${className}`}>
      {children}
    </SafeAreaView>
  );
}
