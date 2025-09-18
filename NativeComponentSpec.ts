import type {ViewProps} from 'react-native';
import type {DirectEventHandler} from 'react-native/Libraries/Types/CodegenTypes';

export type OnImageMissingEventType = {
  type: string;
  payload: {
    imageKey: string;
  };
};

export interface NativeProps extends ViewProps {
  onImageMissing: DirectEventHandler<OnImageMissingEventType>;
}