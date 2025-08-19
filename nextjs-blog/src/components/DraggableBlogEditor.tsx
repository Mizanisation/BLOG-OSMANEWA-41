"use client";
import { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { SortableItem } from "./SortableItem";

export type BlogElement = {
  id: string;
  type: "text" | "image" | "link";
  value: string;
};

export function DraggableBlogEditor({ elements, setElements }: { elements: BlogElement[]; setElements: (els: BlogElement[]) => void }) {
  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = elements.findIndex(e => e.id === active.id);
      const newIndex = elements.findIndex(e => e.id === over.id);
      setElements(arrayMove(elements, oldIndex, newIndex));
    }
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={elements.map(e => e.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-4">
          {elements.map(el => (
            <SortableItem key={el.id} id={el.id}>
              {el.type === "text" && <textarea className="w-full p-2 border rounded" value={el.value} onChange={e => setElements(elements.map(e2 => e2.id === el.id ? { ...e2, value: e.target.value } : e2))} />}
              {el.type === "image" && <input type="text" className="w-full p-2 border rounded" placeholder="Image URL" value={el.value} onChange={e => setElements(elements.map(e2 => e2.id === el.id ? { ...e2, value: e.target.value } : e2))} />}
              {el.type === "link" && <input type="text" className="w-full p-2 border rounded" placeholder="Link URL" value={el.value} onChange={e => setElements(elements.map(e2 => e2.id === el.id ? { ...e2, value: e.target.value } : e2))} />}
            </SortableItem>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
