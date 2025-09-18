import React from 'react';
import type {NativeProps, OnImageMissingEventType} from './NativeComponentSpec';

// Example component that would use the NativeProps
export interface MyImageComponentProps extends NativeProps {
  source: string;
}

// Example usage showing how the event handler would be used
export const ExampleUsage = () => {
  const handleImageMissing = (event: OnImageMissingEventType) => {
    console.log('Image missing event:', event.type);
    console.log('Missing image key:', event.payload.imageKey);
  };

  return (
    <div>
      {/* This would be used with a native component that implements NativeProps */}
      {/* <MyImageComponent 
        source="https://example.com/image.jpg"
        onImageMissing={handleImageMissing}
      /> */}
    </div>
  );
};