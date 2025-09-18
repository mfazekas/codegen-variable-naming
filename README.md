# codegen-variable-naming
Reproduces a react native codegen issue regarding variable naming

## Overview

This repository contains a React Native fabric component specification that demonstrates event handlers with nested payload objects.

## Files

- `NativeComponentSpec.ts` - Main component specification file with:
  - `OnImageMissingEventType` - Event type with nested payload object
  - `NativeProps` interface extending ViewProps with DirectEventHandler
- `ExampleUsage.tsx` - Example showing how to use the component specification
- `package.json` - Project dependencies and configuration
- `tsconfig.json` - TypeScript configuration

## Event Handler Structure

```typescript
type OnImageMissingEventType = { 
  type: string; 
  payload: { 
    imageKey: string 
  } 
};

export interface NativeProps extends ViewProps {
  onImageMissing: DirectEventHandler<OnImageMissingEventType>;
}
```

This structure reproduces the codegen variable naming issue with nested payload objects in fabric component event handlers.
