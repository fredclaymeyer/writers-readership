import React, { Fragment } from 'react';

import { TEditorBlock } from '../../../editor/core';
import EditorBlock from '../../../editor/EditorBlock';

import { useDocument } from '../../../editor/EditorContext';
import { movingBlock, endBlockDrag } from '../blockDrag';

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
  React.useEffect(() => {
    const clear = () => setMarker('');
    window.addEventListener('dragend', clear);
    return () => window.removeEventListener('dragend', clear);
  }, []);

  const dropPosition = (event: React.DragEvent, childId: string) => {
    const id = movingBlock(event.dataTransfer);
    if (!id || !childrenIds?.includes(id) || id === childId) return null;
    const rect = event.currentTarget.getBoundingClientRect();
    const after = event.clientY >= rect.top + rect.height / 2;
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = 'move';
    return { id, after };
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
    <>
      {childrenIds.map((childId, i) => (
        <Fragment key={childId}>
          <AddBlockButton onSelect={(block) => insertBlock(block, i)} />
          <div
            style={{ boxShadow: marker === childId + '-before' ? 'inset 0 3px #1664d9' :
              marker === childId + '-after' ? 'inset 0 -3px #1664d9' : undefined }}
            onDragOver={(event) => {
              const position = dropPosition(event, childId);
              if (position) setMarker(childId + (position.after ? '-after' : '-before'));
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMarker('');
            }}
            onDrop={(event) => {
              const position = dropPosition(event, childId);
              if (!position) return;
              const { id, after } = position;
              const ordered = childrenIds.filter((child) => child !== id);
              ordered.splice(ordered.indexOf(childId) + Number(after), 0, id);
              setMarker('');
              endBlockDrag();
              onChange({ blockId: id, block: document[id], childrenIds: ordered });
            }}
          >
            <EditorBlock id={childId} />
          </div>
        </Fragment>
      ))}
      <AddBlockButton onSelect={appendBlock} />
    </>
  );
}
