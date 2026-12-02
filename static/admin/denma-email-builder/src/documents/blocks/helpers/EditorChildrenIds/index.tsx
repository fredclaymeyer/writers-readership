import React, { Fragment } from 'react';

import { TEditorBlock } from '../../../editor/core';
import EditorBlock from '../../../editor/EditorBlock';

import { useDocument } from '../../../editor/EditorContext';
import { BlockDragContext } from '../blockDrag';

import AddBlockButton from './AddBlockMenu';

export type EditorChildrenChange = {
  blockId: string;
  block: TEditorBlock;
  childrenIds: string[];
};

function generateId() {
  return `block-${Date.now()}`;
}

export type EditorChildrenIdsProps = {
  childrenIds: string[] | null | undefined;
  onChange: (val: EditorChildrenChange) => void;
};
export default function EditorChildrenIds({ childrenIds, onChange }: EditorChildrenIdsProps) {
  const document = useDocument();
  const [marker, setMarker] = React.useState('');
  const nodes = React.useRef(new Map<string, HTMLDivElement>());
  const drag = (id: string, event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !childrenIds?.includes(id)) return;
    event.preventDefault();
    event.stopPropagation();
    const handle = event.currentTarget;
    const pointer = event.pointerId;
    handle.setPointerCapture(pointer);
    const targetAt = (e: PointerEvent) => {
      for (const [target, node] of nodes.current) {
        if (target === id) continue;
        const rect = node.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          return { target, after: e.clientY >= (rect.top + rect.bottom) / 2 };
        }
      }
      return null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const pos = targetAt(e);
      setMarker(pos ? pos.target + (pos.after ? '-after' : '-before') : '');
    };
    const finish = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', finish);
      handle.removeEventListener('lostpointercapture', finish);
      setMarker('');
      const pos = e.type === 'pointerup' && targetAt(e);
      if (!pos) return;
      const ordered = childrenIds.filter((child) => child !== id);
      ordered.splice(ordered.indexOf(pos.target) + Number(pos.after), 0, id);
      onChange({ blockId: id, block: document[id], childrenIds: ordered });
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', finish);
    handle.addEventListener('lostpointercapture', finish);
  };

  const appendBlock = (block: TEditorBlock) => {
    const blockId = generateId();
    return onChange({
      blockId,
      block,
      childrenIds: [...(childrenIds || []), blockId],
    });
  };

  const insertBlock = (block: TEditorBlock, index: number) => {
    const blockId = generateId();
    const newChildrenIds = [...(childrenIds || [])];
    newChildrenIds.splice(index, 0, blockId);
    return onChange({
      blockId,
      block,
      childrenIds: newChildrenIds,
    });
  };

  if (!childrenIds || childrenIds.length === 0) {
    return <AddBlockButton placeholder onSelect={appendBlock} />;
  }

  return (
    <BlockDragContext.Provider value={drag}>
      {childrenIds.map((childId, i) => (
        <Fragment key={childId}>
          <AddBlockButton onSelect={(block) => insertBlock(block, i)} />
          <div
            style={{ boxShadow: marker === childId + '-before' ? 'inset 0 3px #1664d9' :
              marker === childId + '-after' ? 'inset 0 -3px #1664d9' : undefined }}
            ref={(node) => { if (node) nodes.current.set(childId, node); else nodes.current.delete(childId); }}
          >
            <EditorBlock id={childId} />
          </div>
        </Fragment>
      ))}
      <AddBlockButton onSelect={appendBlock} />
    </BlockDragContext.Provider>
  );
}
