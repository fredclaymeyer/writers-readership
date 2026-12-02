import { createContext, PointerEvent } from 'react';

export const BlockDragContext = createContext<(id: string, event: PointerEvent<HTMLButtonElement>) => void>(() => {});
