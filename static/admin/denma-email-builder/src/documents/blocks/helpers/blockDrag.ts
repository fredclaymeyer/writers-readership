let moving: string | null = null;

export function beginBlockDrag(id: string, transfer: DataTransfer) {
  moving = id;
  transfer.effectAllowed = 'move';
  transfer.setData('application/x-readership-block', id);
}

export function movingBlock(transfer: DataTransfer) {
  return transfer.types.includes('application/x-readership-block') ? moving : null;
}

export function endBlockDrag() {
  moving = null;
}
