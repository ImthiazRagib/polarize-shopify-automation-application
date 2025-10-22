import { useEffect, useRef } from "react";

const useTableDrag = () => {
  const tableRef = useRef<HTMLTableElement | null>(null);
  const isDragging = useRef(false);

  const handleMouseDown = (
    mouseDownEvent: React.MouseEvent<HTMLTableCellElement>,
  ) => {
    if (!tableRef.current) return;

    const target = tableRef.current;
    target.style.cursor = "grabbing";

    const startX = mouseDownEvent.pageX - target.offsetLeft;
    const scrollLeft = target.scrollLeft;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!isDragging.current) return;
      const x = moveEvent.pageX - target.offsetLeft;
      const walk = x - startX;
      target.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      target.style.cursor = "grab";
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    isDragging.current = true;
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  useEffect(() => {
    if (tableRef.current) {
      tableRef.current.style.cursor = "grab";
    }
  }, []);

  return {
    tableRef,
    grabProps: {
      onMouseDown: handleMouseDown,
    },
  };
};

export default useTableDrag;
